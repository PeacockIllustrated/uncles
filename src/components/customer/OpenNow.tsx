'use client';

import { useEffect, useState } from 'react';
import { openStatus } from '@/lib/hours';

// Live "open now" line, worked out in the visitor's browser so the cached page
// is never wrong. Shows nothing until Roma adds opening hours in the admin.
export default function OpenNow({ hours }: { hours: Record<string, string> | null }) {
  const [s, setS] = useState<ReturnType<typeof openStatus>>(null);
  useEffect(() => {
    const tick = () => setS(openStatus(hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [hours]);
  if (!s) return null;
  return (
    <p className={`open-now${s.open ? ' on' : ''}`} role="status">
      <i aria-hidden="true" />
      {s.text}
    </p>
  );
}
