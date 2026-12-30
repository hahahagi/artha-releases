import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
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
  const originalClipboard = navigator.clipboard;
  const originalExecCommand = document.execCommand;

  afterEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: originalClipboard,
    });
    document.execCommand = originalExecCommand;
    vi.restoreAllMocks();
  });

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

  it('displays actual SHA-256 and copies via fallback when Clipboard API is denied', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Denied')),
      },
    });
    document.execCommand = vi.fn().mockReturnValue(true);

    renderApp();

    expect(screen.getByTestId('sha256-value')).toHaveTextContent(RELEASE_CONFIG.sha256);

    await user.click(screen.getByRole('button', { name: 'Salin SHA-256' }));
    expect(await screen.findByText('Tersalin')).toBeInTheDocument();
    expect(document.execCommand).toHaveBeenCalledWith('copy');
  });
});
