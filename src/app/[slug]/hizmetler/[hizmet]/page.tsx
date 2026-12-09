import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuCheck, LuArrowRight } from 'react-icons/lu';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { img } from '@/data/gorseller';
import { Shell, PageHero, Label, IletisimKart, Final, yol, etiketOf } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().flatMap(slug => (firmaGetir(slug)?.hizmetListe || []).map(h => ({ slug, hizmet: h.slug }))); }
type P = { params: Promise<{ slug: string; hizmet: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, hizmet } = await params; const f = firmaGetir(slug); const h = f?.hizmetListe.find(x => x.slug === hizmet);
  return f && h ? meta(f, `${h.ad} ${f.semt}`, `${f.ad} – ${f.semt} ${h.ad}. ${h.aciklama}`) : {};
}

export default async function Hizmet({ params }: P) {
  const { slug, hizmet } = await params; const f = firmaGetir(slug); const h = f?.hizmetListe.find(x => x.slug === hizmet);
  if (!f || !h) notFound();
  const digerleri = f.hizmetListe.filter(x => x.slug !== h.slug);
  return <Shell f={f} aktif="/hizmetler">
    <PageHero f={f} baslik={h.ad} vurgu={f.semt} alt={h.aciklama} foto={h.gorsel} iz={[['/hizmetler', 'Hizmetler'], ['', h.ad]]} />
    <main>
      <section className="lx-section"><div className="lx-wrap lx-detail">
        <article className="lx-prose">
          <Label index="01">{etiketOf(f)}</Label>
          <h2>{h.ad} <em>hakkında.</em></h2>
          <p>{h.ad}, {f.ad} olarak {f.semt}’da sunduğumuz hizmetlerden biri. {h.aciklama} Her uygulamada ihtiyacınızı dinleyerek başlıyor, işi özenle ve zamanında tamamlıyoruz.</p>
          <img src={img(f.g.galeri[(f.hizmetListe.indexOf(h) + 2) % f.g.galeri.length], 1200)} alt={`${f.ad} ${h.ad}`} className="lx-prose-img" />
          <h3>Bu hizmette neler var?</h3>
          <ul className="lx-checks">{f.g.maddeler.map(m => <li key={m}><LuCheck aria-hidden="true" />{m}</li>)}</ul>
          <h3>Nasıl ilerliyoruz?</h3>
          <ol className="lx-ol"><li><b>Ön görüşme.</b> Telefonla ya da WhatsApp’tan ihtiyacınızı kısaca anlatın.</li><li><b>Randevu.</b> Size uygun gün ve saati belirleyelim.</li><li><b>Uygulama.</b> İşi özenle yapıyor, her adımda sizi bilgilendiriyoruz.</li><li><b>Sonrası.</b> Aklınıza takılan her şey için bize ulaşabilirsiniz.</li></ol>
          <h3>Sık sorulanlar</h3>
          <details><summary>{h.ad} için randevu gerekli mi?<i>+</i></summary><p>Beklemeden hizmet almanız için randevu almanızı öneririz. Telefon ya da WhatsApp üzerinden kolayca ayarlayabilirsiniz.</p></details>
          <details><summary>{h.ad} fiyatı ne kadar?<i>+</i></summary><p>Fiyat; ihtiyaca ve kapsamına göre değişir. Bizi arayın ya da yazın, size net bilgi verelim.</p></details>
          <details><summary>Nerede hizmet veriyorsunuz?<i>+</i></summary><p>{f.adres}. {f.semt} ve çevresinden kolayca ulaşabilirsiniz.</p></details>
        </article>
        <div className="lx-side">
          <IletisimKart f={f} />
          <div className="lx-side-list"><h3>Diğer hizmetler</h3>{digerleri.map(d => <Link key={d.slug} href={yol(f, `/hizmetler/${d.slug}`)}>{d.ad}<LuArrowRight aria-hidden="true" /></Link>)}</div>
        </div>
      </div></section>
      <Final f={f} index="02" />
    </main>
  </Shell>;
}
