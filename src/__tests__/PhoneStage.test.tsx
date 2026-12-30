import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PhoneStage } from '../components/PhoneStage';
import { STAGE_TABS } from '../data/stageTabs';

describe('PhoneStage screenshot viewer', () => {
  it('renders real dashboard screenshot eagerly in light mode', () => {
    render(<PhoneStage activeTab={STAGE_TABS[0]} theme="light" />);

    const img = screen.getByTestId('phone-stage-image');
    expect(img.getAttribute('src')).toMatch(/screenshots\/01-dashboard-light\.jpg$/);
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('width', '1080');
    expect(img).toHaveAttribute('height', '2460');
  });

  it('swaps screenshot src cleanly across all 7 tabs and dark theme', async () => {
    const { rerender } = render(<PhoneStage activeTab={STAGE_TABS[0]} theme="light" />);

    const expectedPairs: ReadonlyArray<readonly [string, string]> = [
      ['Dashboard', '01-dashboard'],
      ['Transaksi', '02-transactions'],
      ['Budget', '03-budget'],
      ['Notifikasi', '07-notifications'],
      ['Dompet', '04-wallets'],
      ['Catat', '05-input'],
      ['Utang', '06-debts'],
    ];

    expect(STAGE_TABS.map((t) => [t.label, t.slug])).toEqual(expectedPairs);

    for (const tab of STAGE_TABS) {
      rerender(<PhoneStage activeTab={tab} theme="dark" />);
      await waitFor(() => {
        const img = screen.getByTestId('phone-stage-image');
        expect(img.getAttribute('src')).toMatch(new RegExp(`screenshots/${tab.slug}-dark\\.jpg$`));
      });
    }
  });
});
