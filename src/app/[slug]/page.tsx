import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowUpRight, LuStar } from 'react-icons/lu';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { img } from '@/data/gorseller';
import { Shell, Label, Eylemler, Strip, HizmetKartlari, BlogKartlari, Galeri, Ziyaret, Final, Sss, Neden, yol, etiketOf } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, etiketOf(f)) : {}; }

export default async function Ana({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  const s = f.s;
  const hakkinda = f.hakkinda || `${f.ad}, ${f.semt} ${f.sehir}'da ${etiketOf(f).toLocaleLowerCase('tr-TR')} alanında hizmet veriyor. ${s.alt} İşimizi severek yapıyor, her misafirimizi ilk günkü özenle ağırlıyoruz.`;
  return <Shell f={f} aktif="">
    <main id="main">
      <section className="lx-hero" aria-labelledby="h1">
        <img src={img(f.g.hero, 2000)} alt="" className="lx-hero-photo" />
        <div className="lx-hero-wash" />
        <div className="lx-wrap lx-hero-inner">
          <Label>{etiketOf(f)} · {f.semt}, {f.sehir}</Label>
          <h1 id="h1">{s.baslik[0]}<br />{s.baslik[1]}<br /><em>{s.baslik[2]}</em></h1>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} />
          <p className="lx-status"><span className="lx-dot" aria-hidden="true" /> <b>{f.ad}</b><span className="lx-status-sep" />{f.semt}{f.puan ? <><span className="lx-status-sep" /><LuStar aria-hidden="true" /> {f.puan} Google</> : null}</p>
        </div>
      </section>
      <Strip f={f} />
      <section className="lx-section"><div className="lx-wrap lx-about-grid">
        <div>
          <Label index="01">Hakkımızda</Label>
          <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
          <p className="lx-body">{hakkinda}</p>
          <Neden f={f} />
          <Link href={yol(f, '/hakkimizda')} className="lx-link">Bizi daha yakından tanıyın <LuArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="lx-about-media"><img src={img(f.g.about, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>
      </div></section>
      <section className="lx-section lx-services"><div className="lx-wrap">
        <div className="lx-head-row"><div className="lx-head"><Label index="02">Hizmetlerimiz</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
          <Link href={yol(f, '/hizmetler')} className="lx-link">Tüm hizmetler <LuArrowUpRight aria-hidden="true" /></Link></div>
        <HizmetKartlari f={f} limit={6} />
      </div></section>
      <section className="lx-section lx-dark"><div className="lx-wrap">
        <Label index="03" light>Nasıl çalışıyoruz?</Label>
        <h2>Üç adımda <em>hizmet.</em></h2>
        <div className="lx-steps">
          <div><b>01</b><h3>Bize ulaşın</h3><p>Telefonla arayın ya da WhatsApp’tan ihtiyacınızı yazın.</p></div>
          <div><b>02</b><h3>Randevunuzu alın</h3><p>Size uygun gün ve saati birlikte belirleyelim.</p></div>
          <div><b>03</b><h3>Gerisini bize bırakın</h3><p>Özenle, zamanında ve memnuniyet odaklı hizmet.</p></div>
        </div>
      </div></section>
      <section className="lx-section"><div className="lx-wrap">
        <div className="lx-head"><Label index="04">Galeri</Label><h2>Atmosferimizden <em>kareler.</em></h2></div>
        <Galeri f={f} />
      </div></section>
      <section className="lx-section lx-services"><div className="lx-wrap">
        <div className="lx-head-row"><div className="lx-head"><Label index="05">Blog</Label><h2>Faydalı <em>yazılar.</em></h2></div>
          <Link href={yol(f, '/blog')} className="lx-link">Tüm yazılar <LuArrowUpRight aria-hidden="true" /></Link></div>
        <BlogKartlari f={f} limit={3} />
      </div></section>
      <Ziyaret f={f} />
      <Sss f={f} />
      <Final f={f} />
    </main>
  </Shell>;
}
