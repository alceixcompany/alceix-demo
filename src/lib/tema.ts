/* Demo tema motoru — her sektörün kendine özgü bir sayfa yerleşimi (tema) var;
   aynı sektördeki firmalar slug'a göre farklı renk, yazı tipi, kahraman düzeni ve fotoğraf seçimi alır.
   Böylece aynı şablondan çıkan iki demo yan yana konunca birbirine benzemez. */
import type { Font, Palet } from '@/data/sektorler';

export type TemaAdi = 'noir' | 'garage' | 'atelier' | 'bistro' | 'klinik' | 'vitrin' | 'arena' | 'kurum';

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
  berber: 'noir',
  'oto-servis': 'garage',
  kuafor: 'atelier', guzellik: 'atelier',
  kafe: 'bistro', restoran: 'bistro',
  dis: 'klinik', klinik: 'klinik', veteriner: 'klinik',
  emlak: 'vitrin', galeri: 'vitrin',
  spor: 'arena',
  hukuk: 'kurum', egitim: 'kurum', genel: 'kurum',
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
  klinik: [
    { ad: 'nane', font: 'grotesk', hero: 'split', deep: '#0c2a2b', onDeep: '#effaf8',
      palet: p('#f4faf9', '#ffffff', '#e3f1ef', '#0c2a2b', '#557071', '#d6e8e5', '#14a093', '#7fd8cd') },
    { ad: 'okyanus', font: 'dmserif', hero: 'full', deep: '#0b1f3a', onDeep: '#eef5ff',
      palet: p('#f3f7fc', '#ffffff', '#e1ebf7', '#0b1f3a', '#52627a', '#d3e0f0', '#2f74d0', '#8db8f0') },
    { ad: 'lavanta', font: 'fraunces', hero: 'stack', deep: '#211a35', onDeep: '#f5f2ff',
      palet: p('#f7f5fc', '#ffffff', '#ebe6f7', '#211a35', '#655d7c', '#e0d9f0', '#6d5bd0', '#b4a9f2') },
    { ad: 'mercan', font: 'grotesk', hero: 'split', deep: '#2b1414', onDeep: '#fff3f0',
      palet: p('#fcf6f4', '#ffffff', '#f6e4de', '#2b1414', '#76605c', '#efd9d2', '#e2614b', '#f6a493') },
  ],
  vitrin: [
    { ad: 'gece', font: 'playfair', hero: 'full', deep: '#07080a', onDeep: '#f3efe6',
      palet: p('#0c0d10', '#14161a', '#1c1f25', '#f3efe6', '#a29d92', '#2a2d33', '#c8a96a', '#e8d3a2') },
    { ad: 'beyaz', font: 'cormorant', hero: 'split', deep: '#111111', onDeep: '#f7f5f1',
      palet: p('#f7f5f1', '#ffffff', '#ebe7df', '#111111', '#5f5b55', '#dedad1', '#8c6a3c', '#c9a774') },
    { ad: 'lacivert', font: 'dmserif', hero: 'stack', deep: '#0a1426', onDeep: '#f1f4fa',
      palet: p('#f2f4f8', '#ffffff', '#e2e7f0', '#0a1426', '#56617a', '#d5dce8', '#b08d4c', '#dcc08a') },
    { ad: 'zeytin', font: 'playfair', hero: 'full', deep: '#151810', onDeep: '#f4f3ec',
      palet: p('#f4f3ec', '#fbfaf5', '#e6e4d7', '#151810', '#5f6256', '#d9d7c7', '#6e7c3f', '#b8c48a') },
  ],
  arena: [
    { ad: 'neon', font: 'oswald', hero: 'full', deep: '#050605', onDeep: '#f2fff0',
      palet: p('#0b0c0b', '#131513', '#1b1e1b', '#f2fff0', '#97a296', '#262a26', '#b6ff3a', '#d9ff94') },
    { ad: 'elektrik', font: 'oswald', hero: 'split', deep: '#05070d', onDeep: '#eef4ff',
      palet: p('#0a0d14', '#11151f', '#18202d', '#eef4ff', '#8f9bb0', '#222b3a', '#29b6ff', '#8ad8ff') },
    { ad: 'ates', font: 'grotesk', hero: 'stack', deep: '#0c0605', onDeep: '#fff2ec',
      palet: p('#120c0b', '#1b1311', '#261a17', '#fff2ec', '#ad9790', '#33231f', '#ff4d1a', '#ff9a75') },
    { ad: 'mor', font: 'oswald', hero: 'full', deep: '#07040c', onDeep: '#f6f0ff',
      palet: p('#0e0a14', '#16111f', '#1f182b', '#f6f0ff', '#a196b2', '#2b2238', '#b45cff', '#d9a8ff') },
  ],
  kurum: [
    { ad: 'fildisi', font: 'cormorant', hero: 'split', deep: '#14161c', onDeep: '#f6f3ec',
      palet: p('#f6f3ec', '#fbf9f4', '#ebe6da', '#14161c', '#5e6068', '#ddd7c8', '#8a2c2c', '#cf8b7f') },
    { ad: 'lacivert', font: 'playfair', hero: 'full', deep: '#0c1830', onDeep: '#f2f4f8',
      palet: p('#f3f4f6', '#ffffff', '#e2e5eb', '#0c1830', '#55607a', '#d4d9e2', '#a3843f', '#d6bd84') },
    { ad: 'orman', font: 'fraunces', hero: 'stack', deep: '#13241c', onDeep: '#f1f4ef',
      palet: p('#f2f3ee', '#fafaf6', '#e2e5da', '#13241c', '#5a6a60', '#d5dacb', '#2f6b4f', '#8fc0a5') },
    { ad: 'grafit', font: 'grotesk', hero: 'split', deep: '#121314', onDeep: '#f4f4f2',
      palet: p('#f4f4f2', '#ffffff', '#e5e5e1', '#121314', '#5d5f62', '#d8d8d3', '#2457d6', '#86a7f2') },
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
