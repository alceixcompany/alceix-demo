import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { Shell, PageHero, Label, BlogKartlari, Final } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, 'Blog') : {}; }

export default async function Blog({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  return <Shell f={f} aktif="/blog">
    <PageHero f={f} baslik="Blog" alt="Faydalı bilgiler, öneriler ve rehberler" foto={f.g.galeri[3 % f.g.galeri.length]} iz={[['', 'Blog']]} />
    <main>
      <section className="lx-section"><div className="lx-wrap">
        <div className="lx-head"><Label index="01">Yazılar</Label><h2>Bilmeniz gereken <em>her şey.</em></h2></div>
        <BlogKartlari f={f} />
      </div></section>
      <Final f={f} index="02" />
    </main>
  </Shell>;
}
