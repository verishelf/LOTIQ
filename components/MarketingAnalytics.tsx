'use client';

import { useEffect } from 'react';
import { captureFirstTouchUtm } from '../lib/utm';

type TrackingWindow = Window & { dataLayer?: Record<string, unknown>[] };

export default function MarketingAnalytics() {
  useEffect(() => {
    captureFirstTouchUtm(window.location.search);
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-track-event]') : null;
      const eventName = target?.dataset.trackEvent;
      if (!eventName) return;
      const win = window as TrackingWindow;
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: eventName,
        cta_location: target.dataset.trackLocation || 'site',
        plan: target.dataset.plan || undefined,
      });
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
