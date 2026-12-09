import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowRight } from 'react-icons/lu';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { img } from '@/data/gorseller';
import { Shell, PageHero, IletisimKart, Final, yol, etiketOf } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().flatMap(slug => (firmaGetir(slug)?.yazilar || []).map(y => ({ slug, yazi: y.slug }))); }
type P = { params: Promise<{ slug: string; yazi: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, yazi } = await params; const f = firmaGetir(slug); const y = f?.yazilar.find(x => x.slug === yazi);
  return f && y ? meta(f, y.baslik, y.ozet) : {};
}

export default async function Yazi({ params }: P) {
  const { slug, yazi } = await params; const f = firmaGetir(slug); const i = f?.yazilar.findIndex(x => x.slug === yazi) ?? -1;
  if (!f || i < 0) notFound();
  const y = f.yazilar[i];
  return <Shell f={f} aktif="/blog">
    <PageHero f={f} baslik={y.baslik} alt={`${etiketOf(f)} · ${y.okuma} dk okuma`} foto={f.g.galeri[(i + 3) % f.g.galeri.length]} iz={[['/blog', 'Blog'], ['', y.baslik]]} />
    <main>
      <section className="lx-section"><div className="lx-wrap lx-detail">
        <article className="lx-prose">
          <p className="lx-lead">{y.ozet}</p>
          {y.bolumler.map((b, k) => <div key={b.h}><h2>{b.h}</h2>{b.p.map(p => <p key={p}>{p}</p>)}{k === 0 && <img src={img(f.g.galeri[(i + 4) % f.g.galeri.length], 1200)} alt="" className="lx-prose-img" />}</div>)}
          <div className="lx-author">Bu yazı {f.ad} tarafından hazırlanmıştır. Sorularınız için bize her zaman ulaşabilirsiniz.</div>
        </article>
        <div className="lx-side">
          <IletisimKart f={f} />
          <div className="lx-side-list"><h3>Diğer yazılar</h3>{f.yazilar.filter(x => x.slug !== y.slug).map(d => <Link key={d.slug} href={yol(f, `/blog/${d.slug}`)}>{d.baslik}<LuArrowRight aria-hidden="true" /></Link>)}</div>
          <div className="lx-side-list"><h3>Hizmetlerimiz</h3>{f.hizmetListe.slice(0, 5).map(d => <Link key={d.slug} href={yol(f, `/hizmetler/${d.slug}`)}>{d.ad}<LuArrowRight aria-hidden="true" /></Link>)}</div>
        </div>
      </div></section>
      <Final f={f} index="" />
    </main>
  </Shell>;
}
