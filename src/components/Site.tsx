import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { LuArrowUpRight, LuClock, LuMapPin, LuNavigation, LuPhone, LuCheck, LuInstagram, LuMenu, LuArrowRight, LuChevronRight } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Ikon from './Ikon';
import type { Firma } from '@/lib/firmalar';
import { img } from '@/data/gorseller';

/* ALCEIX demo site — Light Barbershop (lx) temasının çok sayfalı, firmaya göre renklenen sürümü. */

const FONT_VAR: Record<string, string> = {
  grotesk: 'var(--font-grotesk)', cormorant: 'var(--font-cormorant)', playfair: 'var(--font-playfair)',
  oswald: 'var(--font-oswald)', fraunces: 'var(--font-fraunces)', dmserif: 'var(--font-dmserif)',
};

export const yol = (f: Firma, p = '') => `/${f.slug}${p}`;
export const etiketOf = (f: Firma) => f.etiket || f.s.etiket;

export function Label({ index, children, light = false }: { index?: string; children: ReactNode; light?: boolean }) {
  return <p className={`lx-label${light ? ' is-light' : ''}`}><i aria-hidden="true" />{index ? <>{index} <b>/</b> </> : null}{children}</p>;
}

export function Eylemler({ f, acik = false }: { f: Firma; acik?: boolean }) {
  return <div className="lx-actions">
    {f.telLink && <a className={`lx-btn ${acik ? 'lx-btn-cream' : 'lx-btn-ink'}`} href={f.telLink}><LuPhone aria-hidden="true" /> Hemen ara</a>}
    {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
    <a className={`lx-btn ${acik ? 'lx-btn-outline-light' : 'lx-btn-outline'}`} href={f.harita} target="_blank" rel="noopener noreferrer"><LuNavigation aria-hidden="true" /> Yol tarifi</a>
  </div>;
}

function Marka({ f }: { f: Firma }) {
  const bas = f.ad.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toLocaleUpperCase('tr-TR')).join('');
  return <Link href={yol(f)} className="lx-brand">
    {f.logo ? <img src={f.logo} alt={`${f.ad} logo`} className="lx-logo" /> : <span className="lx-mark">{bas}</span>}
    <span>{f.ad}</span>
  </Link>;
}

const MENU = [['', 'Ana Sayfa'], ['/hakkimizda', 'Hakkımızda'], ['/hizmetler', 'Hizmetler'], ['/blog', 'Blog'], ['/iletisim', 'İletişim']];

