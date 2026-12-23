'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Starts every new page at its top. Links to a section on a page (with a #) still land on that section. */
export default function RouteTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}
