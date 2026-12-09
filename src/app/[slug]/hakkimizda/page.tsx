import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { img } from '@/data/gorseller';
import { Shell, PageHero, Label, Neden, Galeri, Final, etiketOf } from '@/components/Site';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, 'Hakkımızda') : {}; }

export default async function Hakkimizda({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  const et = etiketOf(f).toLocaleLowerCase('tr-TR');
  return <Shell f={f} aktif="/hakkimizda">
    <PageHero f={f} baslik="Hakkımızda" vurgu={f.ad} alt={`${f.semt}, ${f.sehir} · ${etiketOf(f)}`} foto={f.g.about} iz={[['', 'Hakkımızda']]} />
    <main>
      <section className="lx-section"><div className="lx-wrap lx-about-grid">
        <div>
          <Label index="01">Hikayemiz</Label>
          <h2>{f.s.hakkindaBaslik[0]}<br /><em>{f.s.hakkindaBaslik[1]}</em></h2>
          <p className="lx-body">{f.hakkinda || `${f.ad}, ${f.semt}'da ${et} alanında hizmet veren bir işletme. Kapımızdan giren herkesin kendini rahat hissetmesini, aldığı hizmetten memnun ayrılmasını önemsiyoruz.`}</p>
          <p className="lx-body">{f.s.alt} Her işte aynı özeni gösteriyor, müşterilerimizle açık ve samimi bir iletişim kuruyoruz. Sorularınızı yanıtlamaktan ve ihtiyacınıza en uygun çözümü birlikte bulmaktan mutluluk duyarız.</p>
          {f.puan && <div className="lx-stats"><div><strong>{f.puan}★</strong><span>Google puanı</span></div>{f.yorumSayisi && <div><strong>{f.yorumSayisi}</strong><span>Değerlendirme</span></div>}<div><strong>{f.semt}</strong><span>Konum</span></div></div>}
        </div>
        <div className="lx-about-media"><img src={img(f.g.galeri[0], 1100)} alt={f.ad} /></div>
      </div></section>
      <section className="lx-section lx-services"><div className="lx-wrap lx-about-grid rev">
        <div className="lx-about-media"><img src={img(f.g.galeri[1], 1100)} alt={f.ad} /></div>
        <div>
          <Label index="02">Değerlerimiz</Label>
          <h2>Neden <em>{f.ad}?</em></h2>
          <p className="lx-body">Bizi tercih eden müşterilerimizin bize tekrar gelmesinin birkaç basit nedeni var:</p>
          <Neden f={f} />
          <ul className="lx-list">{f.g.maddeler.map(m => <li key={m}>{m}</li>)}</ul>
        </div>
      </div></section>
      <section className="lx-section"><div className="lx-wrap"><div className="lx-head"><Label index="03">Galeri</Label><h2>Bizden <em>kareler.</em></h2></div><Galeri f={f} /></div></section>
      <Final f={f} index="04" />
    </main>
  </Shell>;
}
