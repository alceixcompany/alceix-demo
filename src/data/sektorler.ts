/* Sektör ön ayarları — her demo site, firmanın sektörüne göre bu ayarlardan birini alır.
   Renk paleti Light Barbershop temasının değişkenleriyle aynı yapıda (bg / surface / warm / ink / accent). */

export type IkonAdi =
  | 'scissors' | 'sparkle' | 'drop' | 'utensils' | 'coffee' | 'flame' | 'leaf' | 'car' | 'wrench' | 'gauge'
  | 'tooth' | 'stetho' | 'heart' | 'shield' | 'home' | 'key' | 'scale' | 'doc' | 'paw' | 'dumbbell' | 'book'
  | 'flower' | 'star' | 'users' | 'calendar' | 'award' | 'swap' | 'smile' | 'syringe';

export type Font = 'grotesk' | 'cormorant' | 'playfair' | 'oswald' | 'fraunces' | 'dmserif';

export interface Palet { bg: string; surface: string; warm: string; ink: string; muted: string; line: string; accent: string; accentLight: string }

export interface Sektor {
  etiket: string;
  ikon: IkonAdi;
  font: Font;
  palet: Palet;
  baslik: [string, string, string]; // h1: iki satır + italik vurgu
  alt: string;
  hakkindaBaslik: [string, string];
  hizmetBaslik: [string, string];
  hizmetler: { ad: string; ikon: IkonAdi; aciklama: string }[];
  neden: string[];
  final: [string, string];
}

const warm: Palet = { bg: '#e5ded3', surface: '#ede7dc', warm: '#d9cebd', ink: '#121210', muted: '#5f5a50', line: '#cfc5b4', accent: '#8a7d45', accentLight: '#c9b77a' };
const rose: Palet = { bg: '#f1e7e3', surface: '#f7efec', warm: '#e6d3cc', ink: '#1d1416', muted: '#6b5a5c', line: '#dccac4', accent: '#a5536a', accentLight: '#e2a6b6' };
const blush: Palet = { bg: '#efe6df', surface: '#f6efe9', warm: '#e2d2c5', ink: '#1a1512', muted: '#6a5d54', line: '#d9c9bb', accent: '#9a6a4f', accentLight: '#d9ad8f' };
const ember: Palet = { bg: '#ece2d6', surface: '#f3ebe1', warm: '#dfcdb8', ink: '#17110c', muted: '#665848', line: '#d6c4ad', accent: '#b4532a', accentLight: '#e89a72' };
const mocha: Palet = { bg: '#ebe2d6', surface: '#f3ece2', warm: '#ddcdb9', ink: '#1a130e', muted: '#66584b', line: '#d5c5b0', accent: '#7a4e32', accentLight: '#c8956f' };
const steel: Palet = { bg: '#dfe2e3', surface: '#e9ebec', warm: '#cdd2d4', ink: '#0f1214', muted: '#545b60', line: '#c3c9cc', accent: '#b0841a', accentLight: '#e6c25f' };
const mint: Palet = { bg: '#e2ebea', surface: '#edf3f2', warm: '#cfdedc', ink: '#0e1918', muted: '#506462', line: '#c2d4d1', accent: '#1f7f86', accentLight: '#7fc4c8' };
const sky: Palet = { bg: '#e2e8ee', surface: '#edf1f5', warm: '#cfd9e3', ink: '#0e1520', muted: '#526072', line: '#c3cfdb', accent: '#2b64a8', accentLight: '#8fb4e0' };
const sage: Palet = { bg: '#e3e8de', surface: '#eef2ea', warm: '#d2dbca', ink: '#121910', muted: '#56634f', line: '#c6d1bd', accent: '#4f7a3a', accentLight: '#a3c48d' };
const navy: Palet = { bg: '#e4e3df', surface: '#eeede9', warm: '#d6d3cc', ink: '#10131a', muted: '#585b63', line: '#cbc8c0', accent: '#8a6d3b', accentLight: '#cfb07a' };
const coral: Palet = { bg: '#e6e2dd', surface: '#efece8', warm: '#d8d1c9', ink: '#121110', muted: '#5c5751', line: '#cdc6bd', accent: '#c24a24', accentLight: '#f0936f' };
const indigo: Palet = { bg: '#e5e5ee', surface: '#efeff5', warm: '#d5d5e4', ink: '#12121e', muted: '#5a5a70', line: '#c9c9dc', accent: '#4a4fc4', accentLight: '#a3a6ee' };

