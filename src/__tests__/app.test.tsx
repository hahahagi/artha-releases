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
  it('renders all 7 screenshot tabs and mini notification simulator in Notifikasi tab', async () => {
    const user = userEvent.setup();
    renderApp();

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

    // Single PhoneStage frame on the entire page
    expect(screen.getAllByTestId('stage-phone-stage')).toHaveLength(1);
    const initialImg = screen.getByTestId('phone-stage-image');
    expect(initialImg.getAttribute('src')).toMatch(/screenshots\/01-dashboard-light\.jpg$/);
    expect(initialImg).toHaveAttribute('loading', 'eager');

    // Switch to Notifikasi tab -> screenshot 07 + mini simulator in left panel
    await user.click(screen.getByRole('tab', { name: 'Notifikasi' }));
    const stagePanel = screen.getByRole('tabpanel');
    await waitFor(() => {
      expect(screen.getByTestId('phone-stage-image').getAttribute('src')).toMatch(
        /screenshots\/07-notifications-light\.jpg$/
      );
    });

    // Bank Ganesha defaults to queued
    const verdict = await within(stagePanel).findByTestId('notification-verdict');
    expect(within(verdict).getByText('Transaksi Bank Ganesha')).toBeInTheDocument();
    expect(within(verdict).getByText('Masuk antrean')).toBeInTheDocument();

    // OTP is always blocked
    await user.click(within(stagePanel).getByRole('button', { name: /Kode OTP/i }));
    expect(within(verdict).getByText('Kode OTP Masuk')).toBeInTheDocument();
    expect(within(verdict).getByText('Ditolak mutlak')).toBeInTheDocument();

    // Promo follows switch state
    await user.click(within(stagePanel).getByRole('button', { name: /Promo Cashback/i }));
    expect(within(verdict).getByText('Disaring')).toBeInTheDocument();

    await user.click(within(stagePanel).getByRole('switch', { name: 'Saring notifikasi promo' }));
    expect(within(stagePanel).getByText('Nonaktif')).toBeInTheDocument();
    expect(within(verdict).getByText('Masuk antrean')).toBeInTheDocument();
  });

  it('switches screenshot theme when toggling Warm Retro and Pine Night', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: 'Pine Night' }));
    await waitFor(() => {
      expect(screen.getByTestId('phone-stage-image').getAttribute('src')).toMatch(
        /screenshots\/01-dashboard-dark\.jpg$/
      );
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
