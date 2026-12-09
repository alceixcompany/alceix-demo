/* Sektöre özel blog yazıları. {ad} ve {semt} firma bilgisiyle değiştirilir.
   Genel, bilgilendirici içerik; firmaya ait uydurma iddia (yıl, müşteri sayısı, ödül) yoktur. */

export interface Yazi { slug: string; baslik: string; ozet: string; okuma: number; bolumler: { h: string; p: string[] }[] }

const B: Record<string, Yazi[]> = {
  berber: [
    { slug: 'yuz-sekline-gore-sac-kesimi', baslik: 'Yüz Şeklinize Göre Hangi Saç Kesimi Yakışır?', okuma: 4, ozet: 'Oval, yuvarlak, kare ya da uzun yüz: doğru kesimi seçmek için bilmeniz gereken temel ipuçları.',
      bolumler: [
        { h: 'Önce yüz şeklinizi tanıyın', p: ['Aynaya karşıdan bakıp alın, elmacık kemikleri ve çene hattının genişliğini karşılaştırın. Bu üç ölçü, yüzünüzün oval, yuvarlak, kare ya da uzun olduğunu büyük ölçüde gösterir.', 'Oval yüzler hemen her kesimi taşıyabilir. Yuvarlak yüzlerde üstte hacim, yanlarda daha kısa bir fade yüzü daha uzun gösterir.'] },
        { h: 'Kare ve uzun yüzler için öneriler', p: ['Kare yüzlerde keskin çene hattını yumuşatmak için üstte biraz doku bırakılan kesimler iyi sonuç verir. Uzun yüzlerde ise üstü çok yükseltmek yerine yanları biraz daha dolgun bırakmak dengeyi sağlar.'] },
        { h: 'Kararı ustanızla birlikte verin', p: ['Saçınızın yönü, kalınlığı ve günlük şekillendirme alışkanlığınız da en az yüz şekli kadar önemlidir. {ad} olarak her kesimden önce kısa bir sohbetle size en uygun modeli birlikte belirliyoruz.'] },
      ] },
    { slug: 'sakal-bakimi-rehberi', baslik: 'Evde Sakal Bakımı: Temel Rehber', okuma: 3, ozet: 'Sakalın düzgün görünmesi için günlük temizlik, yağ kullanımı ve düzeltme aralıkları.',
      bolumler: [
        { h: 'Temizlik her şeyin başı', p: ['Sakal da saç gibi yağ ve kir tutar. Haftada birkaç kez sakala özel bir şampuanla yıkamak kaşıntıyı ve kepeklenmeyi azaltır.'] },
        { h: 'Sakal yağı ve tarak', p: ['Yıkamadan sonra birkaç damla sakal yağı, kılları yumuşatır ve altındaki cildi nemlendirir. Geniş dişli bir tarakla kılları uzama yönünde taramak düzgün bir görünüm sağlar.'] },
        { h: 'Düzeltme için ne zaman gelmeli?', p: ['Sakal uzunluğuna göre iki ila dört haftada bir yapılan kontur düzeltmesi, şeklin bozulmadan korunmasını sağlar. {semt} bölgesindeyseniz {ad} olarak sakal tasarımı için sizi bekliyoruz.'] },
      ] },
    { slug: 'sac-kesimi-ne-siklikla', baslik: 'Saç Kesimi Ne Sıklıkla Yapılmalı?', okuma: 3, ozet: 'Kısa, orta ve uzun saçlarda kesim aralıklarını belirleyen etkenler.',
      bolumler: [
        { h: 'Kısa kesim ve fade', p: ['Fade ve kısa kesimlerde yanlar hızlı uzadığı için iki ila üç haftada bir yapılan kesim, şeklin keskin kalmasını sağlar.'] },
        { h: 'Orta ve uzun saçlar', p: ['Orta uzunluktaki saçlarda dört ila altı hafta, uzun saçlarda ise uçların sağlığı için altı ila sekiz hafta genellikle yeterlidir.'] },
        { h: 'Düzenli randevunun avantajı', p: ['Kesim aralığını sabitlemek, hem görünümünüzü korur hem de beklemeden hizmet almanızı kolaylaştırır. Randevunuzu telefonla ya da WhatsApp üzerinden kolayca alabilirsiniz.'] },
      ] },
  ],
  kuafor: [
    { slug: 'sac-boyasi-secerken', baslik: 'Saç Boyası Seçerken Nelere Dikkat Etmeli?', okuma: 4, ozet: 'Ten rengi, saç yapısı ve bakım alışkanlığına göre doğru rengi seçmenin yolları.',
      bolumler: [
        { h: 'Ten alt tonunuzu belirleyin', p: ['Bilek içindeki damarlar mavimsi görünüyorsa soğuk, yeşilimsi görünüyorsa sıcak alt tona sahip olabilirsiniz. Soğuk tonlara küllü ve kahve tonları, sıcak tonlara bal ve karamel tonları genellikle daha çok yakışır.'] },
        { h: 'Saçınızın geçmişi önemli', p: ['Daha önce boyanmış ya da açılmış saçlarda yeni renk farklı sonuç verebilir. Bu yüzden işlem öncesinde saçın durumunu birlikte değerlendirmek gerekir.'] },
        { h: 'Rengi korumak için', p: ['Boya sonrası renk koruyucu şampuan kullanmak ve sıcak araçlardan önce ısı koruyucu uygulamak rengin daha uzun süre canlı kalmasına yardımcı olur. {ad} olarak size en uygun tonu birlikte seçiyoruz.'] },
      ] },
    { slug: 'yipranmis-saclar-icin-bakim', baslik: 'Yıpranmış Saçlar İçin Evde ve Salonda Bakım', okuma: 3, ozet: 'Kırılma ve kuruluğa karşı uygulanabilecek basit ama etkili adımlar.',
      bolumler: [
        { h: 'Yıpranmanın nedenleri', p: ['Sık boyama, yüksek ısıda fön ve düzleştirici kullanımı, güneş ve klorlu su saçın dış katmanını zayıflatır.'] },
        { h: 'Evde yapabilecekleriniz', p: ['Haftada bir nem maskesi, uçlara az miktarda bakım yağı ve ısı koruyucu kullanımı fark yaratır. Saçı ıslakken sert taramaktan kaçının.'] },
        { h: 'Salonda destek', p: ['Keratin ve derin bakım uygulamaları saçın yüzeyini düzleştirerek daha parlak ve kolay taranır hale getirir. Uçlardaki kırıkları almak da sağlıklı uzamanın ilk adımıdır.'] },
      ] },
    { slug: 'gelin-saci-hazirligi', baslik: 'Gelin Saçı İçin Hazırlık Takvimi', okuma: 3, ozet: 'Düğün gününe kadar saçınızı hazırlamak için zamanlama önerileri.',
      bolumler: [
        { h: 'İki ay önce', p: ['Renk değişikliği düşünüyorsanız bu dönemde yapmak, olası düzeltmeler için zaman tanır. Düzenli bakım maskelerine de bu dönemde başlayın.'] },
        { h: 'Bir ay önce: prova', p: ['Gelin başı provası, modelin gelinlik, duvak ve takılarla uyumunu görmenizi sağlar. Fotoğraf çekip farklı açılardan değerlendirmek iyi bir fikirdir.'] },
        { h: 'Düğün haftası', p: ['Son kesimi ve bakımı düğünden birkaç gün önce yapmak en doğal görünümü verir. {semt} bölgesinde gelin saçı için {ad} ile iletişime geçebilirsiniz.'] },
      ] },
  ],
  guzellik: [
    { slug: 'cilt-tipini-tanimak', baslik: 'Cilt Tipinizi Tanıyın: Kuru, Yağlı, Karma', okuma: 4, ozet: 'Doğru bakım için önce cildinizin ihtiyacını anlamanız gerekir.',
      bolumler: [
        { h: 'Basit bir gözlem', p: ['Yüzünüzü yıkadıktan bir saat sonra hiçbir ürün sürmeden cildinize bakın. Gerginlik varsa kuru, parlaklık varsa yağlı, yalnızca alın-burun-çene bölgesinde parlama varsa karma cilde sahip olabilirsiniz.'] },
        { h: 'Cilt tipine göre bakım', p: ['Kuru ciltler zengin nemlendiricilerle, yağlı ciltler hafif ve yağsız ürünlerle, karma ciltler ise bölgesel bakımla daha iyi sonuç verir.'] },
        { h: 'Profesyonel destek', p: ['Düzenli profesyonel cilt bakımı, gözenek temizliği ve nem dengesi için evdeki rutini tamamlar. Hassasiyet ya da cilt rahatsızlığı varsa uygulama öncesi bir dermatoloğa danışmak gerekir.'] },
      ] },
    { slug: 'lazer-epilasyon-oncesi', baslik: 'Lazer Epilasyon Öncesi ve Sonrası Bilinmesi Gerekenler', okuma: 3, ozet: 'Seanslardan daha verimli sonuç almak için dikkat edilecek noktalar.',
      bolumler: [
        { h: 'Seans öncesi', p: ['Uygulamadan birkaç hafta önce ağda ve cımbız kullanmamak, uygulama bölgesini güneşe maruz bırakmamak önerilir. Tüyler seanstan önce tıraş edilir.'] },
        { h: 'Seans sonrası', p: ['Birkaç gün sıcak duş, sauna ve yoğun güneşten kaçınmak, bölgeyi nemli tutmak cildin daha hızlı rahatlamasını sağlar.'] },
        { h: 'Kaç seans gerekir?', p: ['Seans sayısı tüy yapısına, bölgeye ve kişiye göre değişir. İlk görüşmede size uygun planı birlikte belirleriz.'] },
      ] },
    { slug: 'kis-aylarinda-cilt-bakimi', baslik: 'Kış Aylarında Cilt Bakımı', okuma: 3, ozet: 'Soğuk hava ve kaloriferin kurutucu etkisine karşı pratik öneriler.',
      bolumler: [
        { h: 'Nemi kilitleyin', p: ['Soğuk hava ve kapalı ortamlardaki kuru hava cildin nemini hızla azaltır. Yıkama sonrası cilt hafif nemliyken nemlendirici uygulamak etkiyi artırır.'] },
        { h: 'Güneş koruyucuyu unutmayın', p: ['Kışın da güneş ışınları cildi etkiler. Gündüz rutininde hafif bir güneş koruyucu kullanmak leke oluşumunu azaltır.'] },
        { h: 'Profesyonel nem bakımı', p: ['Mevsim geçişlerinde yapılan nem ve onarım bakımları cildin daha canlı görünmesine yardımcı olur. {semt} bölgesinde {ad} olarak sizi bekliyoruz.'] },
      ] },
  ],
  restoran: [
    { slug: 'grup-yemegi-planlama', baslik: 'Kalabalık Grup Yemeği Nasıl Planlanır?', okuma: 3, ozet: 'Doğum günü, iş yemeği ya da aile buluşması için pratik bir kontrol listesi.',
      bolumler: [
        { h: 'Önceden rezervasyon', p: ['Kalabalık gruplar için masa düzeninin önceden hazırlanması, herkesin bir arada ve rahat oturmasını sağlar. Kişi sayısını birkaç gün önceden bildirmek idealdir.'] },
        { h: 'Menüyü sabitleyin', p: ['Ortak bir menü seçmek hem servisi hızlandırır hem de bütçeyi netleştirir. Vejetaryen ya da özel beslenme ihtiyacı olan misafirleri önceden belirtmeyi unutmayın.'] },
        { h: 'Bizimle planlayın', p: ['{ad} olarak grup ve organizasyonlarınız için menü ve masa düzenini birlikte planlıyoruz. Bilgi için bizi arayabilir ya da WhatsApp’tan yazabilirsiniz.'] },
      ] },
    { slug: 'izgarada-lezzetin-sirri', baslik: 'Izgarada Lezzetin Sırrı', okuma: 3, ozet: 'İyi bir ızgaranın arkasındaki üç temel: malzeme, marine ve ateş.',
      bolumler: [
        { h: 'Malzeme seçimi', p: ['İyi bir ızgaranın ilk şartı taze ve doğru kesilmiş ettir. Yağ oranı dengeli parçalar pişerken suyunu korur.'] },
        { h: 'Marine ve dinlendirme', p: ['Basit bir marine eti yumuşatır ve lezzet katar. Pişirdikten sonra birkaç dakika dinlendirmek suyun ete dağılmasını sağlar.'] },
        { h: 'Doğru ateş', p: ['Közün yüksek ama alevsiz olduğu an, dışı mühürlenmiş içi sulu bir pişirme için en doğru zamandır.'] },
      ] },
    { slug: 'paket-servis-ipuclari', baslik: 'Paket Serviste Yemek Nasıl Sıcak Kalır?', okuma: 2, ozet: 'Siparişinizin sofranıza en iyi haliyle ulaşması için yaptıklarımız.',
      bolumler: [
        { h: 'Doğru paketleme', p: ['Sıcak ve soğuk ürünleri ayrı paketlemek, soslu yemekleri sızdırmaz kaplara koymak lezzetin korunmasını sağlar.'] },
        { h: 'Kısa teslim süresi', p: ['{semt} ve yakın çevresine yapılan teslimatlarda yemeğin hazırlanıp hızlıca yola çıkması önceliğimizdir.'] },
        { h: 'Sipariş için', p: ['Paket servis ve gel-al siparişleriniz için telefonla ya da WhatsApp üzerinden bize ulaşabilirsiniz.'] },
      ] },
  ],
  kafe: [
    { slug: 'filtre-kahve-mi-espresso-mu', baslik: 'Filtre Kahve mi, Espresso mu?', okuma: 3, ozet: 'İki demleme yöntemi arasındaki farklar ve hangisinin size göre olduğu.',
      bolumler: [
        { h: 'Espresso', p: ['Yüksek basınçla kısa sürede demlenen espresso yoğun gövdeli ve aromatiktir. Latte, cappuccino ve flat white gibi içeceklerin temelidir.'] },
        { h: 'Filtre kahve', p: ['Suyun öğütülmüş kahveden yavaşça geçmesiyle hazırlanan filtre kahve daha hafif içimlidir ve çekirdeğin meyvemsi notalarını daha net hissettirir.'] },
        { h: 'Deneyerek bulun', p: ['Hangisini seveceğinizden emin değilseniz baristamıza sorun; damak zevkinize göre size bir öneride bulunalım.'] },
      ] },
    { slug: 'evde-kahve-demleme', baslik: 'Evde Daha İyi Kahve İçin 5 Öneri', okuma: 3, ozet: 'Çekirdek seçiminden su sıcaklığına, küçük ama etkili detaylar.',
      bolumler: [
        { h: 'Taze çekirdek, taze öğütüm', p: ['Kahve öğütüldükten sonra aromasını hızla kaybeder. Mümkünse demlemeden hemen önce öğütün.'] },
        { h: 'Su sıcaklığı ve oran', p: ['Kaynayıp biraz dinlenmiş su (yaklaşık 92-96°C) ve doğru kahve-su oranı lezzeti belirgin şekilde iyileştirir.'] },
        { h: 'Saklama', p: ['Çekirdekleri ışık almayan, hava geçirmez bir kapta saklayın. Buzdolabı nem nedeniyle iyi bir seçenek değildir.'] },
      ] },
    { slug: 'calismak-icin-kafe', baslik: 'Çalışmak İçin Kafede Verimli Bir Gün', okuma: 2, ozet: 'Kafede çalışırken odaklanmayı kolaylaştıran küçük alışkanlıklar.',
      bolumler: [
        { h: 'Doğru saati seçin', p: ['Sabah ve öğleden sonra erken saatler genellikle daha sakindir ve odaklanmak için idealdir.'] },
        { h: 'Masanızı hazırlayın', p: ['Priz yakınında bir masa, kulaklık ve yanınızda bir bardak su uzun çalışma seanslarını kolaylaştırır.'] },
        { h: '{ad} sizi bekliyor', p: ['{semt} bölgesinde sakin bir köşe ve iyi bir kahve arıyorsanız uğramanızı bekleriz.'] },
      ] },
  ],
  'oto-servis': [
    { slug: 'periyodik-bakim-neden-onemli', baslik: 'Periyodik Bakım Neden Önemli?', okuma: 4, ozet: 'Düzenli bakımın aracınızın ömrüne, güvenliğine ve yakıt tüketimine etkisi.',
      bolumler: [
        { h: 'Küçük kontrol, büyük tasarruf', p: ['Yağ, filtre ve sıvıların zamanında değiştirilmesi motorun daha az aşınmasını sağlar. Erken fark edilen küçük bir sorun, ileride büyük bir masrafın önüne geçer.'] },
        { h: 'Bakım aralığı', p: ['Bakım aralığı aracın kullanım kılavuzunda kilometre ve süre olarak belirtilir. Şehir içi yoğun kullanımda bu aralık kısalabilir.'] },
        { h: 'Bakımda neler yapılır?', p: ['Motor yağı ve filtreleri, fren sistemi, lastikler, akü ve aydınlatma kontrol edilir. {ad} olarak her işlemi yapmadan önce sizi bilgilendiriyoruz.'] },
      ] },
    { slug: 'fren-sorunlari-belirtileri', baslik: 'Fren Sisteminde Sorun Olduğunu Gösteren 4 Belirti', okuma: 3, ozet: 'Güvenliğiniz için ihmal edilmemesi gereken uyarı işaretleri.',
      bolumler: [
        { h: 'Ses ve titreşim', p: ['Fren yaparken gelen cızırtı ya da gıcırtı balataların aşındığını gösterebilir. Pedalda titreşim ise disklerde düzensizlik olabileceğinin işaretidir.'] },
        { h: 'Pedal hissi ve çekme', p: ['Pedalın normalden derine gitmesi ya da fren yaparken aracın bir tarafa çekmesi vakit kaybetmeden kontrol edilmesi gereken durumlardır.'] },
        { h: 'Hemen kontrol ettirin', p: ['Bu belirtilerden birini fark ederseniz aracınızı en kısa sürede kontrol ettirin. {semt} bölgesinde {ad} olarak fren kontrolü için bize ulaşabilirsiniz.'] },
      ] },
    { slug: 'kisa-arac-hazirligi', baslik: 'Kışa Girerken Aracınızı Hazırlayın', okuma: 3, ozet: 'Soğuk havada yolda kalmamak için yapılması gereken kontroller.',
      bolumler: [
        { h: 'Akü ve antifriz', p: ['Soğuk hava akünün performansını düşürür. Akünün ve antifriz seviyesinin kontrol edilmesi kış öncesi ilk adımdır.'] },
        { h: 'Lastik ve silecekler', p: ['Kış lastiklerine geçiş, diş derinliği ve hava basıncı kontrolü yol tutuşu için önemlidir. Silecek lastikleri de görüşü doğrudan etkiler.'] },
        { h: 'Randevu alın', p: ['Kış bakımı için telefonla ya da WhatsApp’tan kolayca randevu alabilirsiniz.'] },
      ] },
  ],
  galeri: [
    { slug: 'ikinci-el-arac-alirken', baslik: 'İkinci El Araç Alırken Kontrol Listesi', okuma: 4, ozet: 'Doğru aracı seçmek için bakmanız gereken temel noktalar.',
      bolumler: [
        { h: 'Ekspertiz raporu', p: ['Aracın boya, değişen ve mekanik durumunu gösteren bağımsız bir ekspertiz raporu, alım kararının en önemli dayanağıdır.'] },
        { h: 'Geçmiş ve kayıtlar', p: ['Hasar kaydı, bakım geçmişi ve kilometre bilgisinin tutarlı olması gerekir. Tramer sorgusu bu konuda fikir verir.'] },
        { h: 'Test sürüşü', p: ['Farklı hızlarda kısa bir test sürüşü; şanzıman, fren ve süspansiyon hakkında çok şey anlatır. {ad} olarak araçlarımızı ekspertiz raporuyla sunuyoruz.'] },
      ] },
    { slug: 'aracimi-nasil-degerinde-satarim', baslik: 'Aracımı Nasıl Değerinde Satarım?', okuma: 3, ozet: 'Satış öncesi hazırlık ve doğru fiyatlandırma için öneriler.',
      bolumler: [
        { h: 'Temiz ve bakımlı sunum', p: ['İçi ve dışı temizlenmiş, küçük kusurları giderilmiş bir araç daha hızlı ve daha iyi fiyata satılır.'] },
        { h: 'Belgeleri hazırlayın', p: ['Bakım kayıtları, ruhsat ve varsa ekspertiz raporu alıcıya güven verir.'] },
        { h: 'Bizimle değerlendirin', p: ['Aracınızı hızlıca değerlendirip takas ya da doğrudan alım seçeneklerini birlikte konuşabiliriz.'] },
      ] },
    { slug: 'tasit-kredisi-nedir', baslik: 'Taşıt Kredisi Kullanırken Bilinmesi Gerekenler', okuma: 3, ozet: 'Kredi ile araç alırken dikkat edilmesi gereken temel konular.',
      bolumler: [
        { h: 'Vade ve toplam maliyet', p: ['Aylık taksitin yanında toplam geri ödeme tutarına bakmak, gerçek maliyeti görmenizi sağlar.'] },
        { h: 'Aracın yaşı ve değeri', p: ['Kredi oranları ve tutarları aracın yaşına ve değerine göre değişebilir. Güncel koşulları bankanızdan öğrenmek gerekir.'] },
        { h: 'Süreçte destek', p: ['{ad} olarak kredi başvurusu ve evrak süreçlerinde size yol gösteriyoruz.'] },
      ] },
  ],
  dis: [
    { slug: 'dogru-dis-fircalama', baslik: 'Doğru Diş Fırçalama Nasıl Olmalı?', okuma: 3, ozet: 'Günlük ağız bakımında sık yapılan hatalar ve doğru teknik.',
      bolumler: [
        { h: 'Süre ve sıklık', p: ['Dişlerin günde en az iki kez, ikişer dakika fırçalanması önerilir. Gece yatmadan önceki fırçalama özellikle önemlidir.'] },
        { h: 'Teknik', p: ['Fırçayı diş etine yaklaşık 45 derece açıyla tutup küçük dairesel hareketler yapmak, diş etini zorlamadan temizlik sağlar. Diş ipi ve dil temizliği rutini tamamlar.'] },
        { h: 'Düzenli kontrol', p: ['Altı ayda bir yapılan diş hekimi kontrolü sorunların erken fark edilmesini sağlar. Kişisel durumunuz için mutlaka hekiminize danışın.'] },
      ] },
    { slug: 'dis-beyazlatma-hakkinda', baslik: 'Diş Beyazlatma Hakkında Merak Edilenler', okuma: 3, ozet: 'Beyazlatma kimlere uygundur, sonuç ne kadar sürer?',
      bolumler: [
        { h: 'Nasıl çalışır?', p: ['Beyazlatma, diş yüzeyindeki renklenmeleri hekim kontrolünde uygulanan ürünlerle açmayı amaçlar.'] },
        { h: 'Kimlere uygun?', p: ['Uygunluk, dişlerin ve diş etlerinin durumuna göre muayene sonrası belirlenir. Hassasiyet varsa hekim size uygun yöntemi önerir.'] },
        { h: 'Sonucu korumak', p: ['Çay, kahve ve sigara tüketimini azaltmak ve düzenli ağız bakımı sonucun daha uzun sürmesine yardımcı olur.'] },
      ] },
    { slug: 'cocuklarda-ilk-dis-muayenesi', baslik: 'Çocuklarda İlk Diş Muayenesi Ne Zaman?', okuma: 3, ozet: 'Çocuğunuzun diş hekimiyle tanışmasını kolaylaştıracak öneriler.',
      bolumler: [
        { h: 'Erken tanışma', p: ['İlk süt dişlerinin çıkmasıyla birlikte yapılan kısa bir kontrol, çocuğun diş hekimine alışmasını kolaylaştırır.'] },
        { h: 'Korkuyu azaltmak', p: ['Muayeneyi bir oyun gibi anlatmak ve olumlu bir dil kullanmak çocuğun rahatlamasına yardımcı olur.'] },
        { h: 'Bize ulaşın', p: ['{semt} bölgesinde çocuk diş muayenesi için {ad} ile iletişime geçebilirsiniz.'] },
      ] },
  ],
  klinik: [
    { slug: 'check-up-neden-onemli', baslik: 'Düzenli Check-up Neden Önemli?', okuma: 3, ozet: 'Belirti olmadan yapılan kontrollerin sağlığınıza katkısı.',
      bolumler: [
        { h: 'Erken fark etmek', p: ['Bazı sağlık sorunları uzun süre belirti vermeyebilir. Düzenli kontroller bu durumların erken fark edilmesine yardımcı olur.'] },
        { h: 'Kişiye özel plan', p: ['Hangi testlerin gerektiği yaşa, aile geçmişine ve yaşam tarzına göre değişir; en doğru planı hekiminiz belirler.'] },
        { h: 'Randevu', p: ['{ad} olarak check-up ve kontrol randevularınız için telefon ya da WhatsApp üzerinden bize ulaşabilirsiniz.'] },
      ] },
    { slug: 'muayeneye-hazirlik', baslik: 'Doktor Muayenesine Giderken Nasıl Hazırlanmalı?', okuma: 2, ozet: 'Muayeneden en iyi şekilde yararlanmak için küçük hazırlıklar.',
      bolumler: [
        { h: 'Notlarınızı alın', p: ['Şikâyetlerinizin ne zaman başladığını, nasıl değiştiğini ve kullandığınız ilaçları not etmek muayeneyi kolaylaştırır.'] },
        { h: 'Önceki sonuçlar', p: ['Varsa önceki tahlil ve rapor sonuçlarınızı yanınızda getirin.'] },
        { h: 'Sorularınızı sorun', p: ['Aklınıza takılan her şeyi hekiminize sormaktan çekinmeyin.'] },
      ] },
    { slug: 'mevsim-gecislerinde-saglik', baslik: 'Mevsim Geçişlerinde Sağlığınızı Koruyun', okuma: 3, ozet: 'Bağışıklığı desteklemek için günlük alışkanlıklar.',
      bolumler: [
        { h: 'Uyku ve beslenme', p: ['Düzenli uyku, dengeli beslenme ve yeterli su tüketimi vücudun direncini destekler.'] },
        { h: 'Hijyen', p: ['Sık el yıkamak, kalabalık ortamlarda dikkatli olmak bulaşıcı hastalıklardan korunmanın temel adımlarıdır.'] },
        { h: 'Gerektiğinde başvurun', p: ['Şikâyetleriniz geçmiyorsa ya da artıyorsa vakit kaybetmeden bir hekime başvurun.'] },
      ] },
  ],
  genel: [
    { slug: 'dogru-hizmet-veren-secmek', baslik: 'Doğru Hizmet Vereni Seçmenin 4 Yolu', okuma: 3, ozet: 'Güvenilir bir işletme seçerken dikkat edilmesi gereken noktalar.',
      bolumler: [
        { h: 'Yorumlara bakın', p: ['Google değerlendirmeleri, işletmenin müşterilerine nasıl davrandığı hakkında fikir verir.'] },
        { h: 'Şeffaf bilgi isteyin', p: ['Fiyat, süre ve kapsam hakkında net bilgi veren işletmeler sürprizlerle karşılaşmanızı önler.'] },
        { h: 'Bize sorun', p: ['{ad} olarak her sorunuza açık ve net yanıt veriyoruz. Telefon ya da WhatsApp üzerinden bize ulaşabilirsiniz.'] },
      ] },
    { slug: 'mahallede-guvenilir-adres', baslik: '{semt}\'da Güvenilir Bir Adres', okuma: 2, ozet: 'Yakınınızdaki işletmeyi tercih etmenin avantajları.',
      bolumler: [
        { h: 'Ulaşım kolaylığı', p: ['Yakındaki bir işletme zaman kazandırır ve gerektiğinde hızlıca ulaşmanızı sağlar.'] },
        { h: 'Yüz yüze iletişim', p: ['Mahalle işletmeleri müşterilerini tanır ve ihtiyaçlarına daha kişisel çözümler sunar.'] },
        { h: 'Bizi ziyaret edin', p: ['{semt} bölgesindeyseniz {ad} olarak sizi ağırlamaktan memnuniyet duyarız.'] },
      ] },
    { slug: 'randevu-almanin-avantajlari', baslik: 'Randevu Almanın Avantajları', okuma: 2, ozet: 'Beklemeden ve planlı hizmet almanın kolay yolu.',
      bolumler: [
        { h: 'Zaman kazanın', p: ['Randevulu hizmet, bekleme süresini ortadan kaldırır ve gününüzü planlamanızı kolaylaştırır.'] },
        { h: 'Size ayrılan zaman', p: ['Randevu saatinizde tüm dikkat size ve ihtiyacınıza ayrılır.'] },
        { h: 'Kolayca ulaşın', p: ['Randevu için bizi arayabilir ya da WhatsApp’tan yazabilirsiniz.'] },
      ] },
  ],
};
B.veteriner = B.klinik; B.emlak = B.genel; B.hukuk = B.genel; B.spor = B.genel; B.egitim = B.genel;

export const blogYazilari = (sektor: string) => B[sektor] || B.genel;
