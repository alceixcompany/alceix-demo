import Link from 'next/link';
import { LuArrowUpRight, LuStar, LuArrowRight, LuClock, LuMapPin, LuPhone, LuCheck } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Ikon from './Ikon';
import type { Firma } from '@/lib/firmalar';
import { img } from '@/data/gorseller';
import { Label, Eylemler, BlogKartlari, Galeri, Ziyaret, Final, Sss, Neden, yol, etiketOf } from './Site';

/* Sektöre göre dört ayrı ana sayfa kompozisyonu. Ortak bölümler (ziyaret, SSS, blog, final) Site.tsx'ten gelir;
   kahraman alanı ve imza bölümleri her temada farklıdır. Uydurma yorum, sayı, ödül YOK — yalnız firmanın gerçek verisi. */

const hakkindaMetni = (f: Firma) => {
  if (f.hakkinda) return f.hakkinda;
  const yer = f.adres.split(',').slice(0, 2).join(',').trim();
  const puan = f.puan && f.yorumSayisi ? ` Google'da ${f.yorumSayisi} kişi bizi değerlendirdi; ortalamamız ${String(f.puan).replace('.', ',')}.` : '';
  const saat = f.saatListe.length && !/\d:\d\d/.test(f.s.alt) ? ` Çalışma saatlerimiz: ${f.saatListe.join(', ')}.` : '';
  return `${f.ad} — ${yer}, ${f.semt}. ${f.s.alt}${puan}${saat} Sorunuz varsa arayın ya da WhatsApp'tan yazın.`;
};

function Puan({ f, sinif = '' }: { f: Firma; sinif?: string }) {
  if (!f.puan) return null;
  return <a className={`tm-puan ${sinif}`} href={f.harita} target="_blank" rel="noopener noreferrer">
    <span className="tm-yildiz" aria-hidden="true">{'★★★★★'}</span>
    <b>{f.puan.toFixed(1)}</b><small>Google{f.yorumSayisi ? ` · ${f.yorumSayisi} değerlendirme` : ''}</small>
  </a>;
}

function Kayan({ f, ayrac = '✦' }: { f: Firma; ayrac?: string }) {
  const k = [...f.hizmetListe.map(h => h.ad), f.semt];
  const satir = k.flatMap((x, i) => [<span key={'a' + i}>{x}</span>, <i key={'b' + i} aria-hidden="true">{ayrac}</i>]);
  return <div className="tm-kayan" aria-hidden="true"><div className="tm-kayan-in">{satir}{satir}</div></div>;
}

function AdKapsul({ f }: { f: Firma }) {
  return <p className="tm-acik"><span className="lx-dot" aria-hidden="true" /> {f.saatListe[0] || 'Randevu ile çalışıyoruz'}</p>;
}

