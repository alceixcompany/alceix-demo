import type { Metadata } from 'next';
import type { Firma } from './firmalar';

export function meta(f: Firma, baslik: string, aciklama?: string): Metadata {
  return {
    title: `${baslik} | ${f.ad} · ${f.semt}, ${f.sehir}`,
    description: aciklama || `${f.ad} – ${f.semt}, ${f.sehir}. ${f.s.alt}`,
    robots: { index: false, follow: false },
    icons: { icon: f.logo || `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${f.s.palet.ink}"/><text x="32" y="42" font-size="28" text-anchor="middle" fill="${f.s.palet.accentLight}" font-family="Georgia" font-weight="700">${f.ad.trim()[0]?.toLocaleUpperCase('tr-TR') || 'A'}</text></svg>`)}` },
  };
}
