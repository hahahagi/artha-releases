import { useEffect } from 'react';
import type { ThemeMode } from '../context/ThemeContext';
import { getScreenshotUrl, STAGE_TABS } from '../data/stageTabs';
import type { StageTabMeta } from '../data/stageTabs';
import { SmoothTabPanel } from './motion';

export interface PhoneStageProps {
  activeTab: StageTabMeta;
  theme: ThemeMode;
}

const preloadedScreenshotUrls = new Set<string>();

function preloadUrl(url: string): void {
  if (typeof Image === 'undefined' || preloadedScreenshotUrls.has(url)) {
    return;
  }
  preloadedScreenshotUrls.add(url);
  const img = new Image();
  img.src = url;
}

export function PhoneStage({ activeTab, theme }: PhoneStageProps) {
  const activeSrc = getScreenshotUrl(activeTab.slug, theme);
  const themeLabel = theme === 'dark' ? 'Pine Night' : 'Warm Retro';
  const isInitialDashboard = activeTab.slug === '01-dashboard';

  useEffect(() => {
    const oppositeTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    preloadUrl(getScreenshotUrl(activeTab.slug, oppositeTheme));

    for (const tab of STAGE_TABS) {
      if (tab.slug !== activeTab.slug) {
        preloadUrl(getScreenshotUrl(tab.slug, theme));
      }
    }
  }, [activeTab.slug, theme]);

  return (
    <figure
      data-testid="stage-phone-stage"
      className="m-0 mx-auto w-full max-w-[300px] sm:max-w-[312px]"
      aria-label={`Pratinjau layar ${activeTab.label} Artha mode ${themeLabel}`}
    >
      <div className="rounded-[36px] border border-[var(--border-subtle)] bg-[var(--phone-bezel)] p-2">
        <div className="relative aspect-[1080/2460] w-full overflow-hidden rounded-[28px] bg-[var(--bg-canvas)]">
          <SmoothTabPanel
            panelKey={`${activeTab.slug}-${theme}`}
            className="h-full w-full"
          >
            <img
              data-testid="phone-stage-image"
              src={activeSrc}
              alt={`Tampilan ${activeTab.label} Artha mode ${themeLabel}`}
              width={1080}
              height={2460}
              loading="eager"
              decoding={isInitialDashboard ? 'sync' : 'async'}
              fetchPriority={isInitialDashboard ? 'high' : 'auto'}
              className="block h-full w-full object-cover object-top"
            />
          </SmoothTabPanel>
        </div>
      </div>
    </figure>
  );
}
