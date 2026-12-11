# ALCEIX Demo Siteleri

Web sitesi olmayan firmalara gösterilen demo kurumsal siteler. Altyapı ALCEIX'in diğer projeleriyle aynı:
Next.js 16 + React 19 + react-icons; tasarım Light Barbershop temasından (lx) türetildi, renk ve yazı tipi sektöre göre değişir.

## Yeni firma eklemek
`src/data/firmalar/<slug>.json` dosyası ekle ve `main` dalına commit et. Vercel otomatik yayınlar:
`https://<vercel-alan-adı>/<slug>`

```json
{
  "slug": "kemal-usta-berber-uskudar",
  "ad": "Kemal Usta Berber",
  "sektor": "berber",
  "semt": "Üsküdar",
  "sehir": "İstanbul",
  "adres": "Mimar Sinan Mah. ... Üsküdar/İstanbul",
  "telefon": "0532 000 00 00",
  "whatsapp": "0532 000 00 00",
  "saatler": ["Pzt–Cmt 09:00–21:00", "Pazar 10:00–18:00"],
  "puan": 4.8,
  "yorumSayisi": 126,
  "hizmetler": ["Saç Kesimi", "Sakal Tasarımı"],
  "instagram": "@kemalustaberber",
  "mapsUrl": "https://maps.google.com/?cid=...",
  "olusturma": "2026-12-09"
}
```

- Zorunlu: `slug` (dosya adıyla aynı), `ad`, `sektor`, `semt`.
- `sektor`: berber, kuafor, guzellik, restoran, kafe, oto-servis, galeri, dis, klinik, veteriner, emlak, hukuk, spor, egitim, genel.
- `puan`/`yorumSayisi` yalnız Google'da gerçekten görüldüyse. Uydurma yorum, referans, ödül, müşteri sayısı eklenmez (kontrol betiği bilinmeyen alanları reddeder).
- İsteğe bağlı: `renk` (#rrggbb, sektör vurgu rengini ezer), `hakkinda`, `etiket` (genel sektörde kategori adı), `kurulus`, `tema` (varyant adı, aşağıda).

## Temalar (her demo farklı görünür)
Sektör ana sayfa yerleşimini belirler (`src/lib/tema.ts`, `src/components/Temalar.tsx`, `src/app/temalar.css`):
- **noir** — berber: koyu, dev tipografi, kayan hizmet bandı, menü listesi. Varyantlar: altin, bakir, zumrut, gumus
- **garage** — oto servis: endüstriyel, ikaz şeridi, Google puanı şeridi, 4 adım. Varyantlar: sari, kirmizi, mavi, turuncu
- **atelier** — kuaför, güzellik: kemerli fotoğraflar, dönen yazı, kolaj. Varyantlar: pudra, adacayi, lila, seftali
- **bistro** — kafe, restoran: polaroid fotoğraflar, saat kartı, menü panosu. Varyantlar: terracotta, orman, gece, bordo
- **klinik** — diş, sağlık merkezi, veteriner: ferah, yüzen bilgi kartları, güven bandı, 3 adımlı süreç. Varyantlar: nane, okyanus, lavanta, mercan
- **vitrin** — emlak, oto galeri: tam ekran lüks kapak, portföy ızgarası, yatay galeri. Varyantlar: gece, beyaz, lacivert, zeytin
- **arena** — spor salonu: neon vurgu, eğik yazı, program kartları, antrenman saatleri kutusu. Varyantlar: neon, elektrik, ates, mor
- **kurum** — hukuk, eğitim, genel: klasik, büyük başlık, § çalışma alanları, alıntı bandı. Varyantlar: fildisi, lacivert, orman, grafit

Aynı sektördeki firmalar alfabetik sıraya göre otomatik olarak farklı varyant (renk, yazı tipi, kapak düzeni, kapak fotoğrafı) alır.
Elle seçmek için JSON'a `"tema": "kirmizi"` gibi varyant adı yazılır.

## Kurallar
- Her sayfanın üstünde "ALCEIX tarafından hazırlanmış demo" bandı var; tüm site `noindex` (Google'a girmez).
- Kök adres demoları listelemez; her firma yalnız kendi linkini görür.
- Footer: "Hakları Alceix tarafından saklıdır" → alceix.com. Yorum bölümü yok.
- `npm run build` önce `scripts/kontrol.mjs` ile JSON'ları doğrular; hatalı dosya varsa build durur, canlıdaki sürüm bozulmaz.
- Firma satın alınca: gerçek site Light Barbershop / YP Metropol projesi (Firebase + admin panel) temel alınarak kendi reposunda kurulur.
