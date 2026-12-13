'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
import { getStoredFirstTouchUtm, withUtmAttribution } from '../lib/utm';

type Props = { location: string; className?: string; children: React.ReactNode; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void };

function buildDemoHref() {
  return withUtmAttribution('/demo', window.location.search, getStoredFirstTouchUtm());
}

export default function TrackedDemoLink({ location, className = 'primary-btn', children, onClick }: Props) {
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

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    preserveAttribution(event);
    onClick?.(event);
  }

  return <Link
    ref={linkRef}
    href="/demo"
    className={className}
    data-track-event="demo_cta_click"
    data-track-location={location}
    onClick={handleClick}
  >
    {children}
  </Link>;
}