export function Shell({ f, aktif, children }: { f: Firma; aktif: string; children: ReactNode }) {
  const p = f.s.palet;
  const stil = {
    '--lx-bg': p.bg, '--lx-surface': p.surface, '--lx-warm': p.warm, '--lx-ink': p.ink, '--lx-muted': p.muted,
    '--lx-line': p.line, '--lx-accent': p.accent, '--lx-accent-light': p.accentLight, '--font-display': FONT_VAR[f.s.font],
    '--lx-deep': f.tema.v.deep, '--lx-on-deep': f.tema.v.onDeep,
  } as CSSProperties;
  const ig = f.instagram?.replace(/^@/, '');
  return <div className="lx-home" data-tema={f.tema.ad} data-varyant={f.tema.v.ad} style={stil}>
    <div className="lx-demo">Bu site <b>{f.ad}</b> için <a href="https://alceix.com" target="_blank" rel="noopener noreferrer"><b>ALCEIX</b></a> tarafından hazırlanmış bir <b>demo</b>dur · Henüz yayında değildir</div>
    <div className="lx-top"><div className="lx-wrap lx-top-in">
      <span><LuMapPin aria-hidden="true" /> {f.semt}, {f.sehir}</span>
      {f.saatListe[0] && <span className="lx-top-hide"><LuClock aria-hidden="true" /> {f.saatListe[0]}</span>}
      {f.telefon && <a href={f.telLink}><LuPhone aria-hidden="true" /> {f.telefon}</a>}
    </div></div>
    <header className="lx-nav"><div className="lx-wrap lx-nav-in">
      <Marka f={f} />
      <nav className="lx-links" aria-label="Menü">{MENU.map(([h, t]) => <Link key={h} href={yol(f, h)} className={aktif === h ? 'is-on' : ''}>{t}</Link>)}</nav>
      <div className="lx-nav-cta">
        {f.telLink ? <a className="lx-btn lx-btn-ink lx-btn-sm" href={f.telLink}><LuPhone aria-hidden="true" /> Randevu</a>
          : f.waLink ? <a className="lx-btn lx-btn-wa lx-btn-sm" href={f.waLink}><FaWhatsapp aria-hidden="true" /> Yazın</a> : null}
        <details className="lx-mmenu"><summary aria-label="Menüyü aç"><LuMenu /></summary>
          <div>{MENU.map(([h, t]) => <Link key={h} href={yol(f, h)}>{t}</Link>)}</div>
        </details>
      </div>
    </div></header>

    {children}

    <footer className="lx-footer"><div className="lx-wrap">
      <div className="lx-footer-grid">
        <div><Marka f={f} /><p>{f.s.alt}</p>{ig && <a className="lx-ig" href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer"><LuInstagram aria-hidden="true" /> @{ig}</a>}</div>
        <div><h4>Sayfalar</h4>{MENU.map(([h, t]) => <Link key={h} href={yol(f, h)}>{t}</Link>)}</div>
        <div><h4>Hizmetler</h4>{f.hizmetListe.slice(0, 6).map(h => <Link key={h.slug} href={yol(f, `/hizmetler/${h.slug}`)}>{h.ad}</Link>)}</div>
        <div><h4>İletişim</h4><p>{f.adres}</p>{f.telefon && <a href={f.telLink}>{f.telefon}</a>}{f.saatListe.map(x => <p key={x}>{x}</p>)}<a href={f.harita} target="_blank" rel="noopener noreferrer">Haritada aç <LuArrowUpRight aria-hidden="true" /></a></div>
      </div>
      <div className="lx-footer-bottom"><p>© {new Date().getFullYear()} {f.ad}. Tüm hakları saklıdır.</p><p className="lx-footer-sign">Hakları <a href="https://alceix.com" target="_blank" rel="noopener noreferrer">Alceix</a> tarafından saklıdır</p></div>
    </div></footer>

    <div className="lx-mbar">
      {f.telLink && <a className="lx-btn lx-btn-ink" href={f.telLink}><LuPhone aria-hidden="true" /> Ara</a>}
      {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
      {!f.telLink && !f.waLink && <a className="lx-btn lx-btn-ink" href={f.harita}><LuMapPin aria-hidden="true" /> Yol tarifi</a>}
    </div>
  </div>;
}

export function PageHero({ f, baslik, vurgu, alt, foto, iz }: { f: Firma; baslik: string; vurgu?: string; alt?: string; foto: string; iz: [string, string][] }) {
  return <section className="lx-phero">
    <img src={img(foto, 1800)} alt="" className="lx-phero-img" />
    <div className="lx-phero-wash" />
    <div className="lx-wrap lx-phero-in">
      <nav className="lx-crumbs" aria-label="Konum"><Link href={yol(f)}>Ana Sayfa</Link>{iz.map(([h, t]) => <span key={h}><LuChevronRight aria-hidden="true" />{h ? <Link href={yol(f, h)}>{t}</Link> : t}</span>)}</nav>
      <h1>{baslik}{vurgu && <> <em>{vurgu}</em></>}</h1>
      {alt && <p>{alt}</p>}
    </div>
  </section>;
}

export function Strip({ f }: { f: Firma }) {
  return <section className="lx-strip" aria-label="Kısa bilgi"><div className="lx-wrap lx-strip-grid">
    <a href={f.harita} target="_blank" rel="noopener noreferrer"><span>Adres</span><strong>{f.semt}</strong><small>{f.adres}</small></a>
    {f.telefon ? <a href={f.telLink}><span>Telefon</span><strong>{f.telefon}</strong><small>Arayın ya da WhatsApp’tan yazın</small></a>
      : <div><span>İletişim</span><strong>Bize uğrayın</strong><small>{f.adres}</small></div>}
    <div><span>Çalışma saatleri</span><strong>{f.saatListe[0] || 'Randevu ile'}</strong><small>{f.saatListe[1] || 'Randevunuzu önceden alın'}</small></div>
    {f.puan ? <a href={f.harita} target="_blank" rel="noopener noreferrer"><span>Google</span><strong>{f.puan} ★</strong><small>{f.yorumSayisi ? `${f.yorumSayisi} değerlendirme` : 'Google değerlendirmeleri'}</small></a>
      : <div><span>Randevu</span><strong>Kolay ve hızlı</strong><small>Telefon &amp; WhatsApp</small></div>}
  </div></section>;
}

export function HizmetKartlari({ f, limit }: { f: Firma; limit?: number }) {
  const l = limit ? f.hizmetListe.slice(0, limit) : f.hizmetListe;
  return <div className="lx-cards">{l.map((h, i) => <Link key={h.slug} href={yol(f, `/hizmetler/${h.slug}`)} className="lx-card">
    <div className="lx-card-img"><img src={img(h.gorsel, 800)} alt={h.ad} loading="lazy" /><span className="lx-icon"><Ikon ad={h.ikon} /></span><small>{String(i + 1).padStart(2, '0')}</small></div>
    <div className="lx-card-body"><p className="lx-card-cat">{etiketOf(f)}</p><h3>{h.ad}</h3><p>{h.aciklama}</p><span className="lx-more">Detaylı bilgi <LuArrowRight aria-hidden="true" /></span></div>
  </Link>)}</div>;
}

export function BlogKartlari({ f, limit }: { f: Firma; limit?: number }) {
  const l = limit ? f.yazilar.slice(0, limit) : f.yazilar;
  return <div className="lx-posts">{l.map((y, i) => <Link key={y.slug} href={yol(f, `/blog/${y.slug}`)} className="lx-post">
    <div className="lx-post-img"><img src={img(f.g.galeri[(i + 3) % f.g.galeri.length], 800)} alt="" loading="lazy" /></div>
    <div className="lx-post-body"><p className="lx-card-cat">{etiketOf(f)} · {y.okuma} dk okuma</p><h3>{y.baslik}</h3><p>{y.ozet}</p><span className="lx-more">Yazıyı oku <LuArrowRight aria-hidden="true" /></span></div>
  </Link>)}</div>;
}

export function Galeri({ f }: { f: Firma }) {
  return <div className="lx-gallery">{f.g.galeri.slice(0, 6).map((id, i) => <figure key={id} className={`g${i}`}><img src={img(id, 900)} alt={`${f.ad} – ${etiketOf(f)}`} loading="lazy" /></figure>)}</div>;
}

export function Ziyaret({ f, index = '06' }: { f: Firma; index?: string }) {
  const ig = f.instagram?.replace(/^@/, '');
  return <section className="lx-section lx-visit" id="ziyaret"><div className="lx-wrap lx-visit-grid">
    <div>
      <Label index={index}>Bizi ziyaret edin</Label>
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
  </div></section>;
}

export function Final({ f, index = '08' }: { f: Firma; index?: string }) {
  return <section className="lx-final" style={{ backgroundImage: `linear-gradient(0deg,color-mix(in srgb,var(--lx-deep) 86%,transparent),color-mix(in srgb,var(--lx-deep) 86%,transparent)),url(${img(f.g.hero, 1800)})` }}><div className="lx-wrap">
    <Label index={index} light>{f.ad}</Label>
    <h2>{f.s.final[0]} <em>{f.s.final[1]}</em></h2>
    <p>{f.semt}, {f.sehir}. Hemen arayın ya da WhatsApp’tan yazın, gerisini birlikte planlayalım.</p>
    <Eylemler f={f} acik />
  </div></section>;
}

export function Sss({ f, index = '07' }: { f: Firma; index?: string }) {
  const sss = [
    { q: `${f.ad} nerede?`, a: `${f.adres}. Yol tarifi için "Yol tarifi" butonunu kullanabilirsiniz.` },
    { q: 'Nasıl randevu alabilirim?', a: f.telLink || f.waLink ? 'Telefonla arayarak ya da WhatsApp’tan yazarak size uygun saate randevu alabilirsiniz.' : 'Bize işletmemize gelerek ulaşabilirsiniz.' },
    { q: 'Çalışma saatleriniz nedir?', a: f.saatListe.length ? f.saatListe.join(' · ') : 'Güncel çalışma saatlerimiz için bize telefonla ulaşabilirsiniz.' },
    { q: 'Fiyat bilgisi alabilir miyim?', a: 'Elbette. İhtiyacınızı yazın ya da arayın, size en kısa sürede bilgi verelim.' },
    { q: `Hangi hizmetleri veriyorsunuz?`, a: f.hizmetListe.map(h => h.ad).join(', ') + '.' },
  ];
  return <section className="lx-section lx-faq" id="sss"><div className="lx-wrap lx-faq-grid">
    <div><Label index={index}>Sık sorulanlar</Label><h2>Merak <em>edilenler.</em></h2><p className="lx-body">Aklınıza takılan başka bir şey varsa bize yazmanız yeterli.</p></div>
    <div>{sss.map(x => <details key={x.q}><summary>{x.q}<i aria-hidden="true">+</i></summary><p>{x.a}</p></details>)}</div>
  </div></section>;
}

export function Neden({ f }: { f: Firma }) {
  return <ul className="lx-why">{f.s.neden.map(n => <li key={n}><LuCheck aria-hidden="true" /> {n}</li>)}</ul>;
}

export function IletisimKart({ f }: { f: Firma }) {
  return <aside className="lx-side-card">
    <h3>Randevu &amp; bilgi</h3>
    <p>{f.ad} · {f.semt}</p>
    {f.telefon && <a className="lx-side-row" href={f.telLink}><LuPhone aria-hidden="true" /> {f.telefon}</a>}
    {f.saatListe[0] && <p className="lx-side-row"><LuClock aria-hidden="true" /> {f.saatListe[0]}</p>}
    <a className="lx-side-row" href={f.harita} target="_blank" rel="noopener noreferrer"><LuMapPin aria-hidden="true" /> {f.adres}</a>
    <div className="lx-side-actions">
      {f.telLink && <a className="lx-btn lx-btn-ink" href={f.telLink}><LuPhone aria-hidden="true" /> Ara</a>}
      {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>}
    </div>
  </aside>;
}