/* ───────────────────────── NOIR — berber, hukuk, emlak ───────────────────────── */
export function NoirAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  return <main id="main">
    <section className={`tm-hero nr-hero nr-${h}`} aria-labelledby="h1">
      {h === 'full' && <><img src={img(f.g.hero, 2000)} alt="" className="nr-bg" /><div className="nr-veil" /></>}
      <div className="lx-wrap nr-grid">
        <div className="nr-text tm-in">
          <Label>{etiketOf(f)} · {f.semt}</Label>
          <h1 id="h1"><span className="nr-ad">{f.ad}</span><span className="nr-slogan">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></span></h1>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} acik />
          <div className="nr-meta"><AdKapsul f={f} /><Puan f={f} /></div>
        </div>
        {h === 'split' && <div className="nr-frame tm-in d2"><img src={img(f.g.hero, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} /><span className="nr-corner" aria-hidden="true" /></div>}
      </div>
      {h === 'stack' && <div className="lx-wrap nr-strip tm-in d2">{[f.g.hero, f.g.galeri[0], f.g.galeri[1]].map((id, i) => <figure key={id} className={`s${i}`}><img src={img(id, 900)} alt="" /></figure>)}</div>}
    </section>
    <Kayan f={f} />
    <section className="lx-section nr-menu"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="01">Hizmetler</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
        <Link href={yol(f, '/hizmetler')} className="lx-link">Tümünü gör <LuArrowUpRight aria-hidden="true" /></Link></div>
      <ol className="nr-list">{f.hizmetListe.map((x, i) => <li key={x.slug}><Link href={yol(f, `/hizmetler/${x.slug}`)}>
        <b>{String(i + 1).padStart(2, '0')}</b><span className="nr-name">{x.ad}</span><span className="nr-desc">{x.aciklama}</span><span className="nr-go" aria-hidden="true"><LuArrowUpRight /></span>
        <img src={img(x.gorsel, 500)} alt="" className="nr-peek" loading="lazy" />
      </Link></li>)}</ol>
    </div></section>
    <section className="lx-section nr-about"><div className="lx-wrap lx-about-grid rev">
      <div className="nr-about-img tm-rv"><img src={img(f.g.about, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>
      <div className="tm-rv">
        <Label index="02">Hakkımızda</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <Neden f={f} />
        <Link href={yol(f, '/hakkimizda')} className="lx-link">Hikâyemiz <LuArrowUpRight aria-hidden="true" /></Link>
      </div>
    </div></section>
    <section className="lx-section nr-gal"><div className="lx-wrap"><div className="lx-head"><Label index="03">Atmosfer</Label><h2>İçeriden <em>kareler.</em></h2></div></div>
      <div className="nr-scroll">{f.g.galeri.map((id, i) => <figure key={id} className={i % 3 === 1 ? 'tall' : ''}><img src={img(id, 900)} alt={`${f.ad} – ${etiketOf(f)}`} loading="lazy" /></figure>)}</div>
    </section>
    <Ziyaret f={f} index="04" />
    <Sss f={f} index="05" />
    <Final f={f} index="06" />
  </main>;
}

/* ───────────────────────── GARAGE — oto servis, galeri, spor ───────────────────────── */
export function GarageAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  const veriler: [string, string][] = [];
  if (f.puan) veriler.push([`${f.puan.toFixed(1)}★`, 'Google puanı']);
  if (f.yorumSayisi) veriler.push([String(f.yorumSayisi), 'Google değerlendirmesi']);
  veriler.push([String(f.hizmetListe.length), 'Hizmet alanı']);
  veriler.push([f.semt, f.sehir]);
  const adimlar = [['Arayın', 'Sorunu telefonda ya da WhatsApp’tan kısaca anlatın.'], ['Getirin', 'Size uygun saatte aracınızı servise bırakın.'], ['Ön kontrol', 'Yapılacak işi ve parçaları önce sizinle konuşuruz.'], ['Teslim', 'İş bitince yapılanları açıkça anlatıp teslim ederiz.']];
  return <main id="main">
    <section className={`tm-hero gr-hero gr-${h}`} aria-labelledby="h1">
      <div className="gr-stripe" aria-hidden="true" />
      <div className="gr-photo"><img src={img(f.g.hero, 2000)} alt="" /></div>
      <div className="lx-wrap gr-in">
        <div className="gr-panel tm-in">
          <p className="gr-tag"><Ikon ad={s.ikon} /> {etiketOf(f)} · {f.semt}</p>
          <h1 id="h1">{f.ad}</h1>
          <p className="gr-slogan">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></p>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} acik />
        </div>
      </div>
    </section>
    <section className="gr-stats" aria-label="Kısa bilgi"><div className="lx-wrap gr-stats-in">{veriler.map(([a, b]) => <div key={b}><strong>{a}</strong><span>{b}</span></div>)}</div></section>
    <section className="lx-section gr-services"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="01">Servis</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
        <Link href={yol(f, '/hizmetler')} className="lx-link">Tüm hizmetler <LuArrowUpRight aria-hidden="true" /></Link></div>
      <div className="gr-tiles">{f.hizmetListe.map((x, i) => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className="gr-tile tm-rv">
        <img src={img(x.gorsel, 700)} alt="" loading="lazy" /><span className="gr-no">{String(i + 1).padStart(2, '0')}</span>
        <span className="gr-ic"><Ikon ad={x.ikon} /></span><h3>{x.ad}</h3><p>{x.aciklama}</p><span className="lx-more">Detay <LuArrowRight aria-hidden="true" /></span>
      </Link>)}</div>
    </div></section>
    <section className="lx-section lx-dark gr-flow"><div className="lx-wrap">
      <Label index="02" light>Nasıl çalışıyoruz?</Label><h2>Dört adımda <em>yolunuza dönün.</em></h2>
      <ol className="gr-steps">{adimlar.map(([a, b], i) => <li key={a} className="tm-rv"><b>{String(i + 1).padStart(2, '0')}</b><h3>{a}</h3><p>{b}</p></li>)}</ol>
    </div></section>
    <section className="lx-section"><div className="lx-wrap lx-about-grid">
      <div className="tm-rv">
        <Label index="03">Neden biz?</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <ul className="gr-checks">{f.g.maddeler.map(m => <li key={m}><LuCheck aria-hidden="true" /> {m}</li>)}</ul>
      </div>
      <div className="gr-about-img tm-rv"><img src={img(f.g.about, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} /><Puan f={f} sinif="gr-badge" /></div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap"><div className="lx-head"><Label index="04">Atölye</Label><h2>Servisimizden <em>kareler.</em></h2></div><Galeri f={f} /></div></section>
    <Ziyaret f={f} index="05" />
    <Sss f={f} index="06" />
    <Final f={f} index="07" />
  </main>;
}

/* ───────────────────────── ATELIER — kuaför, güzellik, klinik ───────────────────────── */
export function AtelierAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  const halka = `${f.ad} · ${f.semt} · Randevu ile · `;
  return <main id="main">
    <section className={`tm-hero at-hero at-${h}`} aria-labelledby="h1">
      {h === 'full' && <><img src={img(f.g.hero, 2000)} alt="" className="at-bg" /><div className="at-veil" /></>}
      <div className="lx-wrap at-grid">
        <div className="at-text tm-in">
          <Label>{etiketOf(f)} · {f.semt}</Label>
          <h1 id="h1">{s.baslik[0]} {s.baslik[1]}<br /><em>{s.baslik[2]}</em></h1>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} />
          <div className="nr-meta"><AdKapsul f={f} /><Puan f={f} /></div>
        </div>
        {h === 'split' && <div className="at-arch tm-in d2">
          <img src={img(f.g.hero, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} className="at-a1" />
          <img src={img(f.g.galeri[0], 500)} alt="" className="at-a2" />
          <svg className="at-ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs><text><textPath href="#ring">{halka.repeat(2)}</textPath></text></svg>
        </div>}
      </div>
      {h === 'stack' && <div className="lx-wrap at-arches tm-in d2">{[f.g.galeri[0], f.g.hero, f.g.galeri[1]].map((id, i) => <figure key={id} className={`a${i}`}><img src={img(id, 800)} alt="" /></figure>)}</div>}
    </section>
    <section className="at-quote"><div className="lx-wrap"><p className="tm-rv">“{f.s.alt}”</p><span>— {f.ad}, {f.semt}</span></div></section>
    <section className="lx-section"><div className="lx-wrap">
      <div className="lx-head at-center"><Label index="01">Hizmetlerimiz</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
      <div className="at-list">{f.hizmetListe.map((x, i) => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className={`at-item tm-rv${i % 2 ? ' rev' : ''}`}>
        <figure><img src={img(x.gorsel, 700)} alt={x.ad} loading="lazy" /></figure>
        <div><small>{String(i + 1).padStart(2, '0')} — {etiketOf(f)}</small><h3>{x.ad}</h3><p>{x.aciklama}</p><span className="lx-more">Detaylı bilgi <LuArrowRight aria-hidden="true" /></span></div>
      </Link>)}</div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap lx-about-grid">
      <div className="tm-rv">
        <Label index="02">Hakkımızda</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <Neden f={f} />
        <Link href={yol(f, '/hakkimizda')} className="lx-link">Bizi tanıyın <LuArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="at-about tm-rv"><img src={img(f.g.about, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>
    </div></section>
    <section className="lx-section"><div className="lx-wrap"><div className="lx-head at-center"><Label index="03">Galeri</Label><h2>Salonumuzdan <em>kareler.</em></h2></div>
      <div className="at-collage">{f.g.galeri.slice(0, 5).map((id, i) => <figure key={id} className={`c${i} tm-rv`}><img src={img(id, 900)} alt={`${f.ad} – ${etiketOf(f)}`} loading="lazy" /></figure>)}</div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="04">Blog</Label><h2>Bakım <em>notları.</em></h2></div><Link href={yol(f, '/blog')} className="lx-link">Tüm yazılar <LuArrowUpRight aria-hidden="true" /></Link></div>
      <BlogKartlari f={f} limit={3} />
    </div></section>
    <Ziyaret f={f} index="05" />
    <Sss f={f} index="06" />
    <Final f={f} index="07" />
  </main>;
}

/* ───────────────────────── BISTRO — kafe, restoran, genel ───────────────────────── */
export function BistroAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  const fotolar = [f.g.hero, f.g.galeri[0], f.g.galeri[1]];
  return <main id="main">
    <section className={`tm-hero bs-hero bs-${h}`} aria-labelledby="h1">
      {h === 'full' && <><img src={img(f.g.hero, 2000)} alt="" className="bs-bg" /><div className="bs-veil" /></>}
      <div className="lx-wrap bs-grid">
        <div className="bs-text tm-in">
          <p className="bs-hand">{f.semt}’ın köşesinde</p>
          <h1 id="h1">{f.ad}</h1>
          <p className="bs-slogan">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></p>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} acik={h === 'full'} />
        </div>
        {h !== 'full' && <div className={`bs-polas tm-in d2 ${h === 'stack' ? 'fan' : ''}`}>{fotolar.map((id, i) => <figure key={id} className={`p${i}`}><img src={img(id, 700)} alt={i === 0 ? `${f.ad} – ${etiketOf(f)}` : ''} /><figcaption>{[f.ad, f.semt, etiketOf(f)][i]}</figcaption></figure>)}</div>}
      </div>
      <div className="lx-wrap"><div className="bs-card tm-in d3">
        <div><LuClock aria-hidden="true" /><span>Saatler</span><strong>{f.saatListe[0] || 'Her gün açığız'}</strong>{f.saatListe[1] && <small>{f.saatListe[1]}</small>}</div>
        <a href={f.harita} target="_blank" rel="noopener noreferrer"><LuMapPin aria-hidden="true" /><span>Adres</span><strong>{f.semt}</strong><small>{f.adres}</small></a>
        {f.telefon && <a href={f.telLink}><LuPhone aria-hidden="true" /><span>Telefon</span><strong>{f.telefon}</strong><small>Rezervasyon &amp; bilgi</small></a>}
        {f.puan ? <a href={f.harita} target="_blank" rel="noopener noreferrer"><LuStar aria-hidden="true" /><span>Google</span><strong>{f.puan.toFixed(1)} ★</strong><small>{f.yorumSayisi ? `${f.yorumSayisi} değerlendirme` : 'Google değerlendirmeleri'}</small></a> : null}
      </div></div>
    </section>
    <section className="lx-section bs-board"><div className="lx-wrap bs-board-grid">
      <div className="tm-rv"><Label index="01" light>Neler var?</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2>
        <p className="bs-board-note">Güncel menü ve fiyatlar için bize yazın ya da uğrayın.</p>
        {f.waLink && <a className="lx-btn lx-btn-wa" href={f.waLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Menüyü sor</a>}</div>
      <ul className="bs-menu">{f.hizmetListe.map(x => <li key={x.slug} className="tm-rv"><Link href={yol(f, `/hizmetler/${x.slug}`)}><span className="bs-ic"><Ikon ad={x.ikon} /></span><b>{x.ad}</b><i aria-hidden="true" /><LuArrowUpRight aria-hidden="true" /></Link><p>{x.aciklama}</p></li>)}</ul>
    </div></section>
    <section className="lx-section"><div className="lx-wrap lx-about-grid">
      <div className="bs-about tm-rv"><img src={img(f.g.about, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} /><span className="bs-stamp" aria-hidden="true">{f.semt}</span></div>
      <div className="tm-rv">
        <Label index="02">Hikâyemiz</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <Neden f={f} />
        <Link href={yol(f, '/hakkimizda')} className="lx-link">Bizi tanıyın <LuArrowUpRight aria-hidden="true" /></Link>
      </div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap"><div className="lx-head"><Label index="03">Galeri</Label><h2>Masamızdan <em>kareler.</em></h2></div>
      <div className="bs-masonry">{f.g.galeri.map((id, i) => <figure key={id} className="tm-rv"><img src={img(id, 800)} alt={`${f.ad} – ${etiketOf(f)}`} loading="lazy" className={`r${i % 3}`} /></figure>)}</div>
    </div></section>
    <section className="lx-section"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="04">Blog</Label><h2>Masadan <em>notlar.</em></h2></div><Link href={yol(f, '/blog')} className="lx-link">Tüm yazılar <LuArrowUpRight aria-hidden="true" /></Link></div>
      <BlogKartlari f={f} limit={3} />
    </div></section>
    <Ziyaret f={f} index="05" />
    <Sss f={f} index="06" />
    <Final f={f} index="07" />
  </main>;
}

/* ───────────────────────── KLİNİK — diş, sağlık, veteriner ───────────────────────── */
export function KlinikAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  const adimlar = [['Randevu alın', 'Arayın ya da WhatsApp’tan yazın; size uygun saati birlikte belirleyelim.'], ['Muayene & plan', 'İhtiyacınızı dinliyor, yapılacakları anlaşılır şekilde anlatıyoruz.'], ['Uygulama & takip', 'Planlanan işlemi yapıyor, sonrasında kontrolleri takip ediyoruz.']];
  return <main id="main">
    <section className={`tm-hero kl-hero kl-${h}`} aria-labelledby="h1">
      {h === 'full' && <><img src={img(f.g.hero, 2000)} alt="" className="kl-bg" /><div className="kl-veil" /></>}
      <div className="lx-wrap kl-grid">
        <div className="kl-text tm-in">
          <p className="kl-pill"><Ikon ad={s.ikon} /> {etiketOf(f)} · {f.semt}</p>
          <h1 id="h1">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></h1>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} />
          <Puan f={f} sinif="kl-puan" />
        </div>
        {h !== 'full' && <div className="kl-media tm-in d2">
          <img src={img(f.g.hero, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} />
          {f.puan ? <div className="kl-float a"><span className="tm-yildiz">★★★★★</span><b>{f.puan.toFixed(1)}</b><small>Google{f.yorumSayisi ? ` · ${f.yorumSayisi}` : ''}</small></div> : null}
          <div className="kl-float b"><LuClock aria-hidden="true" /><div><small>Çalışma saatleri</small><b>{f.saatListe[0] || 'Randevu ile'}</b></div></div>
        </div>}
      </div>
    </section>
    <section className="kl-band"><div className="lx-wrap kl-band-in">{f.g.maddeler.map((m, i) => <div key={m}><span>{String(i + 1).padStart(2, '0')}</span><p>{m}</p></div>)}</div></section>
    <section className="lx-section"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="01">Hizmetlerimiz</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
        <Link href={yol(f, '/hizmetler')} className="lx-link">Tüm hizmetler <LuArrowUpRight aria-hidden="true" /></Link></div>
      <div className="kl-cards">{f.hizmetListe.map(x => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className="kl-card tm-rv">
        <span className="kl-ic"><Ikon ad={x.ikon} /></span><h3>{x.ad}</h3><p>{x.aciklama}</p><span className="lx-more">Detaylı bilgi <LuArrowRight aria-hidden="true" /></span>
      </Link>)}</div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap lx-about-grid">
      <div className="kl-about tm-rv"><img src={img(f.g.about, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>
      <div className="tm-rv">
        <Label index="02">Süreç</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <ol className="kl-steps">{adimlar.map(([a, b], i) => <li key={a}><b>{i + 1}</b><div><h3>{a}</h3><p>{b}</p></div></li>)}</ol>
      </div>
    </div></section>
    <section className="lx-section"><div className="lx-wrap"><div className="lx-head"><Label index="03">Ortamımız</Label><h2>Ferah ve <em>hijyenik.</em></h2></div><Galeri f={f} /></div></section>
    <section className="lx-section lx-services"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="04">Blog</Label><h2>Sağlık <em>rehberi.</em></h2></div><Link href={yol(f, '/blog')} className="lx-link">Tüm yazılar <LuArrowUpRight aria-hidden="true" /></Link></div>
      <BlogKartlari f={f} limit={3} />
    </div></section>
    <Ziyaret f={f} index="05" />
    <Sss f={f} index="06" />
    <Final f={f} index="07" />
  </main>;
}

/* ───────────────────────── VİTRİN — emlak, oto galeri ───────────────────────── */
export function VitrinAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  return <main id="main">
    <section className={`tm-hero vt-hero vt-${h}`} aria-labelledby="h1">
      <div className="vt-photo"><img src={img(f.g.hero, 2200)} alt="" /></div>
      <div className="lx-wrap vt-in">
        <div className="vt-panel tm-in">
          <Label>{etiketOf(f)} · {f.semt}, {f.sehir}</Label>
          <h1 id="h1">{f.ad}</h1>
          <p className="vt-slogan">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></p>
          <p className="lx-hero-lead">{s.alt}</p>
          <Eylemler f={f} acik={h === 'full'} />
        </div>
        <div className="vt-facts tm-in d2">
          {f.puan ? <div><b>{f.puan.toFixed(1)}★</b><span>Google{f.yorumSayisi ? ` · ${f.yorumSayisi} değerlendirme` : ''}</span></div> : null}
          <div><b>{f.semt}</b><span>{f.adres}</span></div>
          <div><b>{f.saatListe[0] || 'Randevu ile'}</b><span>Çalışma saatleri</span></div>
        </div>
      </div>
    </section>
    <section className="lx-section vt-port"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="01">Hizmetler</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
        <Link href={yol(f, '/hizmetler')} className="lx-link">Tümünü gör <LuArrowUpRight aria-hidden="true" /></Link></div>
      <div className="vt-grid">{f.hizmetListe.map((x, i) => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className={`vt-card tm-rv v${i}`}>
        <img src={img(x.gorsel, 1000)} alt={x.ad} loading="lazy" />
        <div><small>{String(i + 1).padStart(2, '0')} · {etiketOf(f)}</small><h3>{x.ad}</h3><p>{x.aciklama}</p></div>
        <span className="vt-go" aria-hidden="true"><LuArrowUpRight /></span>
      </Link>)}</div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap lx-about-grid">
      <div className="tm-rv">
        <Label index="02">Neden biz?</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <ul className="vt-list">{f.g.maddeler.map((m, i) => <li key={m}><span>{String(i + 1).padStart(2, '0')}</span>{m}</li>)}</ul>
      </div>
      <div className="vt-about tm-rv"><img src={img(f.g.about, 1100)} alt={`${f.ad} – ${etiketOf(f)}`} /><img src={img(f.g.galeri[0], 600)} alt="" className="vt-small" /></div>
    </div></section>
    <section className="lx-section"><div className="lx-wrap"><div className="lx-head"><Label index="03">Galeri</Label><h2>Yakından <em>bakın.</em></h2></div></div>
      <div className="nr-scroll vt-scroll">{f.g.galeri.map(id => <figure key={id}><img src={img(id, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} loading="lazy" /></figure>)}</div>
    </section>
    <Ziyaret f={f} index="04" />
    <Sss f={f} index="05" />
    <Final f={f} index="06" />
  </main>;
}

/* ───────────────────────── ARENA — spor salonu, stüdyo ───────────────────────── */
export function ArenaAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  return <main id="main">
    <section className={`tm-hero ar-hero ar-${h}`} aria-labelledby="h1">
      <img src={img(f.g.hero, 2000)} alt="" className="ar-bg" />
      <div className="ar-veil" />
      <div className="lx-wrap ar-in tm-in">
        <p className="ar-tag">{etiketOf(f)} · {f.semt}</p>
        <h1 id="h1"><span>{s.baslik[0]}</span> <span>{s.baslik[1]}</span> <em>{s.baslik[2]}</em></h1>
        <p className="lx-hero-lead">{f.ad} — {s.alt}</p>
        <Eylemler f={f} acik />
      </div>
      <div className="ar-big" aria-hidden="true">{f.ad}</div>
    </section>
    <Kayan f={f} ayrac="/" />
    <section className="lx-section ar-prog"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="01">Programlar</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
        <Link href={yol(f, '/hizmetler')} className="lx-link">Tümü <LuArrowUpRight aria-hidden="true" /></Link></div>
      <div className="ar-cards">{f.hizmetListe.map((x, i) => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className="ar-card tm-rv">
        <img src={img(x.gorsel, 700)} alt="" loading="lazy" /><span className="ar-no">{String(i + 1).padStart(2, '0')}</span>
        <div><span className="ar-ic"><Ikon ad={x.ikon} /></span><h3>{x.ad}</h3><p>{x.aciklama}</p></div>
      </Link>)}</div>
    </div></section>
    <section className="lx-section ar-split"><div className="lx-wrap lx-about-grid">
      <div className="tm-rv">
        <Label index="02">Neden biz?</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <p className="lx-body">{hakkindaMetni(f)}</p>
        <Neden f={f} />
      </div>
      <div className="ar-hours tm-rv">
        <h3>Antrenman saatleri</h3>
        <ul>{(f.saatListe.length ? f.saatListe : ['Güncel saatler için bize ulaşın']).map(x => <li key={x}><LuClock aria-hidden="true" /> {x}</li>)}</ul>
        {f.puan ? <Puan f={f} /> : null}
        <Eylemler f={f} acik />
      </div>
    </div></section>
    <section className="lx-section"><div className="lx-wrap"><div className="lx-head"><Label index="03">Salon</Label><h2>İçeriden <em>kareler.</em></h2></div><Galeri f={f} /></div></section>
    <Ziyaret f={f} index="04" />
    <Sss f={f} index="05" />
    <Final f={f} index="06" />
  </main>;
}

/* ───────────────────────── KURUM — hukuk, eğitim, genel ───────────────────────── */
export function KurumAna({ f }: { f: Firma }) {
  const s = f.s, h = f.tema.v.hero;
  return <main id="main">
    <section className={`tm-hero ku-hero ku-${h}`} aria-labelledby="h1">
      {h === 'full' && <><img src={img(f.g.hero, 2000)} alt="" className="ku-bg" /><div className="ku-veil" /></>}
      <div className="lx-wrap">
        <div className="ku-top tm-in"><span>{etiketOf(f)}</span><span>{f.semt}, {f.sehir}</span>{f.kurulus ? <span>Kuruluş {f.kurulus}</span> : <span>{f.saatListe[0] || 'Randevu ile'}</span>}</div>
        <div className="ku-grid">
          <div className="tm-in">
            <h1 id="h1">{f.ad}</h1>
            <p className="ku-slogan">{s.baslik[0]} {s.baslik[1]} <em>{s.baslik[2]}</em></p>
          </div>
          <div className="ku-side tm-in d2">
            <p className="lx-hero-lead">{s.alt}</p>
            <Eylemler f={f} acik={h === 'full'} />
            {f.puan ? <Puan f={f} /> : null}
          </div>
        </div>
        {h !== 'full' && <div className={`ku-img tm-in d3 ${h}`}><img src={img(f.g.hero, 2000)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>}
      </div>
    </section>
    <section className="lx-section"><div className="lx-wrap">
      <div className="lx-head"><Label index="01">Çalışma alanları</Label><h2>{s.hizmetBaslik[0]} <em>{s.hizmetBaslik[1]}</em></h2></div>
      <div className="ku-areas">{f.hizmetListe.map((x, i) => <Link key={x.slug} href={yol(f, `/hizmetler/${x.slug}`)} className="tm-rv">
        <span>§ {String(i + 1).padStart(2, '0')}</span><h3>{x.ad}</h3><p>{x.aciklama}</p><b>Ayrıntılar <LuArrowRight aria-hidden="true" /></b>
      </Link>)}</div>
    </div></section>
    <section className="ku-quote"><div className="lx-wrap ku-quote-in tm-rv"><span aria-hidden="true">“</span><p>{hakkindaMetni(f)}</p><small>{f.ad} · {f.semt}</small></div></section>
    <section className="lx-section"><div className="lx-wrap lx-about-grid">
      <div className="ku-about tm-rv"><img src={img(f.g.about, 1000)} alt={`${f.ad} – ${etiketOf(f)}`} /></div>
      <div className="tm-rv">
        <Label index="02">İlkelerimiz</Label>
        <h2>{s.hakkindaBaslik[0]}<br /><em>{s.hakkindaBaslik[1]}</em></h2>
        <ul className="vt-list">{f.g.maddeler.map((m, i) => <li key={m}><span>{String(i + 1).padStart(2, '0')}</span>{m}</li>)}</ul>
        <Link href={yol(f, '/hakkimizda')} className="lx-link">Hakkımızda <LuArrowUpRight aria-hidden="true" /></Link>
      </div>
    </div></section>
    <section className="lx-section lx-services"><div className="lx-wrap">
      <div className="lx-head-row"><div className="lx-head"><Label index="03">Yayınlar</Label><h2>Bilgi <em>notları.</em></h2></div><Link href={yol(f, '/blog')} className="lx-link">Tüm yazılar <LuArrowUpRight aria-hidden="true" /></Link></div>
      <BlogKartlari f={f} limit={3} />
    </div></section>
    <Ziyaret f={f} index="04" />
    <Sss f={f} index="05" />
    <Final f={f} index="06" />
  </main>;
}
