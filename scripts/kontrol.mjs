// Firma JSON dosyalarını build'den önce kontrol eder. Bir dosya hatalıysa build durur (canlıdaki eski sürüm bozulmaz).
import fs from 'node:fs';
import path from 'node:path';
const K = path.join(process.cwd(), 'src/data/firmalar');
const SEKTOR = ['berber','kuafor','guzellik','restoran','kafe','oto-servis','galeri','dis','klinik','veteriner','emlak','hukuk','spor','egitim','genel'];
const IZINLI = new Set(['logo','slug','ad','sektor','semt','sehir','adres','telefon','whatsapp','saatler','puan','yorumSayisi','hizmetler','hakkinda','renk','instagram','mapsUrl','kurulus','etiket','olusturma','tema','fotolar','baslik','alt']);
let hata = 0; const dosyalar = fs.existsSync(K) ? fs.readdirSync(K).filter(f => f.endsWith('.json')) : [];
for (const d of dosyalar) {
  const yaz = m => { console.error(`✗ ${d}: ${m}`); hata++; };
  let j; try { j = JSON.parse(fs.readFileSync(path.join(K, d), 'utf8')); } catch (e) { yaz('JSON okunamadı: ' + e.message); continue; }
  const slug = d.replace(/\.json$/, '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) yaz('dosya adı yalnız küçük harf, rakam ve tire olmalı');
  if (j.slug !== slug) yaz(`slug (${j.slug}) dosya adıyla aynı olmalı`);
  for (const a of ['ad', 'sektor', 'semt']) if (!j[a] || typeof j[a] !== 'string') yaz(`${a} zorunlu`);
  if (j.sektor && !SEKTOR.includes(j.sektor)) yaz(`sektor şunlardan biri olmalı: ${SEKTOR.join(', ')}`);
  for (const a of Object.keys(j)) if (!IZINLI.has(a)) yaz(`bilinmeyen alan: ${a} (yorum/referans gibi uydurma içerik eklenmez)`);
  if (j.puan != null && !(typeof j.puan === 'number' && j.puan >= 1 && j.puan <= 5)) yaz('puan 1-5 arası sayı olmalı');
  if (j.renk && !/^#[0-9a-fA-F]{6}$/.test(j.renk)) yaz('renk #rrggbb olmalı');
  if (j.hizmetler && (!Array.isArray(j.hizmetler) || j.hizmetler.length > 6)) yaz('hizmetler en fazla 6 elemanlı liste olmalı');
  if (j.saatler && !(typeof j.saatler === 'string' || Array.isArray(j.saatler))) yaz('saatler metin ya da liste olmalı');
}
if (hata) { console.error(`\n${hata} hata. Build durduruldu.`); process.exit(1); }
console.log(`✓ ${dosyalar.length} firma dosyası geçerli`);
