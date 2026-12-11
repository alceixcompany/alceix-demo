/* Demo tema motoru — her sektörün kendine özgü bir sayfa yerleşimi (tema) var;
   aynı sektördeki firmalar slug'a göre farklı renk, yazı tipi, kahraman düzeni ve fotoğraf seçimi alır.
   Böylece aynı şablondan çıkan iki demo yan yana konunca birbirine benzemez. */
import type { Font, Palet } from '@/data/sektorler';

export type TemaAdi = 'noir' | 'garage' | 'atelier' | 'bistro';

export interface Varyant {
  ad: string;
  font: Font;
  palet: Palet;
  deep: string;     // koyu bölümlerin zemini (footer, adımlar, final)
  onDeep: string;   // koyu bölüm üzerindeki yazı
  hero: 'split' | 'full' | 'stack';
}

export interface Tema { ad: TemaAdi; v: Varyant; no: number }

const SEKTOR_TEMA: Record<string, TemaAdi> = {
  berber: 'noir', hukuk: 'noir', emlak: 'noir',
  'oto-servis': 'garage', galeri: 'garage', spor: 'garage',
  kuafor: 'atelier', guzellik: 'atelier', dis: 'atelier', klinik: 'atelier', veteriner: 'atelier',
  kafe: 'bistro', restoran: 'bistro', egitim: 'bistro', genel: 'bistro',
};

const p = (bg: string, surface: string, warm: string, ink: string, muted: string, line: string, accent: string, accentLight: string): Palet =>
  ({ bg, surface, warm, ink, muted, line, accent, accentLight });

const VARYANTLAR: Record<TemaAdi, Varyant[]> = {
  noir: [
    { ad: 'altin', font: 'dmserif', hero: 'split', deep: '#050505', onDeep: '#f4ede0',
      palet: p('#0d0c0a', '#161512', '#1f1d19', '#f4ede0', '#a39b8c', '#2c2924', '#c9a45c', '#e6c98d') },
    { ad: 'bakir', font: 'grotesk', hero: 'full', deep: '#0a0706', onDeep: '#f6ebe2',
      palet: p('#120d0b', '#1b1411', '#261c18', '#f6ebe2', '#ab9a8f', '#33261f', '#d07a4a', '#f0a77c') },
    { ad: 'zumrut', font: 'playfair', hero: 'stack', deep: '#040807', onDeep: '#eef3ee',
      palet: p('#0b100e', '#121a17', '#1a2420', '#eef3ee', '#97a69e', '#25322d', '#7fb79a', '#b6dcc6') },
    { ad: 'gumus', font: 'oswald', hero: 'split', deep: '#060708', onDeep: '#eef0f2',
      palet: p('#0e1012', '#15181b', '#1d2125', '#eef0f2', '#98a0a8', '#283037', '#b8c4cf', '#dfe7ee') },
  ],
  garage: [
    { ad: 'sari', font: 'oswald', hero: 'split', deep: '#0e0f11', onDeep: '#f5f5f2',
      palet: p('#f3f2ee', '#ffffff', '#e4e2dc', '#111214', '#55585e', '#d9d7d0', '#f2b705', '#ffd451') },
    { ad: 'kirmizi', font: 'oswald', hero: 'full', deep: '#121315', onDeep: '#f4f4f4',
      palet: p('#eff0f1', '#ffffff', '#dfe1e4', '#121315', '#555a61', '#d3d6da', '#d7261e', '#ff6a5e') },
    { ad: 'mavi', font: 'grotesk', hero: 'stack', deep: '#0a1220', onDeep: '#eef4ff',
      palet: p('#eef2f7', '#ffffff', '#dde5ef', '#0a1220', '#4f5d70', '#cfd9e6', '#1f6fe5', '#79a9ff') },
    { ad: 'turuncu', font: 'grotesk', hero: 'full', deep: '#141110', onDeep: '#f7f3ef',
      palet: p('#f4f1ec', '#ffffff', '#e6e0d7', '#141110', '#5a544d', '#dad3c8', '#f26a1b', '#ff9a5c') },
  ],
  atelier: [
    { ad: 'pudra', font: 'cormorant', hero: 'split', deep: '#2a1e1f', onDeep: '#faf1ee',
      palet: p('#f8f0ec', '#fdf8f6', '#efe0da', '#2a1e1f', '#7a6566', '#ead9d3', '#b4677a', '#e6a9b8') },
    { ad: 'adacayi', font: 'playfair', hero: 'stack', deep: '#1e2620', onDeep: '#f3f5ef',
      palet: p('#f1f2ea', '#f8f9f3', '#e2e6d8', '#1e2620', '#646e63', '#d8ddcd', '#6f8a63', '#b2c9a4') },
    { ad: 'lila', font: 'cormorant', hero: 'full', deep: '#231d2c', onDeep: '#f6f2fa',
      palet: p('#f4f0f7', '#fbf9fd', '#e7dff0', '#231d2c', '#6d6479', '#e0d7ea', '#8a6bb0', '#c8b1e6') },
    { ad: 'seftali', font: 'dmserif', hero: 'split', deep: '#2b1d16', onDeep: '#fdf3ea',
      palet: p('#fbf1e8', '#fff8f2', '#f2e0d0', '#2b1d16', '#7b675a', '#eedccb', '#d0784a', '#f2b08a') },
  ],
  bistro: [
    { ad: 'terracotta', font: 'fraunces', hero: 'split', deep: '#2b1a12', onDeep: '#fbf3e6',
      palet: p('#f6eddf', '#fbf6ee', '#ecdcc4', '#2b1a12', '#7a6450', '#e3d2b8', '#c0582f', '#f09a6e') },
    { ad: 'orman', font: 'dmserif', hero: 'stack', deep: '#14231b', onDeep: '#f4f1e6',
      palet: p('#f3efe3', '#faf7ee', '#e5dfcc', '#14231b', '#5d6a5f', '#dcd5bf', '#2f6b4a', '#8fc3a3') },
    { ad: 'gece', font: 'playfair', hero: 'full', deep: '#141a2b', onDeep: '#f6f1e4',
      palet: p('#f4efe3', '#faf7ef', '#e6decb', '#141a2b', '#5e6475', '#ddd5c0', '#c99a2e', '#f0cc72') },
    { ad: 'bordo', font: 'fraunces', hero: 'stack', deep: '#2a0f16', onDeep: '#fbf1ec',
      palet: p('#f6eee8', '#fbf7f3', '#eadbd0', '#2a0f16', '#765a5f', '#e2d0c4', '#9b2c3f', '#e07a8c') },
  ],
};

/* slug'dan kararlı sayı — aynı firma her derlemede aynı görünümü alır */
const hash = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export function temaBul(sektor: string, slug: string, ayni: string[], secim?: string): Tema {
  const ad = SEKTOR_TEMA[sektor] || 'bistro';
  const liste = VARYANTLAR[ad];
  // Aynı sektördeki firmalar alfabetik sıraya göre sırayla farklı varyant alır (çakışma olmaz);
  // firma JSON'unda "tema" ile elle de seçilebilir.
  let no = secim ? Math.max(0, liste.findIndex(x => x.ad === secim)) : -1;
  if (no < 0) { const i = [...ayni].sort().indexOf(slug); no = i >= 0 ? i % liste.length : hash(slug) % liste.length; }
  return { ad, v: liste[no], no };
}

export const temaAdlari = (ad: TemaAdi) => VARYANTLAR[ad].map(v => v.ad);
