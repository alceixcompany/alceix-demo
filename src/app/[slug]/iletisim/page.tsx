import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LuClock, LuMapPin, LuPhone } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { firmaGetir, tumSluglar } from '@/lib/firmalar';
import { meta } from '@/lib/meta';
import { Shell, PageHero, Label, Eylemler } from '@/components/Site';
import IletisimFormu from '@/components/IletisimFormu';

export const dynamicParams = false;
export function generateStaticParams() { return tumSluglar().map(slug => ({ slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const f = firmaGetir((await params).slug); return f ? meta(f, 'İletişim') : {}; }

export default async function Iletisim({ params }: P) {
  const f = firmaGetir((await params).slug); if (!f) notFound();
  return <Shell f={f} aktif="/iletisim">
    <PageHero f={f} baslik="İletişim" alt="Randevu ve bilgi için bize ulaşın" foto={f.g.hero} iz={[['', 'İletişim']]} />
    <main>
      <section className="lx-section"><div className="lx-wrap">
        <div className="lx-contact-cards">
          <a href={f.harita} target="_blank" rel="noopener noreferrer"><LuMapPin aria-hidden="true" /><span>Adres</span><strong>{f.adres}</strong></a>
          {f.telefon && <a href={f.telLink}><LuPhone aria-hidden="true" /><span>Telefon</span><strong>{f.telefon}</strong></a>}
          {f.waLink && <a href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /><span>WhatsApp</span><strong>Hemen yazın</strong></a>}
          <div><LuClock aria-hidden="true" /><span>Çalışma saatleri</span><strong>{f.saatListe.join(' · ') || 'Randevu ile'}</strong></div>
        </div>
        <div className="lx-contact-grid">
          <div>
            <Label index="01">Bize yazın</Label>
            <h2>Randevu <em>alın.</em></h2>
            <p className="lx-body">Formu doldurun, mesajınız WhatsApp üzerinden doğrudan bize ulaşsın. Dilerseniz hemen arayabilirsiniz.</p>
            {f.waLink ? <IletisimFormu wa={f.waLink} ad={f.ad} hizmetler={f.hizmetListe.map(h => h.ad)} /> : <Eylemler f={f} />}
          </div>
          <div className="lx-map"><iframe title={`Harita: ${f.ad}`} src={f.haritaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        </div>
      </div></section>
    </main>
  </Shell>;
}