export const SEKTORLER: Record<string, Sektor> = {
  berber: {
    etiket: 'Berber & Erkek Bakım', ikon: 'scissors', font: 'grotesk', palet: warm,
    baslik: ['Usta eller.', 'Temiz kesim.', 'Size yakışan tarz.'],
    alt: 'Saç kesiminden sakal tasarımına, her detayıyla özenle yapılan bir bakım deneyimi.',
    hakkindaBaslik: ['Klasik ustalık,', 'modern tarz.'], hizmetBaslik: ['Hizmetler,', 'özenle.'],
    hizmetler: [
      { ad: 'Saç Kesimi', ikon: 'scissors', aciklama: 'Yüz hattınıza ve tarzınıza uygun, makas ve makineyle hassas kesim.' },
      { ad: 'Sakal Tasarımı', ikon: 'sparkle', aciklama: 'Sakal şekillendirme, usturayla kontur ve sıcak havlu bakımı.' },
      { ad: 'Cilt Bakımı', ikon: 'drop', aciklama: 'Siyah nokta temizliği, maske ve nemlendirme.' },
      { ad: 'Yıkama & Fön', ikon: 'flame', aciklama: 'Masajlı yıkama ve gün boyu kalıcı şekil.' },
      { ad: 'Damat Tıraşı', ikon: 'award', aciklama: 'Özel gününüz için baştan sona eksiksiz hazırlık.' },
      { ad: 'Çocuk Tıraşı', ikon: 'smile', aciklama: 'Küçük beyler için sabırlı ve keyifli bir tıraş.' },
    ],
    neden: ['Deneyimli usta eller', 'Hijyenik, tek kullanımlık ekipman', 'Beklemesiz randevu', 'Kaliteli bakım ürünleri'],
    final: ['Koltuğunuz', 'sizi bekliyor.'],
  },
  kuafor: {
    etiket: 'Kuaför & Saç Tasarım', ikon: 'sparkle', font: 'cormorant', palet: blush,
    baslik: ['Saçınız,', 'imzanız.', 'Size en çok yakışanı birlikte bulalım.'],
    alt: 'Kesim, renk ve bakımda uzman ellerle, size özel bir dokunuş.',
    hakkindaBaslik: ['Her saç,', 'kendine özgü.'], hizmetBaslik: ['Kesimden renge,', 'her şey burada.'],
    hizmetler: [
      { ad: 'Kesim & Fön', ikon: 'scissors', aciklama: 'Yüz şeklinize uygun kesim ve uzun süre kalıcı fön.' },
      { ad: 'Saç Boyama', ikon: 'drop', aciklama: 'Dip boya, tüm boya ve renk düzeltme.' },
      { ad: 'Ombre & Balyaj', ikon: 'sparkle', aciklama: 'Doğal geçişli, ışıltılı renk teknikleri.' },
      { ad: 'Keratin & Bakım', ikon: 'leaf', aciklama: 'Yıpranmış saçlara derin onarım ve parlaklık.' },
      { ad: 'Gelin Saçı', ikon: 'award', aciklama: 'Özel gününüz için provalı gelin başı.' },
      { ad: 'Topuz & Örgü', ikon: 'flower', aciklama: 'Davet ve organizasyonlar için şık modeller.' },
    ],
    neden: ['Uzman saç tasarımcıları', 'Saç dostu, kaliteli ürünler', 'Hijyenik ve ferah salon', 'Randevunuza tam zamanında'],
    final: ['Yeni görünümünüz', 'bir telefon uzağınızda.'],
  },
  guzellik: {
    etiket: 'Güzellik Merkezi', ikon: 'flower', font: 'cormorant', palet: rose,
    baslik: ['Kendinize', 'ayırdığınız', 'en güzel zaman.'],
    alt: 'Cilt bakımından epilasyona, uzman ellerde kendinizi yenileyin.',
    hakkindaBaslik: ['Güzelliğe', 'özenle dokunuyoruz.'], hizmetBaslik: ['Bakımlarımız,', 'size özel.'],
    hizmetler: [
      { ad: 'Cilt Bakımı', ikon: 'drop', aciklama: 'Cilt tipinize özel derin temizlik ve nem bakımı.' },
      { ad: 'Lazer Epilasyon', ikon: 'sparkle', aciklama: 'Son teknoloji cihazlarla konforlu seanslar.' },
      { ad: 'Kalıcı Makyaj', ikon: 'heart', aciklama: 'Kaş, eyeliner ve dudakta doğal görünüm.' },
      { ad: 'Manikür & Pedikür', ikon: 'flower', aciklama: 'Bakımlı eller ve ayaklar için titiz uygulama.' },
      { ad: 'Kirpik & Kaş', ikon: 'star', aciklama: 'Lifting, laminasyon ve kaş tasarımı.' },
      { ad: 'Vücut Bakımı', ikon: 'leaf', aciklama: 'Rahatlatan ve destekleyici bakım uygulamaları.' },
    ],
    neden: ['Uzman ve sertifikalı ekip', 'Steril, tek kullanımlık malzeme', 'Kişiye özel bakım planı', 'Huzurlu ve hijyenik ortam'],
    final: ['Size iyi gelecek', 'bir mola verin.'],
  },
  restoran: {
    etiket: 'Restoran', ikon: 'utensils', font: 'playfair', palet: ember,
    baslik: ['Taze malzeme.', 'Ev sıcaklığı.', 'Her lokmada lezzet.'],
    alt: 'Her gün özenle hazırlanan yemeklerimizle sofranıza lezzet katıyoruz.',
    hakkindaBaslik: ['Mutfağımızda', 'özen var.'], hizmetBaslik: ['Menümüzden,', 'seçkiler.'],
    hizmetler: [
      { ad: 'Ana Yemekler', ikon: 'flame', aciklama: 'Ustalıkla pişen, doyurucu ana yemekler.' },
      { ad: 'Izgara Çeşitleri', ikon: 'flame', aciklama: 'Közde pişen et ve tavuk çeşitleri.' },
      { ad: 'Mezeler & Salatalar', ikon: 'leaf', aciklama: 'Günlük hazırlanan taze mezeler.' },
      { ad: 'Tatlılar', ikon: 'heart', aciklama: 'Yemeğin üstüne geleneksel tatlılar.' },
      { ad: 'Paket Servis', ikon: 'home', aciklama: 'Sıcak sıcak kapınıza teslim.' },
      { ad: 'Grup & Organizasyon', ikon: 'users', aciklama: 'Doğum günü, iş yemeği ve kalabalık sofralar.' },
    ],
    neden: ['Günlük taze malzeme', 'Hijyenik mutfak', 'Samimi ve hızlı servis', 'Uygun fiyat'],
    final: ['Sofranız', 'hazır.'],
  },
  kafe: {
    etiket: 'Kafe', ikon: 'coffee', font: 'fraunces', palet: mocha,
    baslik: ['Güzel bir kahve.', 'Güzel bir mola.', 'Her gün yeniden.'],
    alt: 'Özenle demlenen kahveler, taze tatlılar ve sıcak bir atmosfer.',
    hakkindaBaslik: ['Mahallenin', 'sıcak köşesi.'], hizmetBaslik: ['Fincanınızda,', 'özen.'],
    hizmetler: [
      { ad: 'Kahve Çeşitleri', ikon: 'coffee', aciklama: 'Espresso bazlı ve demleme kahveler.' },
      { ad: 'Çay & Sıcak İçecekler', ikon: 'drop', aciklama: 'Demli çaydan sıcak çikolataya.' },
      { ad: 'Tatlılar & Pastalar', ikon: 'heart', aciklama: 'Her gün taze hazırlanan lezzetler.' },
      { ad: 'Kahvaltı', ikon: 'flame', aciklama: 'Güne güzel başlamak için kahvaltı tabakları.' },
      { ad: 'Soğuk İçecekler', ikon: 'leaf', aciklama: 'Limonata, frappe ve smoothie çeşitleri.' },
      { ad: 'Çalışma Alanı', ikon: 'book', aciklama: 'Sessiz köşe, priz ve hızlı internet.' },
    ],
    neden: ['Taze çekilmiş kahve', 'Ev yapımı tatlılar', 'Sıcak ve samimi ortam', 'Uygun fiyat'],
    final: ['Kahveniz', 'demleniyor.'],
  },
  'oto-servis': {
    etiket: 'Oto Servis', ikon: 'wrench', font: 'oswald', palet: steel,
    baslik: ['Aracınız', 'emin ellerde.', 'Hızlı, şeffaf, garantili.'],
    alt: 'Periyodik bakımdan arıza tespitine, aracınızın ihtiyacı olan her şey tek adreste.',
    hakkindaBaslik: ['Ustalık,', 'şeffaflıkla.'], hizmetBaslik: ['Bakımdan onarıma,', 'tek adres.'],
    hizmetler: [
      { ad: 'Periyodik Bakım', ikon: 'wrench', aciklama: 'Yağ, filtre ve genel kontroller.' },
      { ad: 'Arıza Tespit', ikon: 'gauge', aciklama: 'Bilgisayarlı diyagnostik ile hızlı tespit.' },
      { ad: 'Fren & Süspansiyon', ikon: 'shield', aciklama: 'Güvenliğiniz için fren ve yürür aksam.' },
      { ad: 'Motor & Şanzıman', ikon: 'car', aciklama: 'Motor ve şanzıman onarımı.' },
      { ad: 'Klima Bakımı', ikon: 'drop', aciklama: 'Gaz dolumu ve klima temizliği.' },
      { ad: 'Lastik & Rot Balans', ikon: 'gauge', aciklama: 'Lastik değişimi, rot ve balans ayarı.' },
    ],
    neden: ['Deneyimli ustalar', 'Onayınız olmadan işlem yok', 'Garantili işçilik', 'Hızlı teslim'],
    final: ['Aracınızı', 'bize bırakın.'],
  },
  galeri: {
    etiket: 'Oto Galeri', ikon: 'car', font: 'oswald', palet: steel,
    baslik: ['Doğru araç.', 'Doğru fiyat.', 'Güvenli alışveriş.'],
    alt: 'Ekspertizli ikinci el araçlar, takas ve kredi seçenekleriyle güvenli alışveriş.',
    hakkindaBaslik: ['Güvenle', 'alın, satın.'], hizmetBaslik: ['Aracınız için,', 'her şey.'],
    hizmetler: [
      { ad: 'Satılık Araçlar', ikon: 'car', aciklama: 'Seçili, bakımlı ikinci el araçlar.' },
      { ad: 'Araç Alımı', ikon: 'key', aciklama: 'Aracınızı değerinde, hızlı alıyoruz.' },
      { ad: 'Takas', ikon: 'swap', aciklama: 'Aracınızı takasa verin, yenisine geçin.' },
      { ad: 'Kredi İmkânı', ikon: 'doc', aciklama: 'Uygun taşıt kredisi seçenekleri.' },
      { ad: 'Ekspertiz', ikon: 'shield', aciklama: 'Ekspertiz raporlu, şeffaf satış.' },
      { ad: 'Noter İşlemleri', ikon: 'doc', aciklama: 'Tüm evrak süreçlerinde destek.' },
    ],
    neden: ['Ekspertizli araçlar', 'Şeffaf ve güvenilir alışveriş', 'Takas ve kredi kolaylığı', 'Satış sonrası destek'],
    final: ['Hayalinizdeki araç', 'burada.'],
  },
  dis: {
    etiket: 'Diş Kliniği', ikon: 'tooth', font: 'dmserif', palet: mint,
    baslik: ['Sağlıklı', 'gülüşler', 'için yanınızdayız.'],
    alt: 'Modern teknoloji ve güler yüzlü ekibimizle ağız ve diş sağlığınız güvende.',
    hakkindaBaslik: ['Gülüşünüze', 'özen gösteriyoruz.'], hizmetBaslik: ['Tedavilerimiz,', 'size özel.'],
    hizmetler: [
      { ad: 'Diş Muayenesi', ikon: 'tooth', aciklama: 'Detaylı muayene ve tedavi planı.' },
      { ad: 'İmplant', ikon: 'shield', aciklama: 'Eksik dişler için kalıcı çözüm.' },
      { ad: 'Diş Beyazlatma', ikon: 'sparkle', aciklama: 'Daha beyaz ve parlak dişler.' },
      { ad: 'Ortodonti', ikon: 'award', aciklama: 'Tel ve şeffaf plak tedavileri.' },
      { ad: 'Kanal Tedavisi', ikon: 'drop', aciklama: 'Dişinizi korumaya yönelik tedavi.' },
      { ad: 'Çocuk Diş Hekimliği', ikon: 'smile', aciklama: 'Çocuklara özel, korkusuz muayene.' },
    ],
    neden: ['Uzman hekim kadrosu', 'Steril ve modern klinik', 'Şeffaf tedavi planı', 'Beklemesiz randevu'],
    final: ['Gülüşünüz için', 'ilk adım.'],
  },
  klinik: {
    etiket: 'Sağlık Merkezi', ikon: 'stetho', font: 'dmserif', palet: sky,
    baslik: ['Sağlığınız', 'için', 'yakınınızdayız.'],
    alt: 'Alanında deneyimli hekimlerimizle güvenilir muayene ve tedavi.',
    hakkindaBaslik: ['Güvenle', 'emanet edin.'], hizmetBaslik: ['Hizmetlerimiz,', 'tek çatı altında.'],
    hizmetler: [
      { ad: 'Genel Muayene', ikon: 'stetho', aciklama: 'Kapsamlı muayene ve yönlendirme.' },
      { ad: 'Check-up', ikon: 'heart', aciklama: 'Kişiye özel sağlık taraması.' },
      { ad: 'Tahlil & Laboratuvar', ikon: 'drop', aciklama: 'Hızlı ve güvenilir sonuçlar.' },
      { ad: 'Kontrol Randevuları', ikon: 'calendar', aciklama: 'Düzenli takip ve kontrol.' },
      { ad: 'Aşı Uygulamaları', ikon: 'syringe', aciklama: 'Yetişkin ve çocuk aşıları.' },
      { ad: 'Danışmanlık', ikon: 'users', aciklama: 'Sağlıklı yaşam rehberliği.' },
    ],
    neden: ['Deneyimli hekimler', 'Hijyenik ve modern ortam', 'Kolay randevu', 'Güler yüzlü ekip'],
    final: ['Randevunuz', 'bir telefon uzağınızda.'],
  },
  veteriner: {
    etiket: 'Veteriner Kliniği', ikon: 'paw', font: 'fraunces', palet: sage,
    baslik: ['Can dostlarınız', 'emin ellerde.', 'Şefkatle, özenle.'],
    alt: 'Muayeneden aşıya, dostlarınızın sağlığı için şefkatli bakım.',
    hakkindaBaslik: ['Patili dostlar', 'için buradayız.'], hizmetBaslik: ['Dostunuz için,', 'her şey.'],
    hizmetler: [
      { ad: 'Muayene', ikon: 'stetho', aciklama: 'Genel sağlık kontrolü.' },
      { ad: 'Aşılama', ikon: 'syringe', aciklama: 'Aşı takvimi ve takibi.' },
      { ad: 'Kısırlaştırma', ikon: 'heart', aciklama: 'Güvenli operasyon ve bakım.' },
      { ad: 'Tıraş & Bakım', ikon: 'scissors', aciklama: 'Pet kuaför hizmetleri.' },
      { ad: 'Tahlil', ikon: 'drop', aciklama: 'Kan ve laboratuvar testleri.' },
      { ad: 'Mama & Aksesuar', ikon: 'paw', aciklama: 'Kaliteli mama ve ürünler.' },
    ],
    neden: ['Şefkatli ve deneyimli ekip', 'Hijyenik klinik', 'Ulaşılabilir hekim', 'Uygun fiyat'],
    final: ['Dostunuzun sağlığı', 'bizim önceliğimiz.'],
  },
  emlak: {
    etiket: 'Emlak Ofisi', ikon: 'home', font: 'playfair', palet: navy,
    baslik: ['Doğru ev.', 'Doğru yatırım.', 'Bölgeyi bilen ekip.'],
    alt: 'Satılık ve kiralık portföyümüzle bölgenin güvenilir emlak danışmanı.',
    hakkindaBaslik: ['Bölgeyi', 'en iyi biz biliriz.'], hizmetBaslik: ['Gayrimenkulde,', 'yanınızdayız.'],
    hizmetler: [
      { ad: 'Satılık Konut', ikon: 'home', aciklama: 'Bölgenin seçkin satılık daireleri.' },
      { ad: 'Kiralık Konut', ikon: 'key', aciklama: 'İhtiyacınıza uygun kiralık seçenekler.' },
      { ad: 'İşyeri & Dükkan', ikon: 'doc', aciklama: 'Ticari gayrimenkul danışmanlığı.' },
      { ad: 'Değerleme', ikon: 'gauge', aciklama: 'Mülkünüzün gerçek değerini öğrenin.' },
      { ad: 'Yatırım Danışmanlığı', ikon: 'award', aciklama: 'Doğru yatırım için rehberlik.' },
      { ad: 'Tapu Süreçleri', ikon: 'shield', aciklama: 'Tüm süreçte yanınızdayız.' },
    ],
    neden: ['Bölgeyi iyi bilen ekip', 'Şeffaf ve güvenilir hizmet', 'Geniş portföy', 'Satış sonrası destek'],
    final: ['Yeni adresiniz', 'bir telefon uzağınızda.'],
  },
  hukuk: {
    etiket: 'Hukuk Bürosu', ikon: 'scale', font: 'cormorant', palet: navy,
    baslik: ['Haklarınız', 'için', 'yanınızdayız.'],
    alt: 'Deneyimli kadromuzla dava ve danışmanlık süreçlerinde güvenilir destek.',
    hakkindaBaslik: ['Güven,', 'deneyim, gizlilik.'], hizmetBaslik: ['Çalışma', 'alanlarımız.'],
    hizmetler: [
      { ad: 'Aile Hukuku', ikon: 'users', aciklama: 'Boşanma, velayet ve nafaka.' },
      { ad: 'İş Hukuku', ikon: 'doc', aciklama: 'İşçi ve işveren uyuşmazlıkları.' },
      { ad: 'Ceza Hukuku', ikon: 'shield', aciklama: 'Soruşturma ve kovuşturma süreçleri.' },
      { ad: 'Gayrimenkul Hukuku', ikon: 'home', aciklama: 'Tapu, kira ve inşaat uyuşmazlıkları.' },
      { ad: 'Ticaret Hukuku', ikon: 'scale', aciklama: 'Şirketler ve sözleşmeler.' },
      { ad: 'İcra & İflas', ikon: 'doc', aciklama: 'Alacak takibi ve icra işlemleri.' },
    ],
    neden: ['Deneyimli avukat kadrosu', 'Şeffaf süreç takibi', 'Gizlilik ve güven', 'Hızlı iletişim'],
    final: ['Danışmak için', 'bize ulaşın.'],
  },
  spor: {
    etiket: 'Spor Salonu', ikon: 'dumbbell', font: 'oswald', palet: coral,
    baslik: ['Hedefine', 'birlikte', 'ulaşalım.'],
    alt: 'Modern ekipman ve uzman eğitmenlerle sana uygun antrenman programı.',
    hakkindaBaslik: ['Güçlü bir', 'başlangıç.'], hizmetBaslik: ['Antrenmanın,', 'sana göre.'],
    hizmetler: [
      { ad: 'Fitness', ikon: 'dumbbell', aciklama: 'Geniş ekipman parkuru.' },
      { ad: 'Kişisel Antrenör', ikon: 'users', aciklama: 'Birebir hedef odaklı program.' },
      { ad: 'Grup Dersleri', ikon: 'calendar', aciklama: 'Pilates, HIIT ve daha fazlası.' },
      { ad: 'Kardiyo Alanı', ikon: 'heart', aciklama: 'Koşu bandı, bisiklet ve eliptik.' },
      { ad: 'Beslenme Desteği', ikon: 'leaf', aciklama: 'Hedefe uygun beslenme önerileri.' },
      { ad: 'Ölçüm & Takip', ikon: 'gauge', aciklama: 'Düzenli vücut analizi.' },
    ],
    neden: ['Uzman eğitmenler', 'Hijyenik ve ferah salon', 'Esnek üyelik', 'Geniş çalışma saatleri'],
    final: ['İlk antrenmanın', 'bizden.'],
  },
  egitim: {
    etiket: 'Eğitim Kurumu', ikon: 'book', font: 'fraunces', palet: indigo,
    baslik: ['Başarıya', 'giden yolda', 'yanındayız.'],
    alt: 'Deneyimli öğretmenler ve kişiye özel programlarla güçlü bir eğitim.',
    hakkindaBaslik: ['Her öğrenci', 'değerli.'], hizmetBaslik: ['Programlarımız,', 'hedefe göre.'],
    hizmetler: [
      { ad: 'Birebir Ders', ikon: 'users', aciklama: 'Öğrenciye özel tempo ve içerik.' },
      { ad: 'Grup Dersleri', ikon: 'calendar', aciklama: 'Küçük gruplarla etkili öğrenme.' },
      { ad: 'Sınav Hazırlık', ikon: 'award', aciklama: 'LGS, YKS ve diğer sınavlar.' },
      { ad: 'Deneme Sınavları', ikon: 'doc', aciklama: 'Düzenli ölçme ve değerlendirme.' },
      { ad: 'Etüt', ikon: 'book', aciklama: 'Ödev ve konu tekrarı desteği.' },
      { ad: 'Rehberlik', ikon: 'heart', aciklama: 'Hedef belirleme ve motivasyon.' },
    ],
    neden: ['Deneyimli öğretmenler', 'Küçük sınıflar', 'Düzenli veli bilgilendirme', 'Ölçülebilir başarı'],
    final: ['Kaydınız için', 'bize ulaşın.'],
  },
  genel: {
    etiket: 'Hizmetlerimiz', ikon: 'star', font: 'grotesk', palet: warm,
    baslik: ['Güvenilir hizmet.', 'Memnun müşteri.', 'Her zaman yakınınızda.'],
    alt: 'Kaliteli hizmet anlayışımızla bölgemizde yanınızdayız.',
    hakkindaBaslik: ['Söz verdiğimizi', 'yaparız.'], hizmetBaslik: ['Neler', 'yapıyoruz?'],
    hizmetler: [
      { ad: 'Profesyonel Hizmet', ikon: 'award', aciklama: 'Alanında deneyimli ekip.' },
      { ad: 'Hızlı Çözüm', ikon: 'calendar', aciklama: 'İhtiyacınıza zamanında çözüm.' },
      { ad: 'Uygun Fiyat', ikon: 'star', aciklama: 'Şeffaf ve rekabetçi fiyatlar.' },
      { ad: 'Müşteri Memnuniyeti', ikon: 'heart', aciklama: 'Önceliğimiz sizin memnuniyetiniz.' },
      { ad: 'Güvenilir', ikon: 'shield', aciklama: 'Söz verdiğimizi yaparız.' },
      { ad: 'Yakınınızda', ikon: 'home', aciklama: 'Kolay ulaşılabilir konum.' },
    ],
    neden: ['Deneyimli ekip', 'Şeffaf fiyat', 'Hızlı iletişim', 'Müşteri memnuniyeti'],
    final: ['Bize', 'ulaşın.'],
  },
};

