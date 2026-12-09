import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DemoSite from '@/components/DemoSite';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = firmaGetir((await params).slug);
  if (!f) return {};
  return {
    title: `${f.ad} | ${f.etiket || f.s.etiket} · ${f.semt}, ${f.sehir}`,
    description: `${f.ad} – ${f.semt}, ${f.sehir}. ${f.s.alt}`,
    robots: { index: false, follow: false },
    icons: { icon: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${f.s.palet.ink}"/><text x="32" y="42" font-size="28" text-anchor="middle" fill="${f.s.palet.accentLight}" font-family="Georgia" font-weight="700">${f.ad.trim()[0]?.toLocaleUpperCase('tr-TR') || 'A'}</text></svg>`)}` },
  };
}

export default async function Sayfa({ params }: { params: Promise<{ slug: string }> }) {
  const f = firmaGetir((await params).slug);
  if (!f) notFound();
  return <DemoSite f={f} />;
}
