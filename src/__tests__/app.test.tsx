import { render, screen, within } from '@testing-library/react';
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
  it('renders all 5 interactive stage tabs and updates simulator state', async () => {
    const user = userEvent.setup();
    renderApp();

    const expectedTabs = [
      'Dashboard',
      'Transaksi',
      'Budget & Insight',
      'Notifikasi Hybrid',
      'Dompet & Utang',
    ];

    for (const label of expectedTabs) {
      expect(screen.getByRole('tab', { name: label })).toBeInTheDocument();
    }

    await user.click(screen.getByRole('tab', { name: 'Notifikasi Hybrid' }));
    expect(screen.queryByTestId('hero-phone-stage')).not.toBeInTheDocument();
    const stagePhone = screen.getByTestId('stage-phone-stage');
    const stagePanel = screen.getByRole('tabpanel');

    // Bank Ganesha defaults to queued
    expect(within(stagePhone).getByText('Masuk antrean')).toBeInTheDocument();
    expect(await within(stagePanel).findByText('Transaksi Bank Ganesha')).toBeInTheDocument();

    // OTP is always blocked
    await user.click(within(stagePhone).getByRole('button', { name: /Kode OTP/i }));
    expect(within(stagePhone).getByText('Ditolak mutlak')).toBeInTheDocument();
    expect(await within(stagePanel).findByText('Kode OTP Masuk')).toBeInTheDocument();

    // Promo follows toggle switch
    await user.click(within(stagePhone).getByRole('button', { name: /Promo Cashback/i }));
    expect(within(stagePhone).getByText('Disaring')).toBeInTheDocument();

    await user.click(within(stagePhone).getByRole('switch', { name: 'Saring notifikasi promo' }));
    expect(within(stagePhone).getByText('Masuk antrean')).toBeInTheDocument();
    expect(await within(stagePanel).findByText('Nonaktif')).toBeInTheDocument();
  });

  it('keeps hero and footer free of technical metadata and exposes release links', () => {
    renderApp();

    expect(screen.getByText('Khusus Android • Gratis • Tanpa akun')).toBeInTheDocument();
    expect(screen.queryByText(/DB v5/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/SHA-256/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Verifikasi Integritas APK/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Salin SHA-256/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/100% Offline • Kode OTP Selalu Diblokir/i)).not.toBeInTheDocument();

    const releaseNotesLinks = screen.getAllByRole('link', { name: /Catatan Rilis/i });
    expect(releaseNotesLinks.length).toBeGreaterThan(0);
    expect(releaseNotesLinks[0]).toHaveAttribute('href', RELEASE_CONFIG.releaseUrl);
  });
});
