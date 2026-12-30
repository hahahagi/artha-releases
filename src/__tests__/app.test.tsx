import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { RELEASE_CONFIG } from '../data/releaseConfig';

function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}

describe('Artha v1.4.1 landing page', () => {
  it('renders 7 interactive tabs, syncs PhoneStage bottom nav/FAB, and syncs Notifikasi simulator', async () => {
    const user = userEvent.setup();
    const { container } = renderApp();

    const expectedTabs = [
      'Dashboard',
      'Transaksi',
      'Budget',
      'Notifikasi',
      'Dompet',
      'Catat',
      'Utang',
    ];

    for (const label of expectedTabs) {
      expect(screen.getByRole('tab', { name: label })).toBeInTheDocument();
    }

    // No static screenshot jpg rendered anywhere on landing page
    const allImgs = container.querySelectorAll('img');
    for (const img of allImgs) {
      expect(img.getAttribute('src') ?? '').not.toMatch(/screenshots\/.*\.jpg/i);
    }

    // Single PhoneStage frame on the entire page
    expect(screen.getAllByTestId('stage-phone-stage')).toHaveLength(1);
    expect(screen.getByText('Halo, Artha')).toBeInTheDocument();

    // Clicking internal bottom nav updates left tablist selection
    await user.click(screen.getByTestId('phone-nav-budget'));
    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Budget' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Budget Bulanan')).toBeInTheDocument();
    });

    // Clicking internal FAB + opens Catat screen and selects Catat tab
    await user.click(screen.getByTestId('phone-fab-add'));
    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Catat' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Catat Transaksi')).toBeInTheDocument();
    });

    // Switch to Notifikasi tab -> left panel & phone simulator stay synchronized
    await user.click(screen.getByRole('tab', { name: 'Notifikasi' }));
    const stagePanel = screen.getByRole('tabpanel');
    const phoneVerdict = await screen.findByTestId('phone-notification-verdict');
    const leftVerdict = await within(stagePanel).findByTestId('notification-verdict');

    expect(within(leftVerdict).getByText('Transaksi Bank Ganesha')).toBeInTheDocument();
    expect(within(phoneVerdict).getByText('Masuk antrean')).toBeInTheDocument();

    // Clicking OTP inside phone updates left panel verdict too
    await user.click(screen.getByTestId('phone-sim-otp_code'));
    expect(within(leftVerdict).getByText('Kode OTP Masuk')).toBeInTheDocument();
    expect(within(leftVerdict).getByText('Ditolak mutlak')).toBeInTheDocument();
    expect(within(phoneVerdict).getByText('Ditolak mutlak')).toBeInTheDocument();

    // Clicking Promo in left panel + toggling switch inside phone updates both
    await user.click(within(stagePanel).getByRole('button', { name: /Promo Cashback/i }));
    expect(within(leftVerdict).getByText('Disaring')).toBeInTheDocument();
    expect(within(phoneVerdict).getByText('Disaring')).toBeInTheDocument();

    await user.click(screen.getByTestId('phone-promo-switch'));
    expect(within(stagePanel).getByText('Nonaktif')).toBeInTheDocument();
    expect(within(leftVerdict).getByText('Masuk antrean')).toBeInTheDocument();
    expect(within(phoneVerdict).getByText('Masuk antrean')).toBeInTheDocument();
  });

  it('switches PhoneStage theme mode when toggling Warm Retro and Pine Night', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: 'Pine Night' }));
    await waitFor(() => {
      expect(screen.getByTestId('stage-phone-stage')).toHaveAttribute('data-theme-mode', 'dark');
    });
  });

  it('keeps hero and footer free of technical metadata and exposes release links', () => {
    renderApp();

    expect(screen.getByRole('link', { name: 'Lihat Tampilan' })).toHaveAttribute(
      'href',
      '#tampilan'
    );
    expect(screen.getByText('Khusus Android • Gratis • Tanpa akun')).toBeInTheDocument();
    expect(screen.queryByText(/DB v5/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/SHA-256/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Verifikasi Integritas APK/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Salin SHA-256/i })).not.toBeInTheDocument();

    const releaseNotesLinks = screen.getAllByRole('link', { name: /Catatan Rilis/i });
    expect(releaseNotesLinks.length).toBeGreaterThan(0);
    expect(releaseNotesLinks[0]).toHaveAttribute('href', RELEASE_CONFIG.releaseUrl);
  });
});
