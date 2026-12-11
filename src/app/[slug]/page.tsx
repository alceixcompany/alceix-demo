import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { Shell, etiketOf } from '@/components/Site';
import { NoirAna, GarageAna, AtelierAna, BistroAna, KlinikAna, VitrinAna, ArenaAna, KurumAna } from '@/components/Temalar';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, etiketOf(f)) : {}; }

export default async function Ana({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  const Sayfa = { noir: NoirAna, garage: GarageAna, atelier: AtelierAna, bistro: BistroAna, klinik: KlinikAna, vitrin: VitrinAna, arena: ArenaAna, kurum: KurumAna }[f.tema.ad];
  return <Shell f={f} aktif=""><Sayfa f={f} /></Shell>;
}
