import { useEffect, useState } from 'react';

/** Router berbasis hash (#/path) — berjalan di Vercel tanpa konfigurasi tambahan. */
export function currentPath(): string {
  const h = typeof window !== 'undefined' ? window.location.hash : '';
  const path = h.replace(/^#/, '') || '/';
  return path.startsWith('/') ? path : `/${path}`;
}

export function navigate(to: string) {
  const target = to.startsWith('#') ? to : `#${to}`;
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = target;
  }
}

export function useRoute(): { path: string; segments: string[]; query: URLSearchParams } {
  const [path, setPath] = useState(currentPath());
  useEffect(() => {
    const on = () => setPath(currentPath());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const [pathname, search = ''] = path.split('?');
  return { path: pathname, segments: pathname.split('/').filter(Boolean), query: new URLSearchParams(search) };
}
