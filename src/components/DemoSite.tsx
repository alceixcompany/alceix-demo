import type { CSSProperties, ReactNode } from 'react';
import { LuArrowUpRight, LuClock, LuMapPin, LuNavigation, LuPhone, LuStar, LuCheck, LuInstagram } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Ikon from './Ikon';
import type { Firma } from '@/lib/firmalar';

/* ALCEIX demo site — Light Barbershop temasının (lx) firmaya göre renklenen sürümü. */

const FONT_VAR: Record<string, string> = {
  grotesk: 'var(--font-grotesk)', cormorant: 'var(--font-cormorant)', playfair: 'var(--font-playfair)',
  oswald: 'var(--font-oswald)', fraunces: 'var(--font-fraunces)', dmserif: 'var(--font-dmserif)',
};

function Label({ index, children, light = false }: { index?: string; children: ReactNode; light?: boolean }) {
  return <p className={`lx-label${light ? ' is-light' : ''}`}><i aria-hidden="true" />{index ? <>{index} <b>/</b> </> : null}{children}</p>;
}

function Eylemler({ f, acik = false }: { f: Firma; acik?: boolean }) {
  return <div className="lx-actions">
    {f.telLink && <a className={`lx-btn ${acik ? 'lx-btn-cream' : 'lx-btn-ink'}`} href={f.telLink}><LuPhone aria-hidden="true" /> Hemen ara</a>}
    {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
    <a className={`lx-btn ${acik ? 'lx-btn-outline-light' : 'lx-btn-outline'}`} href={f.harita} target="_blank" rel="noopener noreferrer"><LuNavigation aria-hidden="true" /> Yol tarifi</a>
  </div>;
}

export default function DemoSite({ f }: { f: Firma }) {
  const { s } = f; const p = s.palet;
  const stil = {
    '--lx-bg': p.bg, '--lx-surface': p.surface, '--lx-warm': p.warm, '--lx-ink': p.ink, '--lx-muted': p.muted,
    '--lx-line': p.line, '--lx-accent': p.accent, '--lx-accent-light': p.accentLight, '--font-display': FONT_VAR[s.font],
  } as CSSProperties;
  const etiket = f.etiket || s.etiket;
  const bas = f.ad.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toLocaleUpperCase('tr-TR')).join('');
  const hakkinda = f.hakkinda || `${f.ad}, ${f.semt} ${f.sehir}'da ${etiket.toLocaleLowerCase('tr-TR')} alanında hizmet veriyor. ${s.alt} İşimizi severek yapıyor, her müşterimizi ilk günkü özenle ağırlıyoruz.`;
  const saatOzet = f.saatListe[0] || 'Randevu ile hizmet';
  const sss = [
    { q: `${f.ad} nerede?`, a: `${f.adres}. Yol tarifi için "Yol tarifi" butonunu kullanabilirsiniz.` },
    { q: 'Nasıl randevu alabilirim?', a: f.telLink || f.waLink ? 'Telefonla arayarak ya da WhatsApp’tan yazarak size uygun saate randevu alabilirsiniz.' : 'Bize işletmemize gelerek ulaşabilirsiniz.' },
    { q: 'Çalışma saatleriniz nedir?', a: f.saatListe.length ? f.saatListe.join(' · ') : 'Güncel çalışma saatlerimiz için bize telefonla ulaşabilirsiniz.' },
    { q: 'Fiyat bilgisi alabilir miyim?', a: 'Elbette. İhtiyacınızı yazın, size en kısa sürede bilgi verelim.' },
  ];
  const ig = f.instagram?.replace(/^@/, '');

  return <div className="lx-home" style={stil}>
    <div className="lx-demo">Bu sayfa <b>{f.ad}</b> için <a href="https://alceix.com" target="_blank" rel="noopener noreferrer"><b>ALCEIX</b></a> tarafından hazırlanmış bir <b>demo</b>dur · Henüz yayında değildir</div>

    <header className="lx-nav"><div className="lx-wrap lx-nav-in">
      <a href="#" className="lx-brand"><span className="lx-mark">{bas}</span><span>{f.ad}</span></a>
      <nav className="lx-links" aria-label="Menü"><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetler</a><a href="#ziyaret">İletişim</a><a href="#sss">SSS</a></nav>
      {f.telLink ? <a className="lx-btn lx-btn-ink lx-btn-sm" href={f.telLink}><LuPhone aria-hidden="true" /> Randevu</a>
        : f.waLink ? <a className="lx-btn lx-btn-wa lx-btn-sm" href={f.waLink}><FaWhatsapp aria-hidden="true" /> Yazın</a> : <span />}
    </div></header>

    <main id="main">
      <section className="lx-hero" aria-labelledby="lx-hero-title"><div className="lx-wrap lx-hero-grid">
        <div>
          <Label>{etiket} · {f.semt}, {f.sehir}</Label>
          <h1 id="lx-hero-title">{s.baslik[0]}<br />{s.baslik[1]}<br /><em>{s.baslik[2]}</em></h1>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} />
          <p className="lx-status"><span className="lx-dot" aria-hidden="true" /> <b>{f.ad}</b><span className="lx-status-sep" aria-hidden="true" />{f.semt}<span className="lx-status-sep" aria-hidden="true" />{saatOzet}</p>
        </div>
        <div className="lx-art" aria-hidden="true">
          <span className="lx-ring r1" /><span className="lx-ring r2" /><span className="lx-ring r3" />
          <Ikon ad={s.ikon} className="lx-art-icon" />
          <div className="lx-art-card">
            <span>{f.puan ? <LuStar /> : <LuClock />}</span>
            <div><strong>{f.puan ? `${f.puan} / 5 Google puanı` : saatOzet}</strong><small>{f.puan && f.yorumSayisi ? `${f.yorumSayisi} değerlendirme · ` : ''}{f.semt}, {f.sehir}</small></div>
          </div>
          <div className="lx-art-tag">{etiket}</div>
        </div>
      </div></section>

      <section className="lx-strip" aria-label="Kısa bilgi"><div className="lx-wrap lx-strip-grid">
        <a href={f.harita} target="_blank" rel="noopener noreferrer"><span>Adres</span><strong>{f.semt}</strong><small>{f.adres}</small></a>
        {f.telefon ? <a href={f.telLink}><span>Telefon</span><strong>{f.telefon}</strong><small>Arayın ya da WhatsApp’tan yazın</small></a>
          : <div><span>İletişim</span><strong>Bize uğrayın</strong><small>{f.adres}</small></div>}
        <div><span>Çalışma saatleri</span><strong>{saatOzet}</strong><small>{f.saatListe[1] || 'Randevunuzu önceden alın'}</small></div>
        {f.puan ? <a href={f.harita} target="_blank" rel="noopener noreferrer"><span>Google</span><strong>{f.puan} ★</strong><small>{f.yorumSayisi ? `${f.yorumSayisi} değerlendirme` : 'Google değerlendirmeleri'}</small></a>
          : <div><span>Randevu</span><strong>Kolay ve hızlı</strong><small>Telefon &amp; WhatsApp</small></div>}
      </div></section>

      <section className="lx-section" id="hakkimizda"><div className="lx-wrap lx-about-grid">
        <div>
          <Label index="01">Hakkımızda</Label>
          <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
          <p className="lx-body">{hakkinda}</p>
          <ul className="lx-why">{s.neden.map(n => <li key={n}><LuCheck aria-hidden="true" /> {n}</li>)}</ul>
          <div className="lx-stats">
            <div><strong>{f.kurulus || f.semt}</strong><span>{f.kurulus ? 'Kuruluş' : 'Konum'}</span></div>
            <div><strong>{f.puan ? `${f.puan}★` : '6+'}</strong><span>{f.puan ? 'Google puanı' : 'Hizmet'}</span></div>
            <div><strong>Randevu</strong><span>Telefon · WhatsApp</span></div>
          </div>
        </div>
        <div className="lx-mosaic" aria-hidden="true">
          {f.hizmetListe.slice(0, 4).map((h, i) => <div key={h.ad} className={`lx-tile t${i}`}><Ikon ad={h.ikon} /><span>{h.ad}</span></div>)}
        </div>
      </div></section>

      <section className="lx-section lx-services" id="hizmetler"><div className="lx-wrap">
        <div className="lx-head">
          <Label index="02">Hizmetlerimiz</Label>
          <h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2>
          <p className="lx-body">{f.semt} ve çevresinde {etiket.toLocaleLowerCase('tr-TR')} ihtiyaçlarınız için buradayız.</p>
        </div>
        <div className="lx-cards">{f.hizmetListe.map((h, i) => <article key={h.ad} className="lx-card">
          <div className="lx-card-art"><Ikon ad={h.ikon} className="lx-card-big" /><span className="lx-icon"><Ikon ad={h.ikon} /></span><small>{String(i + 1).padStart(2, '0')}</small></div>
          <div className="lx-card-body"><p className="lx-card-cat">{etiket}</p><h3>{h.ad}</h3>{h.aciklama && <p>{h.aciklama}</p>}</div>
        </article>)}</div>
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

      <section className="lx-section lx-visit" id="ziyaret"><div className="lx-wrap lx-visit-grid">
        <div>
          <Label index="04">Bizi ziyaret edin</Label>
          <h2>Yolunuz düşerse<br /><em>uğrayın.</em></h2>
          <dl className="lx-visit-list">
            <div><dt>Adres</dt><dd><strong>{f.adres}</strong><span>{f.semt}, {f.sehir}</span></dd></div>
            {f.telefon && <div><dt>Telefon</dt><dd><strong><a href={f.telLink}>{f.telefon}</a></strong><span>Arayın ya da WhatsApp’tan yazın</span></dd></div>}
            {f.saatListe.length > 0 && <div><dt>Saatler</dt><dd><ul className="lx-hours">{f.saatListe.map(x => <li key={x}>{x}</li>)}</ul></dd></div>}
            {ig && <div><dt>Instagram</dt><dd><strong><a href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer"><LuInstagram aria-hidden="true" /> @{ig}</a></strong></dd></div>}
          </dl>
          <Eylemler f={f} />
        </div>
        <div className="lx-map"><iframe title={`Harita: ${f.ad}`} src={f.haritaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div></section>

      <section className="lx-section lx-faq" id="sss"><div className="lx-wrap lx-faq-grid">
        <div><Label index="05">Sık sorulanlar</Label><h2>Merak <em>edilenler.</em></h2><p className="lx-body">Aklınıza takılan başka bir şey varsa bize yazmanız yeterli.</p></div>
        <div>{sss.map(x => <details key={x.q}><summary>{x.q}<i aria-hidden="true">+</i></summary><p>{x.a}</p></details>)}</div>
      </div></section>

      <section className="lx-final"><div className="lx-wrap">
        <Label index="06" light>{f.ad}</Label>
        <h2>{s.final[0]} <em>{s.final[1]}</em></h2>
        <p>{f.semt}, {f.sehir}. Hemen arayın ya da WhatsApp’tan yazın, gerisini birlikte planlayalım.</p>
        <Eylemler f={f} acik />
      </div></section>
    </main>

    <footer className="lx-footer"><div className="lx-wrap lx-footer-grid">
      <div><a href="#" className="lx-brand"><span className="lx-mark">{bas}</span><span>{f.ad}</span></a><p>{f.adres}</p></div>
      <div className="lx-footer-links"><a href="#hakkimizda">Hakkımızda</a><a href="#hizmetler">Hizmetler</a><a href="#ziyaret">İletişim</a><a href={f.harita} target="_blank" rel="noopener noreferrer">Haritada aç <LuArrowUpRight aria-hidden="true" /></a></div>
      <div className="lx-footer-sign"><p>© {new Date().getFullYear()} {f.ad}</p><p>Hakları <a href="https://alceix.com" target="_blank" rel="noopener noreferrer">Alceix</a> tarafından saklıdır</p></div>
    </div></footer>

    <div className="lx-mbar">
      {f.telLink && <a className="lx-btn lx-btn-ink" href={f.telLink}><LuPhone aria-hidden="true" /> Ara</a>}
      {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
      {!f.telLink && !f.waLink && <a className="lx-btn lx-btn-ink" href={f.harita}><LuMapPin aria-hidden="true" /> Yol tarifi</a>}
    </div>
  </div>;
}
