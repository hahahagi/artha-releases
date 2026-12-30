import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RevealBlock, RupiahCountUp, SmoothTabPanel } from '../components/motion';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-label">{theme}</span>
      <button type="button" onClick={toggleTheme}>
        Ganti Tema
      </button>
    </div>
  );
}

describe('ThemeContext and reduced-motion primitives', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    vi.restoreAllMocks();
    window.matchMedia = originalMatchMedia;
    document.documentElement.removeAttribute('data-theme');
  });

  it('falls back to light theme and still toggles when localStorage throws', async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-label')).toHaveTextContent('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Ganti Tema' }));
    expect(screen.getByTestId('theme-label')).toHaveTextContent('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('disables motion and renders final content immediately when prefers-reduced-motion matches', () => {
    window.matchMedia = (query: string) => ({
      matches: query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });

    const { container } = render(
      <div>
        <RevealBlock>
          <span>Isi reveal</span>
        </RevealBlock>
        <RupiahCountUp value={3450000} />
        <SmoothTabPanel panelKey="panel-a">
          <span>Isi tab</span>
        </SmoothTabPanel>
      </div>
    );

    const reducedNodes = container.querySelectorAll('[data-motion-reduced="true"]');
    expect(reducedNodes.length).toBe(3);
    expect(screen.getByText('Rp 3.450.000')).toBeInTheDocument();
  });
});
