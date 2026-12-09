import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { Shell, PageHero, Label, HizmetKartlari, Sss, Final, etiketOf } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, 'Hizmetlerimiz') : {}; }

export default async function Hizmetler({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  return <Shell f={f} aktif="/hizmetler">
    <PageHero f={f} baslik="Hizmetlerimiz" alt={`${f.semt} ve çevresinde ${etiketOf(f).toLocaleLowerCase('tr-TR')} hizmetleri`} foto={f.g.galeri[2 % f.g.galeri.length]} iz={[['', 'Hizmetler']]} />
    <main>
      <section className="lx-section"><div className="lx-wrap">
        <div className="lx-head"><Label index="01">Neler yapıyoruz?</Label><h2>{f.s.hizmetBaslik[0]} <em>{f.s.hizmetBaslik[1]}</em></h2><p className="lx-body">Her hizmetin detaylarını ilgili sayfada bulabilirsiniz. Aklınıza takılan bir şey olursa bize yazmanız yeterli.</p></div>
        <HizmetKartlari f={f} />
      </div></section>
      <Sss f={f} index="02" />
      <Final f={f} index="03" />
    </main>
  </Shell>;
}