const TAKMA: Record<string, string> = {
  'kuaför': 'kuafor', 'bayan kuaförü': 'kuafor', 'kadın kuaförü': 'kuafor', 'erkek kuaförü': 'berber', 'berber': 'berber',
  'güzellik': 'guzellik', 'güzellik merkezi': 'guzellik', 'güzellik salonu': 'guzellik', 'tırnak': 'guzellik',
  'cafe': 'kafe', 'kahve': 'kafe', 'kafe': 'kafe', 'pastane': 'kafe', 'lokanta': 'restoran', 'restoran': 'restoran', 'kebap': 'restoran', 'pide': 'restoran',
  'oto': 'oto-servis', 'oto servis': 'oto-servis', 'servis': 'oto-servis', 'oto tamir': 'oto-servis', 'oto galeri': 'galeri', 'galeri': 'galeri',
  'diş': 'dis', 'diş kliniği': 'dis', 'diş hekimi': 'dis', 'doktor': 'klinik', 'poliklinik': 'klinik', 'klinik': 'klinik', 'fizyoterapi': 'klinik',
  'veteriner': 'veteriner', 'emlak': 'emlak', 'emlakçı': 'emlak', 'avukat': 'hukuk', 'hukuk': 'hukuk', 'hukuk bürosu': 'hukuk',
  'spor': 'spor', 'spor salonu': 'spor', 'fitness': 'spor', 'pilates': 'spor', 'dershane': 'egitim', 'kurs': 'egitim', 'etüt': 'egitim', 'eğitim': 'egitim',
};

export function sektorBul(s?: string): { anahtar: string; sektor: Sektor } {
  const k = String(s || '').trim().toLocaleLowerCase('tr-TR');
  const a = SEKTORLER[k] ? k : TAKMA[k] || 'genel';
  return { anahtar: a, sektor: SEKTORLER[a] };
}
