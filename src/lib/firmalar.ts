import fs from 'node:fs';
import path from 'node:path';
import { sektorBul, type IkonAdi, type Sektor } from '@/data/sektorler';

export interface FirmaHam {
  slug: string; ad: string; sektor: string; semt: string; sehir?: string; adres?: string;
  telefon?: string; whatsapp?: string; saatler?: string | string[]; puan?: number; yorumSayisi?: number;
  hizmetler?: (string | { ad: string; aciklama?: string })[]; hakkinda?: string; renk?: string;
  instagram?: string; mapsUrl?: string; kurulus?: string; etiket?: string;
}

export interface Firma extends FirmaHam {
  sehir: string; adres: string; saatListe: string[]; sektorAnahtar: string; s: Sektor;
  hizmetListe: { ad: string; ikon: IkonAdi; aciklama: string }[];
  telLink?: string; waLink?: string; harita: string; haritaEmbed: string;
}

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

export function firmaGetir(slug: string): Firma | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const p = path.join(KLASOR, slug + '.json');
  if (!fs.existsSync(p)) return null;
  const h = JSON.parse(fs.readFileSync(p, 'utf8')) as FirmaHam;
  const { anahtar, sektor } = sektorBul(h.sektor);
  const s: Sektor = h.renk ? { ...sektor, palet: { ...sektor.palet, accent: h.renk } } : sektor;
  const sehir = h.sehir || 'İstanbul';
  const adres = h.adres || `${h.semt}, ${sehir}`;
  const saatListe = Array.isArray(h.saatler) ? h.saatler : h.saatler ? [h.saatler] : [];
  const tablo = new Map(sektor.hizmetler.map(x => [x.ad.toLocaleLowerCase('tr-TR'), x]));
  const hizmetListe = h.hizmetler?.length
    ? h.hizmetler.slice(0, 6).map((x, i) => {
        const ad = typeof x === 'string' ? x : x.ad;
        const esl = tablo.get(ad.toLocaleLowerCase('tr-TR'));
        const yedek = sektor.hizmetler[i % sektor.hizmetler.length];
        return { ad, ikon: (esl || yedek).ikon, aciklama: (typeof x !== 'string' && x.aciklama) || esl?.aciklama || '' };
      })
    : sektor.hizmetler;
  const tel = rakam(h.telefon), wa = rakam(h.whatsapp || h.telefon);
  const q = encodeURIComponent(`${h.ad} ${adres}`);
  return {
    ...h, sehir, adres, saatListe, sektorAnahtar: anahtar, s, hizmetListe,
    telLink: tel ? `tel:+${tel}` : undefined,
    waLink: wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Merhaba ${h.ad}, web sitenizden ulaşıyorum. Bilgi almak istiyorum.`)}` : undefined,
    harita: h.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`,
    haritaEmbed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
  };
}
