'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { sanitizeUtmValue, UTM_KEYS } from '../lib/utm';

type Props = { location: string; className?: string; children: React.ReactNode };

function buildDemoHref() {
  const current = new URLSearchParams(window.location.search);
  const attribution = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(current.get(key));
    if (value) attribution.set(key, value);
  }
  const query = attribution.toString();
  return query ? `/demo?${query}` : '/demo';
}

export default function TrackedDemoLink({ location, className = 'primary-btn', children }: Props) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (linkRef.current) linkRef.current.href = buildDemoHref();
  }, []);

  function preserveAttribution(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = buildDemoHref();
    if (href !== '/demo') {
      event.preventDefault();
      window.location.assign(href);
    }
  }

  return <Link
    ref={linkRef}
    href="/demo"
    className={className}
    data-track-event="demo_cta_click"
    data-track-location={location}
    onClick={preserveAttribution}
  >
    {children}
  </Link>;
}
