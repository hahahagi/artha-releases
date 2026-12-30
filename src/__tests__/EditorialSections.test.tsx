import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { ThemeProvider } from '../context/ThemeContext';

describe('Editorial sections', () => {
  it('renders feature cards, privacy cards, 3 install steps, backup warning, and thin footer visibly', async () => {
    const { container } = render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    // 3 feature cards
    expect(screen.getByText('Deteksi Notifikasi Hybrid')).toBeInTheDocument();
    expect(screen.getByText('Hemat, Mepet, Boros')).toBeInTheDocument();
    expect(screen.getByText('Cashflow Lengkap Offline')).toBeInTheDocument();

    // 3 privacy cards
    expect(screen.getByText('Izin Notifikasi & Aplikasi')).toBeInTheDocument();
    expect(screen.getByText('BYOK AI Sepenuhnya Opsional')).toBeInTheDocument();
    expect(screen.getByText('Tanpa Akun & Cadangan Lokal')).toBeInTheDocument();

    // 3 install steps + local backup warning
    expect(screen.getByText('Pasang APK dalam 3 langkah')).toBeInTheDocument();
    expect(screen.getByText('Izinkan pemasangan')).toBeInTheDocument();
    expect(screen.getByText('Timpa versi lama')).toBeInTheDocument();
    expect(screen.getByRole('note')).toHaveTextContent(/cadangan data lokal/i);

    // Final CTA & thin footer without SHA-256
    expect(screen.getByText('Mulai catat keuangan harianmu')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).not.toHaveTextContent(/SHA-256/i);

    // Verify no RevealBlock stays trapped at hidden state
    await waitFor(() => {
      const revealNodes = container.querySelectorAll('[data-motion-visible]');
      expect(revealNodes.length).toBeGreaterThan(0);
      for (const node of revealNodes) {
        expect(node).toHaveAttribute('data-motion-visible', 'true');
      }
    });
  });
});
