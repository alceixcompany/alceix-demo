import fs from 'node:fs';
import path from 'node:path';
import { sektorBul, type IkonAdi, type Sektor } from '@/data/sektorler';
import { gorselSeti, type GorselSeti } from '@/data/gorseller';
import { blogYazilari, type Yazi } from '@/data/blog';
import { temaBul, type Tema } from '@/lib/tema';

export interface FirmaHam {
  slug: string; ad: string; sektor: string; semt: string; sehir?: string; adres?: string;
  telefon?: string; whatsapp?: string; saatler?: string | string[]; puan?: number; yorumSayisi?: number;
  hizmetler?: (string | { ad: string; aciklama?: string })[]; hakkinda?: string; renk?: string;
  instagram?: string; mapsUrl?: string; kurulus?: string; etiket?: string; logo?: string; tema?: string; fotolar?: string[]; baslik?: [string, string, string]; alt?: string;
}

export interface Firma extends Omit<FirmaHam, 'tema'> {
  sehir: string; adres: string; saatListe: string[]; sektorAnahtar: string; s: Sektor;
  hizmetListe: { ad: string; slug: string; ikon: IkonAdi; aciklama: string; gorsel: string }[];
  g: GorselSeti; yazilar: Yazi[]; tema: Tema;
  telLink?: string; waLink?: string; harita: string; haritaEmbed: string;
}

export const slugla = (t: string) => t.toLocaleLowerCase('tr-TR').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

const KLASOR = path.join(process.cwd(), 'src', 'data', 'firmalar');

const rakam = (t?: string) => {
  let d = String(t || '').replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('0')) d = '90' + d.slice(1);
  else if (d.length === 10) d = '90' + d;
  return d;
};

export function tumSluglar(): string[] {
  if (!fs.existsSync(KLASOR)) return [];
  return fs.readdirSync(KLASOR).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, ''));
}

let sektorHaritasi: Record<string, string[]> | null = null;
function ayniSektor(sektor: string): string[] {
  if (!sektorHaritasi) {
    sektorHaritasi = {};
    for (const sl of tumSluglar()) {
      try { const j = JSON.parse(fs.readFileSync(path.join(KLASOR, sl + '.json'), 'utf8')) as FirmaHam; (sektorHaritasi[j.sektor] ||= []).push(sl); } catch { /* kontrol.mjs yakalar */ }
    }
  }
  return sektorHaritasi[sektor] || [];
}

export function firmaGetir(slug: string): Firma | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const p = path.join(KLASOR, slug + '.json');
  if (!fs.existsSync(p)) return null;
  const h = JSON.parse(fs.readFileSync(p, 'utf8')) as FirmaHam;
  const { anahtar, sektor } = sektorBul(h.sektor);
  const tema = temaBul(anahtar, h.slug, ayniSektor(h.sektor), h.tema);
  const temali: Sektor = { ...sektor, font: tema.v.font, palet: tema.v.palet };
  const s0: Sektor = h.renk ? { ...temali, palet: { ...temali.palet, accent: h.renk, accentLight: h.renk } } : temali;
  const s: Sektor = { ...s0, baslik: h.baslik?.length === 3 ? h.baslik : s0.baslik, alt: h.alt || s0.alt };
  const sehir = h.sehir || 'İstanbul';
  const adres = h.adres || `${h.semt}, ${sehir}`;
  const saatListe = Array.isArray(h.saatler) ? h.saatler : h.saatler ? [h.saatler] : [];
  const tablo = new Map(sektor.hizmetler.map(x => [x.ad.toLocaleLowerCase('tr-TR'), x]));
  const hizmetHam = h.hizmetler?.length
    ? h.hizmetler.slice(0, 6).map((x, i) => {
        const ad = typeof x === 'string' ? x : x.ad;
        const esl = tablo.get(ad.toLocaleLowerCase('tr-TR'));
        const yedek = sektor.hizmetler[i % sektor.hizmetler.length];
        return { ad, ikon: (esl || yedek).ikon, aciklama: (typeof x !== 'string' && x.aciklama) || esl?.aciklama || yedek.aciklama };
      })
    : sektor.hizmetler;
  const gs = gorselSeti(anahtar);
  // İşletmenin kendi Google Haritalar fotoğrafları varsa onlar kullanılır; azsa sektör setiyle tamamlanır.
  const fo = (h.fotolar || []).filter(Boolean);
  const g0: GorselSeti = fo.length ? {
    ...gs, hero: fo[0], about: fo[1] || fo[0],
    galeri: [...fo.slice(2), ...(fo.length - 2 < 6 ? [gs.hero, gs.about, ...gs.galeri].slice(0, 6 - Math.max(0, fo.length - 2)) : [])],
  } : gs;
  // Aynı sektördeki firmalar farklı kapak/hakkımızda fotoğrafı ve galeri sırası alır.
  const n = g0.galeri.length, k = tema.no * 2;
  const g: GorselSeti = (tema.no === 0 || fo.length) ? g0 : {
    ...g0,
    hero: g0.galeri[(k) % n], about: g0.galeri[(k + 1) % n],
    galeri: [g0.hero, g0.about, ...g0.galeri].filter((x, i, a) => a.indexOf(x) === i && x !== g0.galeri[k % n] && x !== g0.galeri[(k + 1) % n]),
  };
  const hizmetListe = hizmetHam.map((h, i) => ({ ...h, slug: slugla(h.ad), gorsel: g.galeri[i % g.galeri.length] }));
  const yer = (t: string) => t.replace(/\{ad\}/g, h.ad).replace(/\{semt\}/g, h.semt);
  const yazilar = blogYazilari(anahtar).map(y => ({ ...y, baslik: yer(y.baslik), ozet: yer(y.ozet), bolumler: y.bolumler.map(b => ({ h: yer(b.h), p: b.p.map(yer) })) }));
  const tel = rakam(h.telefon), wa = rakam(h.whatsapp || h.telefon);
  const q = encodeURIComponent(`${h.ad} ${adres}`);
  return {
    ...h, sehir, adres, saatListe, sektorAnahtar: anahtar, s, hizmetListe, g, yazilar, tema,
    telLink: tel ? `tel:+${tel}` : undefined,
    waLink: wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Merhaba ${h.ad}, web sitenizden ulaşıyorum. Bilgi almak istiyorum.`)}` : undefined,
    harita: h.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`,
    haritaEmbed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
  };
}
