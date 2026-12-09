/* Sektör fotoğrafları — Unsplash (ücretsiz lisans, ticari kullanım serbest). Kimlik: images.unsplash.com/<id> */

export interface GorselSeti { hero: string; about: string; galeri: string[]; maddeler: string[] }

const SET: Record<string, GorselSeti> = {
  berber: {
    hero: 'photo-1503951914875-452162b0f3f1', about: 'photo-1599351431202-1e0f0137899a',
    galeri: ['photo-1585747860715-2ba37e788b70', 'photo-1621605815971-fbc98d665033', 'photo-1605497788044-5a32c7078486', 'photo-1517832606299-7ae9b720a186', 'photo-1593702275687-f8b402bf1fb5', 'photo-1621645582931-d1d3e6564943', 'photo-1657105052497-f996284ffff8', 'photo-1647140655214-e4a2d914971f'],
    maddeler: ['Yüz hattına ve saç yapısına göre kısa bir ön görüşme', 'Her müşteride steril edilmiş ekipman ve tek kullanımlık jilet', 'Kaliteli şekillendirici ve bakım ürünleri', 'Evde şekil vermek için kısa öneriler'],
  },
  kuafor: {
    hero: 'photo-1580618672591-eb180b1a973f', about: 'photo-1634449571010-02389ed0f9b0',
    galeri: ['photo-1633681926022-84c23e8cb2d6', 'photo-1595475884562-073c30d45670', 'photo-1522337360788-8b13dee7a37e', 'photo-1560869713-7d0a29430803', 'photo-1600948836101-f9ffda59d250', 'photo-1521590832167-7bcbfaa6381f', 'photo-1554519934-e32b1629d9ee'],
    maddeler: ['Saç yapınıza ve yüz şeklinize göre birebir danışmanlık', 'Saç dostu, kaliteli boya ve bakım ürünleri', 'İşlem öncesi ve sonrası saç sağlığı kontrolü', 'Evde bakım için ürün ve uygulama önerileri'],
  },
  guzellik: {
    hero: 'photo-1559185590-fcf099ac62c5', about: 'photo-1782159981436-4ed747cb3739',
    galeri: ['photo-1731514771613-991a02407132', 'photo-1595871151608-bc7abd1caca3', 'photo-1559185590-765cdc663325', 'photo-1787651344170-c2f81514934d', 'photo-1787651343620-8d5303006ecb', 'photo-1758225490983-0fae7961e425'],
    maddeler: ['Cilt ve ihtiyaç analiziyle kişiye özel plan', 'Steril, tek kullanımlık malzeme', 'Konforlu ve sakin uygulama odaları', 'Uygulama sonrası bakım önerileri'],
  },
  restoran: {
    hero: 'photo-1517248135467-4c7edcad34c4', about: 'photo-1772436867541-47b878d1a6e7',
    galeri: ['photo-1555939594-58d7cb561ad1', 'photo-1603360946369-dc9bb6258143', 'photo-1785734290864-eca98549d0b6', 'photo-1777315387875-be3f526cb0b3', 'photo-1776763255189-3c8237aec808', 'photo-1620167790054-de54f34308bb', 'photo-1632158929962-a929c9e87570'],
    maddeler: ['Her sabah tedarik edilen taze malzeme', 'Hijyen kurallarına tam uyan mutfak', 'Grup ve organizasyonlara özel menü seçenekleri', 'Paket servis ve gel-al imkânı'],
  },
  kafe: {
    hero: 'photo-1521017432531-fbd92d768814', about: 'photo-1541167760496-1628856ab772',
    galeri: ['photo-1545418314-7ce0b9b53901', 'photo-1593443320739-77f74939d0da', 'photo-1565650839149-2c48a094196c', 'photo-1497636577773-f1231844b336', 'photo-1770739538932-433941c1267e', 'photo-1579265898841-79c7890d69cf', 'photo-1512568400610-62da28bc8a13'],
    maddeler: ['Taze çekilmiş, özenle demlenmiş kahve', 'Gün içinde hazırlanan tatlı ve atıştırmalıklar', 'Sakin çalışma köşesi ve internet', 'Sıcak, samimi bir ortam'],
  },
  'oto-servis': {
    hero: 'photo-1771340012319-0b4fca008b54', about: 'photo-1619642751034-765dfdf7c58e',
    galeri: ['photo-1723099971299-3789db53604c', 'photo-1637640125496-31852f042a60', 'photo-1631720040176-0d789a643a78', 'photo-1711386689622-1cda23e10217', 'photo-1728474751252-9c085659f6ab', 'photo-1676018366904-c083ed678e60'],
    maddeler: ['Aracınızın detaylı ön kontrolü', 'Onayınız olmadan hiçbir işlem yapılmaz', 'Kaliteli, uygun parça seçenekleri', 'İş bitiminde yapılanların açık bilgisi'],
  },
  galeri: {
    hero: 'photo-1777175013302-eaf4b3ef785a', about: 'photo-1692406069831-0bb7ea297645',
    galeri: ['photo-1574023240744-64c47c8c0676', 'photo-1585390062628-be8608aa7d83', 'photo-1564631211140-d918ad9b66d4', 'photo-1783739486848-e19870bf782b', 'photo-1621808752171-531c30903889', 'photo-1770319942638-a5989632f2ad'],
    maddeler: ['Ekspertiz raporlu, şeffaf satış', 'Takas ve kredi seçenekleri', 'Noter ve evrak süreçlerinde destek', 'Satış sonrası iletişim'],
  },
  dis: {
    hero: 'photo-1629909613654-28e377c37b09', about: 'photo-1777331903190-341a3dd0441b',
    galeri: ['photo-1606811856475-5e6fcdc6e509', 'photo-1598256989800-fe5f95da9787', 'photo-1657470179447-0f5aa16daa91', 'photo-1643660527098-559f89e45a92', 'photo-1662837625421-5fd8ed6131a0', 'photo-1697033803887-b1a061290569'],
    maddeler: ['Detaylı muayene ve anlaşılır tedavi planı', 'Sterilizasyon kurallarına tam uyum', 'Modern cihaz ve malzemeler', 'Tedavi sonrası kontrol ve takip'],
  },
  klinik: {
    hero: 'photo-1758691462878-6edc3d3da1be', about: 'photo-1758691463582-11aea602cd4a',
    galeri: ['photo-1638202993928-7267aad84c31', 'photo-1758691462651-611d730c5272', 'photo-1758691462814-485c3672e447', 'photo-1758691461935-202e2ef6b69f', 'photo-1758691462863-9e1b8a863140'],
    maddeler: ['Deneyimli hekimlerle muayene', 'Hijyenik ve modern ortam', 'Kolay randevu ve kısa bekleme', 'Düzenli takip ve bilgilendirme'],
  },
  genel: {
    hero: 'photo-1556741533-6e6a62bd8b49', about: 'photo-1753351052363-53ce102830eb',
    galeri: ['photo-1472851294608-062f824d29cc', 'photo-1768180316485-2c7306ab38ff', 'photo-1605542202587-5849be5054a4', 'photo-1767973821330-f24f3dbc0ef0', 'photo-1528698827591-e19ccd7bc23d'],
    maddeler: ['İhtiyacınıza özel ön görüşme', 'Şeffaf fiyat ve net bilgi', 'Zamanında ve özenli hizmet', 'Hizmet sonrası destek'],
  },
};
SET.veteriner = SET.klinik; SET.emlak = SET.genel; SET.hukuk = SET.genel; SET.spor = SET.genel; SET.egitim = SET.genel;

export const gorselSeti = (sektor: string) => SET[sektor] || SET.genel;
export const img = (id: string, w = 1200) => id.startsWith('http') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
