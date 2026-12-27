(function () {
  window.COG11 = window.COG11 || {};
  window.COG11.UNITS = window.COG11.UNITS || [];

  window.COG11.UNITS.push(
    {
      id: 'unite-1',
      number: 1,
      title: 'Coğrafyanın Doğası',
      shortTitle: 'Coğrafyanın Doğası',
      color: '#0d6977',
      image: './images/unit1.jpg',
      pages: 'Sayfa 14–29',
      hours4: 6,
      hours2: 6,
      labId: 'lab-1',
      labTitle: 'Etkileşimli Mekânsal Sorun Çözümleme Stüdyosu',
      summary:
        'Mekânsal sorunların (plansız kentleşme, yanlış arazi kullanımı, çevre kirliliği, kuraklık) çözümünde coğrafya biliminin dağılış, bağlantı ve nedensellik ilkeleriyle sunduğu bilimsel katkıları yapılandırır.',
      keywords: ['Bağlantı', 'Bilimsel yaklaşım', 'Dağılış', 'Mekânsal sorunlar', 'Nedensellik', 'Arazi planlaması'],
      values: ['D3. Çalışkanlık', 'SDB2.3 Sosyal Farkındalık', 'SDB3.3 Sorumlu Karar Verme'],
      skills: ['KB2.13 Yapılandırma', 'SBAB7 Mekânsal Düşünme', 'KB3.3 Eleştirel Düşünme'],
      topics: [
        {
          id: 'u1-t1',
          code: 'COĞ.11.1.1',
          title: 'Mekânsal Sorunlar Karşısında Coğrafya Bilimi',
          in2Hour: true,
          pages: 's. 16–25',
          outcome: 'Mekânsal sorunların çözümünde coğrafya biliminin katkılarını yapılandırabilme.',
          processSteps: [
            'Coğrafya biliminin mekânsal sorunların çözümüne sunduğu katkıları inceleyerek nedensel veya mantıksal ilişkiler ortaya koyar.',
            'Coğrafya biliminin mekânsal sorunların çözümüne sunduğu katkılarla ilgili elde ettiği bilgileri uyumlu bir bütün hâline getirir.'
          ],
          sections: [
            {
              heading: '1. Mekânsal Sorun Nedir?',
              paragraphs: [
                'İnsan ile doğal çevre arasındaki dengesiz etkileşim sonucunda belirli bir coğrafi alanda ortaya çıkan, dağılış gösteren ve başka mekânları da etkileyen problemlere mekânsal sorun denir. Plansız kentleşme, verimli tarım arazilerinin yerleşmeye açılması, dere yataklarına yapılaşma, hava-su-toprak kirliliği, trafik yoğunluğu, kuraklık ve kıyı tahribatı başlıca mekânsal sorunlardır.',
                'Bu sorunlar tek bir noktayla sınırlı kalmaz; örneğin bir akarsuyun yukarı çığırındaki sanayi kirliliği, yüzlerce kilometre aşağıdaki tarım ovalarını ve delta ekosistemini etkiler. İşte bu çok boyutlu yapıyı bütüncül okuyabilen bilim dalı coğrafyadır.'
              ],
              bullets: [
                '<strong>Dağılış İlkesi (Nerede?):</strong> Sorunun hangi alanlarda yoğunlaştığını haritalayarak risk bölgelerini somutlaştırır.',
                '<strong>Nedensellik İlkesi (Neden ve Nasıl?):</strong> Sorunun doğal (eğim, iklim, zemin) ve beşerî (göç, yanlış planlama) sebepleri ile sonuçlarını ortaya koyar.',
                '<strong>Bağlantı / Karşılıklı İlgi İlkesi (Ne ile İlişkili?):</strong> Sorunun diğer doğal ve beşerî sistemlerle etkileşimini bütüncül biçimde analiz eder.'
              ]
            },
            {
              heading: '2. Coğrafyanın Uzmanlık Alanları ve Sorun Eşleştirmesi',
              paragraphs: [
                'Coğrafya, fiziki ve beşerî alt dallarıyla her mekânsal soruna özelleşmiş çözümler üretirken jeoloji, çevre mühendisliği, şehir ve bölge planlama, sosyoloji ve ekonomi gibi disiplinlerle iş birliği yapar.'
              ],
              table: {
                headers: ['Mekânsal Sorun', 'İlgili Coğrafya Alt Dalı', 'Coğrafi Çözüm Katkısı'],
                rows: [
                  ['Heyelan, kaya düşmesi, yanlış zemin seçimi', 'Jeomorfoloji / Afetler Coğrafyası', 'Eğim, litoloji ve duyarlılık haritalarıyla güvenli yerleşim alanı belirleme'],
                  ['Kentsel ısı adası, kuraklık, hava kirliliği', 'Klimatoloji', 'Rüzgâr koridorları ve yeşil kuşak planlaması, iklim uyumlu yapılaşma'],
                  ['Taşkın, göl kuruması, yer altı suyu azalması', 'Hidrografya', 'Havza bazlı su yönetimi ve taşkın yataklarının yapılaşmaya kapatılması'],
                  ['Tarım arazilerinin amaç dışı kullanımı, erozyon', 'Toprak Coğrafyası / Tarım Coğrafyası', 'Arazi yetenek sınıflandırması (I–VIII. sınıf) ve erozyon önleme'],
                  ['Çarpık kentleşme, altyapı yetersizliği, trafik', 'Yerleşme & Nüfus Coğrafyası', 'Nüfus projeksiyonları, dengeli kentsel gelişim ve ulaşım koridoru tasarımı'],
                  ['Sanayi kaynaklı kirlilik ve dengesiz kalkınma', 'Ekonomik Coğrafya', 'Organize Sanayi Bölgelerinin (OSB) rüzgâr yönü ve su kaynaklarına göre yer seçimi']
                ]
              }
            },
            {
              heading: '3. Coğrafyanın Bilimsel Yaklaşımı ve Diğer Bilimlerle İş Birliği',
              paragraphs: [
                'Mekânsal sorunların çözümünde tek bir bilimin bakış açısı yeterli olmaz. Coğrafya, farklı disiplinlerden gelen verileri (nüfus istatistikleri, meteorolojik ölçümler, uydu görüntüleri, jeolojik haritalar) ortak bir mekânsal düzlemde (harita ve CBS) birleştirerek karar vericilere uygulanabilir eylem planları sunar.',
                'Coğrafi yaklaşım yalnızca "mevcut sorunu tespit etmek" değil; "gelecekte oluşabilecek riskleri öngörmek" ve sürdürülebilir arazi kullanım politikaları geliştirmektir.'
              ],
              bullets: [
                '<strong>Veri Toplama & Saha Gözlemi:</strong> Uzaktan algılama, uydu görüntüleri, İHA/dron ve arazi ölçümleri ile güncel durum tespiti.',
                '<strong>Mekânsal Analiz & Modelleme:</strong> Risk, uygunluk ve etki alanı haritalarının oluşturulması.',
                '<strong>Sürdürülebilir Çözüm Üretimi:</strong> Doğal eşikleri aşmayan, afetlere dirençli ve gelecek nesilleri gözeten mekânsal planlama.'
              ]
            }
          ],
          examTip: 'Sınavlarda coğrafyanın diğer bilimlerden en belirgin farkı sorulursa mutlaka "dağılış ilkesi" ve "doğal–beşerî unsurlar arasında mekânsal bağlantı kurması" vurgulanmalıdır.',
          turkeyExample: 'Bursa Ovası ve Çukurova gibi I. sınıf alüvyal tarım topraklarının sanayi ve konut baskısı altında kalması, Türkiye’de yanlış arazi kullanımının en tipik mekânsal sorun örneklerindendir. Çözüm için "Büyük Ova Koruma Alanları" ilan edilmiştir.',
          worldExample: 'Hollanda’nın deniz seviyesinin altındaki arazilerde (polder) kapsamlı hidrografik ve jeomorfolojik planlama yaparak hem taşkınları önlemesi hem tarım alanı kazanması coğrafi planlamanın küresel başarısıdır.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 1.1 — Mekânsal Sorun ile Coğrafya Uzmanlık Alanını Eşleştir',
        matchingDesc: 'Sol sütundaki mekânsal soruna tıklayın, ardından çözümünde birincil rol oynayan coğrafya alt dalını seçin.',
        matching: [
          { left: 'Dere yataklarına kurulan mahallelerde ani sel ve taşkınlar', right: 'Hidrografya' },
          { left: 'Yoğun betonlaşma sonucu şehir merkezinde gece sıcaklıklarının artması', right: 'Klimatoloji' },
          { left: 'Dik ve killi yamaçlarda yol açma çalışmaları sonrası kütle hareketleri', right: 'Jeomorfoloji' },
          { left: 'Verimli alüvyal ovaların konut ve fabrika sahasına dönüştürülmesi', right: 'Toprak ve Tarım Coğrafyası' },
          { left: 'Hızlı iç göç nedeniyle kent çeperlerinde altyapısız konut alanları', right: 'Yerleşme ve Nüfus Coğrafyası' },
          { left: 'Fabrika bacalarının hâkim rüzgâr yönünde yerleşimlere duman taşıması', right: 'Ekonomik Coğrafya' }
        ],
        tfTitle: 'Etkinlik 1.2 — Doğru / Yanlış Değerlendirmesi',
        trueFalse: [
          { statement: 'Coğrafya bilimi mekânsal sorunları yalnızca fiziki çevre faktörleriyle açıklar; insan etkisini incelemez.', answer: false, explanation: 'Yanlış. Coğrafya doğal ve beşerî sistemler arasındaki karşılıklı etkileşimi bütüncül inceler.' },
          { statement: 'Dağılış ilkesi, coğrafya bilimini diğer bilimlerden ayıran ve mekânsal sorunların yerini haritalayan temel ilkedir.', answer: true, explanation: 'Doğru. "Nerede?" sorusuna haritalarla yanıt veren dağılış ilkesi coğrafyaya özgüdür.' },
          { statement: 'Bir akarsuyun yukarı havzasında yapılan yanlış madencilik yalnızca o ilçeyi etkiler, aşağı havzaya yansımaz.', answer: false, explanation: 'Yanlış. Bağlantı ilkesi gereği yukarı havzadaki kirlilik tüm akarsu havzasına ve kıyıya taşınır.' },
          { statement: 'Arazi yetenek sınıflandırması yapılmadan sanayi tesisi kurulması mekânsal sorunlara yol açar.', answer: true, explanation: 'Doğru. I. ve II. sınıf verimli tarım toprakları sanayi ve yerleşmeye açılmamalıdır.' },
          { statement: 'Coğrafyacılar mekânsal sorunların çözümünde şehir plancıları, çevre mühendisleri ve jeologlarla disiplinler arası çalışır.', answer: true, explanation: 'Doğru. Çok boyutlu mekânsal sorunlar disiplinler arası iş birliği gerektirir.' }
        ],
        openQuestions: [
          {
            question: 'Yaşadığınız çevrede gözlemlediğiniz bir mekânsal sorunu seçerek bu sorunun çözümünde coğrafyanın dağılış, nedensellik ve bağlantı ilkelerinin nasıl kullanılacağını açıklayınız.',
            modelAnswer: 'Örnek (Kentsel Sel / Plansız Kentleşme): Dağılış ilkesiyle su baskınlarının tekrarlandığı çukur alanlar ve kapatılmış dere yatakları haritalanır. Nedensellik ilkesiyle geçirimsiz asfalt yüzey artışı, yetersiz yağmur suyu drenajı ve sağanak yağış rejimi arasındaki ilişki saptanır. Bağlantı ilkesiyle üst yamaçlardaki orman tahribatının aşağı mahallelerdeki sel şiddetini nasıl artırdığı ortaya konur ve sünger şehir/yeşil koridor çözümleri üretilir.'
          },
          {
            question: 'Mekânsal sorunlarla mücadelede coğrafya bilimi diğer disiplinlerden farklı olarak hangi özgün katkıyı sunar?',
            modelAnswer: 'Diğer disiplinler sorunu genellikle tek bir uzmanlık penceresinden (ör. yalnızca kimyasal analiz veya yalnızca mühendislik maliyeti) ele alırken; coğrafya doğal ortam (iklim, yer şekli, su, toprak) ile beşerî ortam (nüfus, ekonomi, yerleşme, kültür) arasındaki mekânsal ilişkileri harita ve veri katmanları üzerinde sentezleyerek bütüncül ve yere özgü çözüm önerir.'
          },
          {
            question: 'Verimli tarım arazilerinin yerleşmeye açılması uzun vadede hangi zincirleme mekânsal sorunlara neden olur?',
            modelAnswer: '1) Tarımsal üretim ve gıda güvencesi azalır. 2) Alüvyal zeminler deprem dalgalarını büyüttüğü için afet riski artar. 3) Yer altı suyu beslenmesi azalır ve taşkın riski yükselir. 4) Kırsal istihdam daralır, kentsel ısı adası etkisi güçlenir.'
          }
        ],
        performanceTask: {
          title: '1. Ünite Performans Görevi — Mekânsal Sorun Çözüm Raporu',
          description: 'Bir belgesel, bilimsel makale veya güncel saha haberinden yola çıkarak Türkiye’deki bir mekânsal sorunu (ör. Tuz Gölü’nün çekilmesi, Marmara Denizi müsilaj sorunu, İzmir/İstanbul kentsel ısı adası veya Doğu Karadeniz heyelanları) seçiniz ve coğrafya biliminin çözüm katkılarını içeren yapılandırılmış bir rapor hazırlayınız.',
          rubric: [
            { criterion: 'Bilgi Toplama', excellent: 'En az 3 güvenilir bilimsel/resmî kaynaktan güncel veri ve harita toplanmış.', good: '2 kaynaktan yeterli veri toplanmış.', needsWork: 'Tek ve yüzeysel kaynak kullanılmış.' },
            { criterion: 'Coğrafi İlkelerle Analiz', excellent: 'Dağılış, nedensellik ve bağlantı ilkeleri eksiksiz ve mantıksal bütünlükle kurulmuş.', good: 'İlkelerin çoğu doğru ilişkilendirilmiş.', needsWork: 'İlkeler yalnızca tanımlanmış, soruna uyarlanmamış.' },
            { criterion: 'Çözüm Önerilerinin Özgünlüğü', excellent: 'Uygulanabilir, sürdürülebilir ve disiplinler arası çözüm adımları geliştirilmiş.', good: 'Genel geçer doğru çözümler sunulmuş.', needsWork: 'Çözüm önerileri eksik veya ilgisiz.' },
            { criterion: 'Rapor Düzeni ve Sunum', excellent: 'Görsel, tablo, kaynakça ve dil bilgisi kuralları eksiksiz.', good: 'Düzenli ancak görsel/kaynakça kısmen eksik.', needsWork: 'Dağınık ve kaynaksız.' }
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Sorun', def: 'Doğal çevre ile insan faaliyetleri arasındaki dengesizlikten kaynaklanan, belirli bir coğrafi dağılış gösteren ve planlama gerektiren problem.' },
        { term: 'Dağılış İlkesi', def: 'Coğrafi olay ve sorunların yeryüzünde nerede, hangi yoğunlukta bulunduğunu harita üzerinde ortaya koyan temel coğrafya ilkesi.' },
        { term: 'Bağlantı (Karşılıklı İlgi) İlkesi', def: 'Bir mekândaki olayların diğer doğal ve beşerî unsurlarla olan çok yönlü etkileşimini inceleyen ilke.' },
        { term: 'Bilimsel Yaklaşım', def: 'Gözlem, veri toplama, haritalama, hipotez kurma ve kanıta dayalı çözüm üretme süreci.' }
      ]
    },

    {
      id: 'unite-2',
      number: 2,
      title: 'Mekânsal Bilgi Teknolojileri',
      shortTitle: 'Mekânsal Bilgi Teknolojileri',
      color: '#1f5a85',
      image: './images/unit2.jpg',
      pages: 'Sayfa 30–51',
      hours4: 12,
      hours2: 12,
      labId: 'lab-2',
      labTitle: 'Etkileşimli Web CBS Laboratuvarı (Katman, Sorgulama & Harita Oluştur)',
      summary:
        'Web tabanlı Coğrafi Bilgi Sistemleri (Web CBS) aracılığıyla bulut ortamında tematik haritalar okuma, çözümleme, çıkarım yapma, öz nitelik tablosu sorgulama ve kendi haritanı oluşturma becerilerini kazandırır.',
      keywords: ['Web CBS', 'Bulut bilişim', 'Katman', 'Öz nitelik tablosu', 'Detay', 'Sembol', 'Sorgulama', 'Genelleme', 'Yaşayan Atlas', 'Mahremiyet'],
      values: ['D8. Mahremiyet', 'D7. Estetik', 'D3. Çalışkanlık'],
      skills: ['SBAB10 Harita', 'OB2 Dijital Okuryazarlık', 'OB7 Veri Okuryazarlığı', 'BTYAB4 Dijital Ürün Geliştirme'],
      topics: [
        {
          id: 'u2-t1',
          code: 'COĞ.11.2.1',
          title: 'Web Tabanlı CBS Uygulamaları',
          in2Hour: true,
          pages: 's. 32–46',
          outcome: 'Web tabanlı CBS aracılığı ile harita uygulamaları yapabilme (harita okuma, çözümleme, çıkarım yapma ve harita oluşturma).',
          processSteps: [
            'Web tabanlı CBS uygulamasını kullanarak harita okur.',
            'Web tabanlı CBS uygulamasını kullanarak harita çözümler.',
            'Web tabanlı CBS uygulamasını kullanarak haritadan çıkarım yapar.',
            'Web tabanlı CBS uygulamasını kullanarak harita oluşturur.'
          ],
          sections: [
            {
              heading: '1. Web Tabanlı CBS (Web GIS) Nedir?',
              paragraphs: [
                'Coğrafi Bilgi Sistemleri (CBS); yeryüzüne ait mekânsal verilerin toplanması, depolanması, sorgulanması, analiz edilmesi ve haritalanmasını sağlayan bütüncül sistemdir. Web Tabanlı CBS ise bu işlemlerin herhangi bir ağır masaüstü program kurulumuna gerek kalmadan, bulut bilişim altyapısı ve internet tarayıcısı üzerinden bilgisayar, tablet, telefon veya akıllı tahtada anlık yürütülmesidir.',
                'Kullanıcılar dünyanın her yerinden canlı katmanlara (Yaşayan Atlas / Living Atlas, uydu altlıkları, resmî açık veri portalları) bağlanarak eş zamanlı harita oluşturabilir ve paylaşabilir.'
              ],
              bullets: [
                '<strong>Avantajları:</strong> Cihaz bağımsız erişim, düşük donanım ihtiyacı, gerçek zamanlı güncel veri akışı, ekip içi eş zamanlı paylaşım ve mobil uyumluluk.',
                '<strong>Türkiye’deki Resmî Açık Veri Kaynakları:</strong> TUCBS (Türkiye Ulusal Coğrafi Bilgi Sistemi / Atlas), TÜİK (Nüfus ve İBBS verileri), MGM (Meteoroloji), AFAD (Deprem ve Afet Haritaları), Bulut Kent Bilgi Sistemi ve Ulusal Akıllı Şehir Açık Veri Platformu.'
              ]
            },
            {
              heading: '2. Web CBS Temel Bileşenleri ve Veri Yapıları',
              paragraphs: [
                'Web CBS haritaları, şeffaf asetat sayfalar gibi üst üste yerleştirilebilen katmanlardan (layer) oluşur. Her katmandaki coğrafi nesneler "detay" olarak adlandırılır ve her detayın arka planında sayısal/metinsel bilgilerin tutulduğu bir "öz nitelik tablosu" bulunur.'
              ],
              table: {
                headers: ['Kavram', 'Tanım ve İşlev', 'Harita Örneği'],
                rows: [
                  ['Katman (Layer)', 'Aynı temadaki mekânsal verileri gruplayan açılıp kapatılabilir harita düzlemi', 'Akarsular katmanı, İller katmanı, Deprem fayları katmanı'],
                  ['Nokta Detayı', 'Tek X–Y koordinatıyla temsil edilen konumsal unsurlar', 'Okul, hastane, meteoroloji istasyonu, maden ocağı'],
                  ['Çizgi Detayı', 'Ardışık koordinatlarla uzunluk gösteren doğrusal unsurlar', 'Akarsu, kara yolu, demir yolu, enerji boru hattı, fay hattı'],
                  ['Alan (Poligon) Detayı', 'Kapalı sınırla yüz ölçümü oluşturan alansal unsurlar', 'İl sınırları, İBBS bölgeleri, göller, orman ve tarım alanları'],
                  ['Öz Nitelik Tablosu', 'Her coğrafi detayın nüfus, alan, rakım, sıcaklık gibi verilerini tutan tablo', 'İl adı, nüfus, kişi başı gelir, orman oranı sütunları'],
                  ['Sorgulama & Sembol', 'Öz nitelik değerine göre filtreleme yapma ve renk/boyut ile görselleştirme', '"Nüfusu > 2 milyon olan iller" sorgusu ve koroplet renk skalası'],
                  ['Genelleme', 'Ölçek küçüldükçe haritanın okunabilir kalması için detayların sadeleştirilmesi', 'Küçük ölçekte kıyı girintilerinin ve küçük köylerin elenmesi']
                ]
              }
            },
            {
              heading: '3. Web CBS ile 4 Aşamalı Harita Uygulama Süreci ve Veri Etiği',
              paragraphs: [
                'MEB Türkiye Yüzyılı Maarif Modeli’nde öğrencilerden yalnızca haritaya bakmaları değil; 4 aşamalı bilimsel süreçle haritayı aktif kullanmaları beklenir: (1) Harita Okuma (lejant, ölçek, sembolleri tanıma), (2) Harita Çözümleme (katmanlar arası desen ve ilişki kurma), (3) Çıkarım Yapma (neden-sonuç ve öngörü üretme) ve (4) Harita Oluşturma (ör. Türkiye İBBS — İstatistiki Bölge Birimleri Sınıflandırması haritası).',
                '<strong>Mekânsal Veri Mahremiyeti (D8):</strong> Konum verileri bireylerin ev adresi, sağlık durumu, günlük hareket rotası gibi kişisel mahremiyet unsurları içerebilir. Web CBS uygulamalarında kişisel veriler izinsiz paylaşılmamalı, anonimleştirilerek etik ilkelere uygun kullanılmalıdır.'
              ],
              bullets: [
                '<strong>Adım 1 — Veri Temini:</strong> TÜİK veya TUCBS’ten CSV/GeoJSON verisinin alınması.',
                '<strong>Adım 2 — Altlık ve Katman Ekleme:</strong> Uydu, topoğrafya veya sokak altlığı seçilip veri katmanının eklenmesi.',
                '<strong>Adım 3 — Semboloji & Sorgulama:</strong> Renk sınıflandırması, etiketleme ve filtreleme uygulanması.',
                '<strong>Adım 4 — Kontrol Listesi ile Doğrulama:</strong> Başlık, lejant, kuzey oku, ölçek, kaynak ve estetik dengenin kontrol edilmesi.'
              ]
            }
          ],
          examTip: 'Vektör veri türleri (Nokta – Çizgi – Poligon) ile Öz Nitelik Tablosu arasındaki ilişki yazılılarda sık sorulur. Bir şehrin konumu "mekânsal veri", o şehrin nüfus sayısı ise "öz nitelik verisi"dir!',
          turkeyExample: 'T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından işletilen TUCBS (atlas.gov.tr) ve TÜİK İBBS (Düzey 1: 12 Bölge, Düzey 2: 26 Alt Bölge, Düzey 3: 81 İl) Web CBS uygulamalarının Türkiye’deki temel örnekleridir.',
          worldExample: 'Johns Hopkins Üniversitesi’nin küresel salgın takip panosu ve ArcGIS Living Atlas (Yaşayan Atlas) platformu, bulut tabanlı Web CBS’nin anlık karar destek gücünü tüm dünyaya göstermiştir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 2.1 — Web CBS Detay Türü ve Kavram Eşleştirme',
        matchingDesc: 'Coğrafi veri örneğini doğru Web CBS kavramı veya geometri türüyle eşleştirin.',
        matching: [
          { left: 'Kızılırmak Nehri ve TANAP boru hattı güzergâhı', right: 'Çizgi (Line) Detayı' },
          { left: 'Türkiye’nin 81 il sınırı ve Konya Ovası yüz ölçümü', right: 'Alan (Poligon) Detayı' },
          { left: 'Okul, hastane ve deprem ölçüm istasyonu konumları', right: 'Nokta (Point) Detayı' },
          { left: 'İllerin nüfus, yüz ölçümü ve yağış miktarı sütunları', right: 'Öz Nitelik Tablosu' },
          { left: 'Nüfusu 1 milyondan fazla illeri haritada filtreleme', right: 'Mekânsal / Öz Nitelik Sorgulama' },
          { left: 'Küçük ölçekli haritada gereksiz ayrıntıları sadeleştirme', right: 'Kartografik Genelleme' }
        ],
        tfTitle: 'Etkinlik 2.2 — Web CBS Doğru / Yanlış Kontrolü',
        trueFalse: [
          { statement: 'Web tabanlı CBS kullanmak için mutlaka yüksek donanımlı bir bilgisayara ücretli masaüstü yazılım kurulması şarttır.', answer: false, explanation: 'Yanlış. Web CBS bulut bilişim sayesinde tarayıcı üzerinden telefon, tablet ve akıllı tahtada çalışır.' },
          { statement: 'Bir haritada birden fazla katmanı üst üste açarak (ör. fay hatları + nüfus yoğunluğu) mekânsal analiz yapılabilir.', answer: true, explanation: 'Doğru. Katman bindirme (overlay) CBS’nin en güçlü çözümleme tekniğidir.' },
          { statement: 'Kişilere ait anlık konum ve adres verileri açık haritalarda izin alınmadan paylaşılabilir.', answer: false, explanation: 'Yanlış. Mekânsal verilerde mahremiyet ve kişisel veri gizliliği temel etik kuraldır.' },
          { statement: 'İBBS (İstatistiki Bölge Birimleri Sınıflandırması) verileri Web CBS ile Türkiye tematik haritalarına dönüştürülebilir.', answer: true, explanation: 'Doğru. TÜİK’in İBBS verileri poligon katmanıyla birleştirilerek tematik haritalar üretilir.' },
          { statement: 'Semboloji seçimi haritanın anlaşılırlığını ve görsel estetiğini doğrudan etkiler.', answer: true, explanation: 'Doğru. Uygun renk skalası ve semboller harita okuryazarlığını artırır.' }
        ],
        openQuestions: [
          {
            question: 'Web tabanlı CBS uygulamalarının klasik kâğıt haritalara göre sağladığı 4 temel üstünlüğü yazınız.',
            modelAnswer: '1) Veriler bulut üzerinden anlık güncellenebilir. 2) Birden fazla tematik katman açılıp kapatılarak çakıştırma (analiz) yapılabilir. 3) Öz nitelik tablosu üzerinden hızlı sorgulama ve filtreleme yapılabilir. 4) Mobil cihazlara ve akıllı tahtalara anında aktarılıp paylaşılabilir.'
          },
          {
            question: 'Mekânsal veri toplama ve Web CBS ile harita paylaşma süreçlerinde "mahremiyet" ilkesi neden önemlidir? Bir örnekle açıklayınız.',
            modelAnswer: 'Mekânsal veriler yalnızca coğrafi koordinat değil, bireylerin ev adresi, sağlık geçmişi, gelir düzeyi ve günlük hareket izlerini de açığa çıkarabilir. Örneğin bir hastalık veya suç haritasında bireylerin tam konut noktaları yerine mahalle/ilçe düzeyinde toplulaştırılmış (anonim) gösterim kullanılmalıdır.'
          }
        ],
        performanceTask: {
          title: '2. Ünite Performans Görevi — Web CBS ile İBBS Tematik Haritası Oluşturma',
          description: 'TÜİK veya TUCBS resmî verilerinden yararlanarak Türkiye’nin İstatistiki Bölge Birimleri (veya seçtiğiniz bir tematik veri: nüfus yoğunluğu, güneşlenme süresi, yeşil alan oranı) üzerine bir Web CBS haritası tasarlayınız; haritanızı okuma, çözümleme ve çıkarım raporuyla birlikte sununuz.',
          rubric: [
            { criterion: 'Harita Okuma ve Veri Hazırlığı', excellent: 'Resmî kaynaktan hatasız veri alınmış, öz nitelik tablosu eksiksiz düzenlenmiş.', good: 'Veri doğru ancak kısmi eksikler var.', needsWork: 'Veri kaynağı belirsiz veya hatalı.' },
            { criterion: 'Harita Oluşturma ve Estetik', excellent: 'Katmanlar, semboloji, başlık, lejant, ölçek ve renk uyumu üst düzey.', good: 'Temel harita ögeleri mevcut.', needsWork: 'Lejant veya semboloji okunaksız.' },
            { criterion: 'Çözümleme ve Çıkarım', excellent: 'Katmanlar arası mekânsal ilişkiler ve neden-sonuç çıkarımları bilimsel tutarlılıkta.', good: 'Genel dağılış doğru yorumlanmış.', needsWork: 'Yalnızca yüzeysel betimleme yapılmış.' },
            { criterion: 'Veri Etiği ve İş Birliği', excellent: 'Kaynak belirtme, mahremiyet hassasiyeti ve grup sorumluluğu tam.', good: 'Etik kurallara uyulmuş.', needsWork: 'Kaynak ve etik vurgusu eksik.' }
          ]
        }
      },
      glossary: [
        { term: 'Web CBS (Web GIS)', def: 'İnternet ve bulut bilişim üzerinden harita görüntüleme, sorgulama, analiz ve paylaşım sağlayan coğrafi bilgi sistemi.' },
        { term: 'Katman (Layer)', def: 'Haritada belirli bir temaya ait mekânsal detayların ayrı bir düzlemde tutulduğu yapı.' },
        { term: 'Öz Nitelik Tablosu', def: 'Haritadaki her coğrafi detaya ait sayısal ve sözel özelliklerin saklandığı veri tablosu.' },
        { term: 'Yaşayan Atlas (Living Atlas)', def: 'Küresel ölçekte sürekli güncellenen resmî uydu görüntüleri ve tematik CBS katmanları arşivi.' },
        { term: 'Genelleme', def: 'Harita ölçeği küçüldükçe detayların sadeleştirilmesi ve seçilmesi işlemi.' }
      ]
    },

    {
      id: 'unite-3',
      number: 3,
      title: 'Doğal Sistemler ve Süreçler',
      shortTitle: 'Doğal Sistemler (Su & Mavi Vatan)',
      color: '#0e7490',
      image: './images/unit3.jpg',
      pages: 'Sayfa 52–81',
      hours4: 16,
      hours2: 16,
      labId: 'lab-3',
      labTitle: 'Türkiye Su Kaynakları, Deniz Yetki Alanları & Mavi Vatan Atlası',
      summary:
        'Yeryüzündeki su kaynaklarının ölçütlere göre sınıflandırılmasını ve Türkiye’deki su kaynaklarının çevresel, ekonomik, politik (Mavi Vatan, sınıraşan sular, KKTC Su Temin Projesi) ve sosyokültürel etkilerini sorgular.',
      keywords: ['Su kaynağı', 'Mavi Vatan', 'Deniz hukuku', 'İç sular', 'Kara suları', 'Kıta sahanlığı', 'Münhasır ekonomik bölge (MEB)', 'Sınıraşan sular', 'Sınır oluşturan sular', 'Stratejik su yönetimi', 'Su kültürü', 'Tasarruf'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      skills: ['KB2.5 Sınıflandırma', 'SBAB8 Coğrafi Sorgulama', 'SBAB10 Harita'],
      topics: [
        {
          id: 'u3-t1',
          code: 'COĞ.11.3.1',
          title: 'Su Kaynakları ve Sınıflandırılması',
          in2Hour: true,
          pages: 's. 54–65',
          outcome: 'Yeryüzündeki su kaynaklarını ölçütlere göre sınıflandırabilme.',
          processSteps: [
            'Yeryüzündeki su kaynaklarını sınıflandırabilmek için gerekli ölçütleri belirler.',
            'Su kaynaklarını belirlediği ölçütlere göre ayrıştırır, tasnif eder ve etiketler.'
          ],
          sections: [
            {
              heading: '1. Yeryüzündeki Suyun Dağılımı ve Tatlı Su Sınırlılığı',
              paragraphs: [
                'Dünya yüzeyinin yaklaşık %71’i sularla kaplı olmasına karşın insan tüketimine ve tarıma elverişli tatlı su oranı son derece sınırlıdır. Toplam su varlığının <strong>%97,5’i tuzlu su</strong> (okyanus ve denizler), yalnızca <strong>%2,5’i tatlı sudur</strong>.',
                'Bu %2,5’lik tatlı suyun da %68,7’si kutuplardaki buzullarda ve yüksek dağ buzullarında kilitlidir; %30,1’i yer altı sularında bulunur. Akarsular, tatlı göller ve bataklıklar gibi doğrudan erişilebilen yüzey tatlı suları toplam tatlı suyun yalnızca <strong>%1,2’sini</strong> (tüm dünya suyunun %0,03’ünü!) oluşturur.'
              ],
              table: {
                headers: ['Sınıflandırma Ölçütü', 'Alt Kategoriler', 'Örnekler (Dünya ve Türkiye)'],
                rows: [
                  ['Kimyasal Özellik (Tuzluluk)', 'Tuzlu, Tatlı, Sodalı, Acı Sular', 'Tuzlu: Akdeniz, Tuz Gölü · Tatlı: Beyşehir, Sapanca, Baykal · Sodalı: Van Gölü · Acı: Burdur, Acıgöl'],
                  ['Bulunduğu Yer (Konum)', 'Yüzey Suları & Yer Altı Suları', 'Yüzey: Okyanus, deniz, akarsu, göl, buzul · Yer altı: Akiferler, karstik kaynaklar, artezyen, gayzer, termal'],
                  ['Akış / Hareket Durumu', 'Durgun (Lentik) & Akıcı (Lotik)', 'Durgun: Göller, bataklıklar, baraj rezervuarları · Akıcı: Fırat, Kızılırmak, Nil, Amazon'],
                  ['Oluşum Biçimi', 'Doğal & Yapay Su Kütleleri', 'Doğal: Van Gölü, Dicle · Yapay: Atatürk Barajı, Keban, Yusufeli, Süveyş Kanalı']
                ]
              }
            },
            {
              heading: '2. Tatlı Su Kıtlığı ve Tasarruf Bilinci',
              paragraphs: [
                'Hızlı nüfus artışı, şehirleşme, sanayileşme ve küresel iklim değişikliği nedeniyle kişi başına düşen kullanılabilir tatlı su miktarı hızla azalmaktadır. Kurak ve yarı kurak kuşakta (Kuzey Afrika, Orta Doğu, Orta Asya, Avustralya’nın iç kesimleri) yaşayan yüz milyonlarca insan temiz suya erişimde güçlük çekmektedir.',
                'Su kaynaklarının korunması için tarımda vahşi (salma) sulamadan damla/yağmurlama sulamaya geçilmesi, yağmur suyu hasadı, gri su geri dönüşümü ve bireysel su tasarrufu zorunludur.'
              ]
            }
          ],
          examTip: 'Sınavlarda en çok karıştırılan oran: Dünya suyunun %97,5’i tuzlu, %2,5’i tatlıdır. Tatlı suyun en büyük deposu akarsular değil, BUZULLAR (%68,7) ve ardından YER ALTI SULARIDIR (%30,1)!',
          turkeyExample: 'Türkiye’nin en büyük gölü Van Gölü (sodalı), ikinci büyük gölü Tuz Gölü (tuzlu), en büyük tatlı su gölü ise Beyşehir Gölü’dür. Sınırlarımız içindeki en uzun akarsu Kızılırmak (1.355 km), toplam uzunluğu en fazla olan ise Fırat’tır (2.800 km).',
          worldExample: 'Rusya’daki Baykal Gölü tek başına yeryüzündeki sıvı yüzey tatlı sularının yaklaşık %20’sini barındırır; Amazon Nehri ise debisi en yüksek akarsudur.'
        },
        {
          id: 'u3-t2',
          code: 'COĞ.11.3.2',
          title: 'Türkiye’deki Su Kaynaklarının Etkileri ve Mavi Vatan',
          in2Hour: true,
          pages: 's. 66–75',
          outcome: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerini sorgulayabilme.',
          processSteps: [
            'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerine yönelik sorular sorar ve bilgi toplar.',
            'Toplanan bilgileri düzenler, harita üzerinde çözümler ve ulusal su güvenliği/Mavi Vatan açısından çıkarımlarını paylaşır.'
          ],
          sections: [
            {
              heading: '1. Çevresel ve Ekonomik Etkiler',
              paragraphs: [
                '<strong>Çevresel Etkiler:</strong> Denizler, göller, akarsular ve sulak alanlar Türkiye’nin zengin biyoçeşitliliğini korur, göçmen kuşlara konaklama alanı (Kızılırmak Deltası, Manyas Kuş Gölü, Göksu Deltası, Sultan Sazlığı gibi Ramsar alanları) sunar ve kıyı bölgelerinde iklimi ılımanlaştırır.',
                '<strong>Ekonomik Etkiler:</strong> Türkiye’nin dağlık ve engebeli yapısı akarsulara yüksek hidroelektrik enerji (HES) potansiyeli kazandırır (Atatürk, Keban, Karakaya, Ilısu, Yusufeli barajları). GAP ve KOP gibi projelerle tarımsal sulama ve verim artar. İstanbul ve Çanakkale Boğazları ile limanlar uluslararası deniz ticaretini güçlendirir; deniz, göl ve termal kaynaklar turizm, balıkçılık ve tuz/soda madenciliğini destekler.'
              ]
            },
            {
              heading: '2. Politik Etkiler: Mavi Vatan, Deniz Yetki Alanları ve Sınıraşan Sular',
              paragraphs: [
                'Üç tarafı denizlerle çevrili (8.333 km kıyı uzunluğu) ve iki stratejik boğaza sahip Türkiye için denizler yalnızca coğrafi bir sınır değil; enerji, güvenlik, ticaret ve egemenlik alanı olan <strong>Mavi Vatan</strong>’dır (Karadeniz, Marmara Denizi, Ege Denizi ve Doğu Akdeniz).',
                '<strong>Türkiye’nin 1982 BM Deniz Hukuku Sözleşmesi’ne (BMDHS) Taraf Olmama Nedeni:</strong> Sözleşme, kıyı devletlerine kara sularını 12 deniz miline kadar çıkarma hakkı tanımakta ve adalara ana kara gibi geniş kıta sahanlığı/MEB öngörmektedir. Ege Denizi’nin yarı kapalı ve çok adalı özel coğrafyasında 12 mil uygulaması Ege’yi fiilen tek bir ülkenin iç denizine dönüştürüp Türkiye’nin açık denizlere çıkışını engelleyeceğinden Türkiye BMDHS’ye taraf olmamış, "hakkaniyet" ilkesini savunmuştur.'
              ],
              table: {
                headers: ['Deniz Yetki Alanı', 'Hukuki ve Coğrafi Kapsam'],
                rows: [
                  ['İç Sular', 'Esas hattın kara tarafında kalan koy, körfez, liman, boğaz ve Marmara Denizi; devletin tam egemenliğindedir.'],
                  ['Kara Suları', 'Esas hattan açık denize doğru uzanan egemen deniz kuşağı (Türkiye Karadeniz ve Akdeniz’de 12 mil, Ege’de 6 mil uygular).'],
                  ['Kıta Sahanlığı', 'Kara ülkesinin deniz altındaki doğal uzantısıdır; deniz tabanı ve altındaki petrol, doğal gaz ve madenler üzerinde egemen hak tanır (ilan edilmese de doğuştan vardır).'],
                  ['Münhasır Ekonomik Bölge (MEB)', 'Esas hattan 200 deniz miline kadar ilan edilebilen; su kütlesi, deniz yatağı ve canlı/cansız tüm kaynaklar (balıkçılık, enerji, rüzgâr) üzerinde ekonomik hak tanıyan alandır.']
                ]
              },
              bullets: [
                '<strong>Türkiye–Libya Deniz Yetki Alanları Anlaşması (2019):</strong> Doğu Akdeniz’de Türkiye’nin batı deniz yetki sınırlarını BM nezdinde tescilleyen stratejik deniz antlaşmasıdır.',
                '<strong>Sınıraşan Sular:</strong> Türkiye’de doğup başka ülkeden denize dökülenler (Fırat, Dicle, Çoruh, Aras, Kura) ile başka ülkede doğup Türkiye’den dökülenler (Asi, Meriç). Türkiye "hakça, makul ve optimum kullanım" ilkesini benimser.',
                '<strong>Sınır Oluşturan Sular:</strong> İki ülke arasındaki siyasi sınırı çizen akarsular: <em>Meriç</em> (Yunanistan), <em>Arpaçay & Aras</em> (Ermenistan/Nahçıvan), <em>Mutlu Dere</em> (Bulgaristan), <em>Hezil/Habur</em> (Irak).',
                '<strong>KKTC Su Temin Projesi (Asrın Projesi):</strong> Mersin Anamur Alaköprü Barajı’ndan alınan yıllık 75 milyon m³ tatlı suyun Akdeniz’in 250 m altından askılı boru hattıyla KKTC Geçitköy Barajı’na ulaştırılmasıdır.'
              ]
            },
            {
              heading: '3. Sosyokültürel Etkiler ve Su Kültürü',
              paragraphs: [
                'Anadolu ve Mezopotamya medeniyetleri (Hitit, Urartu, Roma, Selçuklu, Osmanlı) su kaynakları çevresinde yükselmiştir. Türk-İslam medeniyetinde su; vakıf çeşmeleri, sebiller, şadırvanlar, hamamlar ve Mimar Sinan’ın Mağlova Kemeri gibi su mimarisi eserleriyle köklü bir <strong>su kültürü</strong> oluşturmuştur. Günümüzde de su sporları (rafting – Çoruh/Köprüçay, yelken, kürek), kaplıca/sağlık kültürü ve yerel festivaller toplumsal yaşamı besler.'
              ]
            }
          ],
          examTip: 'Sınıraşan su ile sınır oluşturan su farkına dikkat! Meriç hem Bulgaristan’dan gelip Ege’ye döküldüğü için sınıraşan, hem de Türkiye–Yunanistan sınırını çizdiği için sınır oluşturan sudur. Fırat ve Dicle ise sınıraşan sulardır.',
          turkeyExample: 'KKTC Su Temin Projesi (80 km deniz geçişli askılı boru hattı) dünyada türünün ilk örneğidir ve Türkiye’nin stratejik su diplomasisinin sembolüdür.',
          worldExample: 'Nil Nehri Havzası’nda Etiyopya’nın inşa ettiği Büyük Rönesans Barajı ile Mısır ve Sudan arasındaki su paylaşım tartışmaları, sınıraşan suların küresel jeopolitik önemini gösterir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 3.1 — Deniz Yetki Alanları ve Türkiye Akarsuları Eşleştirme',
        matchingDesc: 'Sol sütundaki kavram veya akarsuyu doğru tanım/özellikle eşleştirin.',
        matching: [
          { left: 'Meriç, Arpaçay ve Mutlu Dere', right: 'Sınır oluşturan akarsular' },
          { left: 'Fırat, Dicle, Çoruh, Aras ve Kura', right: 'Türkiye’den doğup yurt dışına dökülen sınıraşan sular' },
          { left: 'Kıta Sahanlığı', right: 'Kara ülkesinin deniz altındaki doğal uzantısı (ilan şartı olmadan doğuştan hak)' },
          { left: 'Münhasır Ekonomik Bölge (MEB)', right: '200 deniz miline kadar canlı-cansız tüm deniz kaynaklarında ekonomik yetki alanı' },
          { left: 'Marmara Denizi ve koy/körfezler', right: 'İç sular (tam ulusal egemenlik alanı)' },
          { left: 'Alaköprü – Geçitköy Boru Hattı', right: 'KKTC Su Temin Projesi (Asrın Projesi)' }
        ],
        tfTitle: 'Etkinlik 3.2 — Su Kaynakları ve Mavi Vatan Doğru / Yanlış',
        trueFalse: [
          { statement: 'Yeryüzündeki tatlı su kaynaklarının en büyük bölümünü akarsular ve göller oluşturur.', answer: false, explanation: 'Yanlış. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, yalnızca %1,2’si yüzey tatlı sularındadır.' },
          { statement: 'Türkiye, Ege Denizi’nin özel coğrafi konumu nedeniyle 1982 BM Deniz Hukuku Sözleşmesi’ne taraf olmamıştır.', answer: true, explanation: 'Doğru. 12 mil kara suyu kuralı Ege’de Türkiye’nin açık denizlere çıkışını engelleyeceği için taraf olunmamıştır.' },
          { statement: 'Asi Nehri Türkiye’de doğar ve Suriye üzerinden Akdeniz’e dökülür.', answer: false, explanation: 'Yanlış. Asi Nehri Lübnan’da doğar, Suriye’den geçerek Hatay’dan (Türkiye) Akdeniz’e dökülür.' },
          { statement: 'Kıta sahanlığı hakları bir kıyı devleti için ilan edilmese dahi doğal uzantı gereği baştan itibaren mevcuttur.', answer: true, explanation: 'Doğru. MEB ilan gerektirirken kıta sahanlığı doğal uzantıdan doğan asli bir haktır.' },
          { statement: 'Su güvenliği aynı zamanda gıda güvenliği, enerji arzı ve ulusal bağımsızlık meselesidir.', answer: true, explanation: 'Doğru. Tarım, hidroelektrik ve içme suyu stratejik ulusal güvenlik unsurlarıdır.' }
        ],
        openQuestions: [
          {
            question: 'Türkiye’nin 1982 Birleşmiş Milletler Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi gerekçesi nedir?',
            modelAnswer: 'Ege Denizi yarı kapalı ve çok sayıda adanın bulunduğu özel bir denizdir. BMDHS’nin kara sularını 12 mile çıkaran ve adalara ana kara gibi kıta sahanlığı/MEB tanıyan genel hükümleri Ege’ye uygulandığında Türkiye’nin açık denizlere erişimi, seyrüsefer serbestisi ve deniz yetki alanları ağır biçimde kısıtlanır. Bu nedenle Türkiye özel durumlarda hakkaniyet ilkesini savunur.'
          },
          {
            question: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerine birer somut örnek veriniz.',
            modelAnswer: 'Çevresel: Kızılırmak Deltası ve Manyas Kuş Gölü’nün göçmen kuşlar için biyoçeşitlilik sağlaması. Ekonomik: Fırat üzerindeki Atatürk Barajı’nın hem HES enerjisi hem GAP sulaması sağlaması. Politik: Mavi Vatan kapsamında Türkiye–Libya Deniz Yetki Alanları Anlaşması ve KKTC Su Temin Projesi. Sosyokültürel: Osmanlı vakıf çeşmeleri, sebilleri ve Çoruh Nehri rafting/turizm kültürü.'
          }
        ],
        performanceTask: {
          title: '3. Ünite Performans Görevi — Türkiye’den Bir Su Kaynağının Değişim ve Yönetim Raporu',
          description: 'Türkiye’deki bir deniz, göl veya akarsuyu (ör. Beyşehir Gölü, Fırat Nehri, Tuz Gölü, Eğirdir Gölü veya Karadeniz) seçerek son 30 yıldaki kullanım biçimlerini, karşılaştığı sorunları ve sürdürülebilir yönetim önerilerini harita/grafiklerle raporlaştırınız.',
          rubric: [
            { criterion: 'Bilgi ve Veri Toplama', excellent: 'DSİ, MGM, uydu görselleri ve akademik verilerle zaman içi değişim belgelenmiş.', good: 'Yeterli genel veri toplanmış.', needsWork: 'Güncel veri ve kaynak eksik.' },
            { criterion: 'Çok Boyutlu Sorgulama', excellent: 'Çevresel, ekonomik, politik ve sosyokültürel etkilerin tamamı ilişkilendirilmiş.', good: 'En az 2–3 boyut ele alınmış.', needsWork: 'Tek boyutlu anlatım yapılmış.' },
            { criterion: 'Sürdürülebilir Yönetim Önerisi', excellent: 'Somut, uygulanabilir ve tasarruf odaklı eylem planı hazırlanmış.', good: 'Genel önlemler sıralanmış.', needsWork: 'Öneri bölümü zayıf.' },
            { criterion: 'Sunum ve Görselleştirme', excellent: 'Harita, grafik ve kaynakça düzenli ve etkileyici.', good: 'Anlaşılır sunum yapılmış.', needsWork: 'Görsel destek yok.' }
          ]
        }
      },
      glossary: [
        { term: 'Mavi Vatan', def: 'Türkiye’nin Karadeniz, Marmara, Ege ve Doğu Akdeniz’deki kara suları, kıta sahanlığı ve münhasır ekonomik bölge haklarının bütününü ifade eden deniz yetki alanı doktrini.' },
        { term: 'Münhasır Ekonomik Bölge (MEB)', def: 'Kıyı devletine esas hattan 200 deniz miline kadar deniz suyu, tabanı ve altındaki canlı/cansız kaynaklar üzerinde ekonomik egemenlik tanıyan ilan edilmiş alan.' },
        { term: 'Kıta Sahanlığı', def: 'Kara kütlesinin deniz altında devam eden doğal uzantısı ve deniz tabanı/altı kaynakları üzerindeki hak alanı.' },
        { term: 'Sınıraşan Sular', def: 'Bir ülkede doğup başka bir ülke sınırından geçerek denize veya göle ulaşan akarsular (Fırat, Dicle, Çoruh, Aras, Asi, Meriç).' },
        { term: 'Sınır Oluşturan Sular', def: 'İki devlet arasındaki siyasi sınırı çizen akarsular (Meriç, Arpaçay, Mutlu Dere).' }
      ]
    }
  );
})();
