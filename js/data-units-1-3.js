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
        'Mekânsal sorunların (obruk oluşumu, yanlış arazi kullanımı, kuraklık, taşkın) çözümünde coğrafya biliminin dağılış, bağlantı ve nedensellik ilkeleriyle sunduğu bilimsel katkıları; Iğdır, Bursa Ovası, Kerç Boğazı ve Sünger Şehir örnekleriyle yapılandırır.',
      keywords: ['Bağlantı', 'Bilimsel yaklaşım', 'Dağılış', 'Mekânsal sorunlar', 'Nedensellik', 'Obruk', 'Sünger şehir', 'Arazi planlaması'],
      values: ['D3. Çalışkanlık', 'SDB2.3 Sosyal Farkındalık', 'SDB3.3 Sorumlu Karar Verme'],
      skills: ['KB2.13 Yapılandırma', 'SBAB7 Mekânsal Düşünme', 'KB3.3 Eleştirel Düşünme'],
      topics: [
        {
          id: 'u1-t1',
          code: 'COĞ.11.1.1',
          title: 'Mekânsal Sorunlar Karşısında Coğrafya Bilimi',
          in2Hour: true,
          pages: 's. 14–25',
          outcome: 'Mekânsal sorunların çözümünde coğrafya biliminin katkılarını yapılandırabilme.',
          processSteps: [
            'Coğrafya biliminin mekânsal sorunların çözümüne sunduğu katkıları inceleyerek nedensel veya mantıksal ilişkiler ortaya koyar.',
            'Coğrafya biliminin mekânsal sorunların çözümüne sunduğu katkılarla ilgili elde ettiği bilgileri uyumlu bir bütün hâline getirir.'
          ],
          homeworkTask: 'Yaşadığınız mahalle veya ilçede gözlemlediğiniz bir mekânsal sorunu (taşkın, trafik, ısı adası, tarım alanı kaybı vb.) seçiniz; dağılış, nedensellik ve bağlantı ilkelerine göre 1 sayfalık çözüm notu ve basit kroki hazırlayınız.',
          sections: [
            {
              heading: '1. Mekânsal Sorun Nedir ve Coğrafyanın İlkeleri (s. 14–16)',
              paragraphs: [
                'İnsan ile doğal çevre arasındaki dengesiz etkileşim sonucunda belirli bir coğrafi alanda ortaya çıkan, dağılış gösteren ve başka mekânları da etkileyen problemlere <strong>mekânsal sorun</strong> denir. Plansız kentleşme, verimli tarım arazilerinin yerleşmeye açılması, dere yataklarına yapılaşma, hava-su-toprak kirliliği, trafik yoğunluğu, kuraklık ve kıyı tahribatı başlıca mekânsal sorunlardır.',
                'Bu sorunlar tek bir noktayla sınırlı kalmaz; örneğin bir akarsuyun yukarı çığırındaki sanayi kirliliği, yüzlerce kilometre aşağıdaki tarım ovalarını ve delta ekosistemini etkiler. Coğrafya bilimi bu çok boyutlu yapıyı üç temel ilkeyle bütüncül olarak çözümler.'
              ],
              bullets: [
                '<strong>Dağılış İlkesi (Nerede?):</strong> Sorunun hangi alanlarda yoğunlaştığını haritalayarak risk bölgelerini somutlaştırır.',
                '<strong>Nedensellik İlkesi (Neden ve Nasıl?):</strong> Sorunun doğal (eğim, iklim, zemin) ve beşerî (göç, yanlış planlama) sebepleri ile sonuçlarını ortaya koyar.',
                '<strong>Bağlantı / Karşılıklı İlgi İlkesi (Ne ile İlişkili?):</strong> Sorunun diğer doğal ve beşerî sistemlerle etkileşimini bütüncül biçimde analiz eder.'
              ]
            },
            {
              heading: '2. Coğrafyanın Alt Dalları ve Mekânsal Sorun Eşleştirmesi (s. 15)',
              paragraphs: [
                'Coğrafya, fiziki ve beşerî alt dallarıyla her mekânsal soruna özelleşmiş çözümler üretirken jeoloji, çevre mühendisliği, şehir ve bölge planlama, sosyoloji ve ekonomi gibi disiplinlerle iş birliği yapar.'
              ],
              table: {
                headers: ['Mekânsal Sorun', 'İlgili Coğrafya Alt Dalı', 'Coğrafi Çözüm Katkısı'],
                rows: [
                  ['Heyelan, kaya düşmesi, obruk ve yanlış zemin seçimi', 'Jeomorfoloji / Afetler Coğrafyası', 'Eğim, litoloji, karstlaşma ve duyarlılık haritalarıyla güvenli yerleşim belirleme'],
                  ['Kentsel ısı adası, kuraklık, hava kirliliği', 'Klimatoloji', 'Rüzgâr koridorları, yeşil kuşak planlaması ve iklim uyumlu yapılaşma'],
                  ['Taşkın, göl kuruması, yer altı suyu azalması', 'Hidrografya', 'Havza bazlı su yönetimi ve taşkın yataklarının yapılaşmaya kapatılması'],
                  ['Tarım arazilerinin amaç dışı kullanımı, erozyon', 'Toprak Coğrafyası / Tarım Coğrafyası', 'Arazi yetenek sınıflandırması (I–VIII. sınıf) ve erozyon önleme'],
                  ['Çarpık kentleşme, altyapı yetersizliği, trafik', 'Yerleşme & Nüfus Coğrafyası', 'Nüfus projeksiyonları, dengeli kentsel gelişim ve ulaşım koridoru tasarımı'],
                  ['Sanayi kaynaklı kirlilik ve dengesiz kalkınma', 'Ekonomik Coğrafya', 'OSB’lerin hâkim rüzgâr yönü ve su kaynaklarına göre yer seçimi']
                ]
              }
            },
            {
              heading: '3. Güncel Haber Analizi: Konya–Karapınar Obrukları (s. 17)',
              paragraphs: [
                'Konya Kapalı Havzası ve özellikle Karapınar çevresinde son yıllarda sayıları hızla artan obruklar, doğal karstik kayaç yapısının (kireçtaşı) aşırı ve kontrolsüz beşerî su çekimiyle birleşerek nasıl bir mekânsal riske dönüştüğünü gösteren çarpıcı bir güncel vaka örneğidir.',
                'Coğrafya bilimi bu sorunda yalnızca jeolojik çöküşü incelemez; iklim (yarı kurak yağış yetersizliği), hidrografya (yer altı su tablasının düşmesi), tarım (çok su isteyen mısır/yonca ekimi) ve yerleşme (tarım işçileri ile köylerin risk haritalaması) verilerini birleştirir.'
              ],
              bullets: [
                '<strong>Doğal Tetikleyiciler:</strong> Çözünebilir karbonatlı kayaçlar ve yer altı boşlukları.',
                '<strong>Beşerî Tetikleyiciler:</strong> Ruhsatsız kuyulardan aşırı su çekimi ve iklime uygun olmayan ürün deseni.',
                '<strong>Çözüm Önerisi:</strong> Tarımda basınçlı damla sulamaya geçiş, az su isteyen ürün teşviki, sürekli uydu/InSAR zemin çökmesi izlemesi ve riskli alanların yapılaşmaya kapatılması.'
              ]
            },
            {
              heading: '4. Vaka İncelemeleri: Iğdır Ovası, Bursa Ovası ve Kerç Boğazı (s. 18–20)',
              paragraphs: [
                'Coğrafi bakış açısı farklı ölçeklerdeki mekânsal kararları ve sonuçlarını karşılaştırmalı olarak değerlendirmeyi sağlar. Aşağıdaki üç örnek yerel, bölgesel ve uluslararası düzeyde coğrafya biliminin katkısını ortaya koyar.'
              ],
              table: {
                headers: ['Vaka Örneği', 'Mekânsal Sorun / Özellik', 'Coğrafi Analiz ve Planlama Katkısı'],
                rows: [
                  ['Iğdır Ovası (Mikroklima & Tarım)', 'Doğu Anadolu’nun yüksek çevresine rağmen çukur konumu ve fön etkisiyle mikroklima oluşturur; plansız yapılaşma ve tuzlanma riski vardır.', 'İklim ve toprak haritalarıyla pamuk/kayısı gibi yüksek gelirli tarım alanlarının korunması ve drenaj planlaması yapılır.'],
                  ['Bursa Ovası (Yanlış Arazi Kullanımı)', 'I. sınıf verimli alüvyal tarım topraklarının hızlı sanayileşme ve konut baskısıyla kaybı.', 'Arazi yetenek sınıflandırması ile "Büyük Ova Koruma Alanı" ilan edilerek yerleşmenin verimsiz yamaçlara yönlendirilmesi sağlanır.'],
                  ['Kerç Boğazı (Ulaşım & Jeopolitik)', 'Karadeniz ile Azak Denizi’ni bağlayan sığ su yolu; köprü yapımı, akıntı, fırtına ve çevresel/siyasi etkiler barındırır.', 'Deniz tabanı jeomorfolojisi, ekolojik göç yolları ve ulaşım coğrafyası birlikte değerlendirilerek risk analizi üretilir.']
                ]
              }
            },
            {
              heading: '5. Kuraklık ve Sünger Şehirler (s. 21–23)',
              paragraphs: [
                'Hızlı şehirleşme sonucu asfalt ve beton yüzeylerin artması yağmur suyunun toprağa sızmasını engeller; bu durum aynı şehirde hem <strong>şiddetli taşkınlara</strong> hem de <strong>kuraklık döneminde yer altı suyunun beslenememesine</strong> yol açar. Çözüm olarak geliştirilen <strong>Sünger Şehir (Sponge City)</strong> yaklaşımı, kentlerin suyu hızla kanalizasyona atmak yerine emmesini, depolamasını, filtrelemesini ve gerektiğinde yeniden kullanmasını hedefler.'
              ],
              bullets: [
                '<strong>Geçirimli Yüzeyler:</strong> Kaldırım ve otoparklarda suyu toprağa geçiren gözenekli kaplamalar.',
                '<strong>Yağmur Bahçeleri & Yeşil Çatılar:</strong> Yüzey akışını yavaşlatıp kentsel ısı adası etkisini azaltan bitkisel alanlar.',
                '<strong>Yer Altı Sarnıçları & Yağmur Suyu Hasadı:</strong> Depolanan yağmur suyunun park sulama ve temizlikte değerlendirilmesi.',
                '<strong>Küresel ve Ulusal Uygulamalar:</strong> Kopenhag’daki sel parkları, Çin’in sünger şehir pilot kentleri ve Türkiye’de İstanbul, İzmir, Gaziantep ve Ankara’da yağmur suyu hasadı uygulamaları.'
              ]
            },
            {
              heading: '6. Bilimsel Yaklaşım ve Disiplinler Arası Uygulamalar (s. 23–28)',
              paragraphs: [
                'Mekânsal sorunların çözümünde tek bir bilimin bakış açısı yeterli değildir. Coğrafya; uzaktan algılama, uydu görüntüleri, saha gözlemi ve CBS verilerini ortak bir düzlemde buluşturarak sürdürülebilir politikalar üretir. Kitabın ölçme bölümünde yer alan <strong>Mumbai</strong> (hızlı kentleşme ve muson taşkını), <strong>atık yönetimi</strong> (döngüsel ekonomi ve depolama alanı yer seçimi) ve <strong>Gaziantep TARM CBS</strong> (akıllı tarım ve arazi izleme) örnekleri bu bütüncül yaklaşımı somutlaştırır.'
              ]
            }
          ],
          examTip: 'Sınavlarda coğrafyanın diğer bilimlerden en belirgin farkı sorulursa mutlaka "dağılış ilkesi" ve "doğal–beşerî unsurlar arasında mekânsal bağlantı kurması" vurgulanmalıdır. Sünger şehirler ise hem taşkın hem kuraklıkla aynı anda mücadele eden uyum örneğidir.',
          turkeyExample: 'Bursa Ovası ve Iğdır Ovası’nda tarım topraklarının korunması ile Gaziantep’te TARM destekli CBS uygulamaları ve Konya Karapınar’daki obruk risk izlemesi Türkiye’den güçlü mekânsal çözüm örnekleridir.',
          worldExample: 'Mumbai’nin muson yağışlarında yaşadığı kentsel taşkın sorunlarına karşı kıyı mangrovlarının korunması ve Kopenhag’ın Sünger Şehir park tasarımı küresel ölçekte coğrafi planlamanın önemini gösterir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 1.1 — Mekânsal Sorun ile Coğrafya Alt Dalını Eşleştir (s. 15)',
        matchingDesc: 'Sol sütundaki mekânsal soruna tıklayın, ardından çözümünde birincil rol oynayan coğrafya alt dalını seçin.',
        matching: [
          { left: 'Dere yataklarına kurulan mahallelerde ani sel ve taşkınlar', right: 'Hidrografya' },
          { left: 'Yoğun betonlaşma sonucu şehir merkezinde gece sıcaklıklarının artması', right: 'Klimatoloji' },
          { left: 'Karapınar çevresinde karstik zeminde oluşan obruklar ve heyelanlar', right: 'Jeomorfoloji' },
          { left: 'Bursa ve Iğdır ovalarının konut ve sanayiye dönüştürülmesi', right: 'Toprak ve Tarım Coğrafyası' },
          { left: 'Mumbai ve hızlı göç alan kentlerde altyapısız konut alanları', right: 'Yerleşme ve Nüfus Coğrafyası' },
          { left: 'Fabrika bacalarının hâkim rüzgâr yönünde yerleşimlere duman taşıması', right: 'Ekonomik Coğrafya' }
        ],
        tfTitle: 'Etkinlik 1.2 — Doğru / Yanlış Değerlendirmesi',
        trueFalse: [
          { statement: 'Coğrafya bilimi mekânsal sorunları yalnızca fiziki çevre faktörleriyle açıklar; insan etkisini incelemez.', answer: false, explanation: 'Yanlış. Coğrafya doğal ve beşerî sistemler arasındaki karşılıklı etkileşimi bütüncül inceler.' },
          { statement: 'Dağılış ilkesi, coğrafya bilimini diğer bilimlerden ayıran ve mekânsal sorunların yerini haritalayan temel ilkedir.', answer: true, explanation: 'Doğru. "Nerede?" sorusuna haritalarla yanıt veren dağılış ilkesi coğrafyaya özgüdür.' },
          { statement: 'Bir akarsuyun yukarı havzasında yapılan yanlış madencilik yalnızca o ilçeyi etkiler, aşağı havzaya yansımaz.', answer: false, explanation: 'Yanlış. Bağlantı ilkesi gereği yukarı havzadaki kirlilik tüm akarsu havzasına ve kıyıya taşınır.' },
          { statement: 'Sünger şehir uygulamaları hem ani sel taşkınlarını azaltır hem de yer altı suyunun beslenmesine katkı sağlar.', answer: true, explanation: 'Doğru. Geçirimli yüzeyler ve yağmur bahçeleri suyu depolayarak iki soruna aynı anda çözüm sunar.' },
          { statement: 'Coğrafyacılar mekânsal sorunların çözümünde şehir plancıları, çevre mühendisleri ve jeologlarla disiplinler arası çalışır.', answer: true, explanation: 'Doğru. Çok boyutlu mekânsal sorunlar disiplinler arası iş birliği gerektirir.' }
        ],
        openQuestions: [
          {
            question: 'Yaşadığınız çevrede gözlemlediğiniz bir mekânsal sorunu seçerek bu sorunun çözümünde coğrafyanın dağılış, nedensellik ve bağlantı ilkelerinin nasıl kullanılacağını açıklayınız.',
            modelAnswer: 'Örnek (Kentsel Sel): Dağılış ilkesiyle su baskını yaşanan çukur alanlar ve dere yatakları haritalanır. Nedensellik ilkesiyle geçirimsiz asfalt yüzey artışı ve sağanak yağış arasındaki ilişki belirlenir. Bağlantı ilkesiyle üst yamaçlardaki orman tahribatının aşağı mahallelerdeki sel şiddetini nasıl artırdığı analiz edilip sünger şehir çözümleri geliştirilir.'
          },
          {
            question: 'Konya–Karapınar’daki obruk oluşumunu ve Bursa Ovası’ndaki arazi kaybını doğal ve beşerî etkenlerin etkileşimi açısından karşılaştırınız.',
            modelAnswer: 'Karapınar’da çözünebilir kireçtaşı yapısı doğal zemini hazırlarken aşırı yer altı suyu çekimi ve yanlış ürün deseni süreci hızlandırmaktadır. Bursa Ovası’nda ise verimli alüvyal zemin bir doğal zenginlikken plansız sanayi ve konut baskısı gıda güvencesini ve deprem güvenliğini tehdit eden beşerî sorundur.'
          },
          {
            question: 'Sünger şehir yaklaşımının kuraklıkla mücadeledeki rolünü üç somut tasarımla açıklayınız.',
            modelAnswer: '1) Geçirimli kaldırım/otopark yüzeyleri yağmurun yer altı sularına sızmasını sağlar. 2) Yeşil çatılar ve yağmur bahçeleri buharlaşmayı ve ısı adasını düşürür. 3) Yer altı sarnıçlarıyla yağmur suyu hasadı yapılarak kurak mevsimde yeşil alan sulaması karşılanır.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 1.1 — Mekânsal Sorun Analiz Formu (s. 22–23)',
          description: 'Aşağıdaki alanları doldurarak kendi seçtiğiniz bir mekânsal sorunu coğrafi ilkelerle analiz ediniz (yanıtlarınız tarayıcıda otomatik saklanır).',
          fields: [
            { id: 'u1-ws-sorun', label: '1. İncelediğim Mekânsal Sorun ve Konumu (Dağılış)', placeholder: 'Örn. İlçemizdeki dere yatağı çevresinde yaşanan su baskınları...' },
            { id: 'u1-ws-neden', label: '2. Doğal ve Beşerî Nedenler (Nedensellik)', placeholder: 'Sağanak yağış, eğim, geçirimsiz beton yüzeylerin artışı...' },
            { id: 'u1-ws-bag', label: '3. Diğer Sistemlerle İlişkisi (Bağlantı)', placeholder: 'Ulaşımın aksaması, tarım alanlarının ve halk sağlığının etkilenmesi...' },
            { id: 'u1-ws-cozum', label: '4. Sünger Şehir / Disiplinler Arası Çözüm Önerilerim', placeholder: 'Yağmur bahçeleri, dere yatağı ıslahı, yeşil koridor planlaması...' }
          ]
        },
        performanceTask: {
          title: '1. Ünite Performans Görevi — Mekânsal Sorun Çözüm Raporu (s. 24–25)',
          description: 'Bir belgesel, bilimsel makale veya güncel saha haberinden yola çıkarak Türkiye’deki bir mekânsal sorunu (obruklar, Tuz Gölü’nün çekilmesi, Bursa Ovası arazi kaybı, Mumbai benzeri kentsel taşkın veya kentsel ısı adası) seçiniz ve coğrafya biliminin çözüm katkılarını içeren yapılandırılmış bir rapor hazırlayınız.',
          rubric: [
            { criterion: 'Bilgi Toplama', excellent: 'En az 3 güvenilir bilimsel/resmî kaynaktan güncel veri ve harita toplanmış.', good: '2 kaynaktan yeterli veri toplanmış.', needsWork: 'Tek ve yüzeysel kaynak kullanılmış.' },
            { criterion: 'Coğrafi İlkelerle Analiz', excellent: 'Dağılış, nedensellik ve bağlantı ilkeleri eksiksiz ve mantıksal bütünlükle kurulmuş.', good: 'İlkelerin çoğu doğru ilişkilendirilmiş.', needsWork: 'İlkeler yalnızca tanımlanmış, soruna uyarlanmamış.' },
            { criterion: 'Çözüm Önerilerinin Özgünlüğü', excellent: 'Uygulanabilir, sürdürülebilir ve disiplinler arası çözüm adımları geliştirilmiş.', good: 'Genel geçer doğru çözümler sunulmuş.', needsWork: 'Çözüm önerileri eksik veya ilgisiz.' },
            { criterion: 'Rapor Düzeni ve Sunum', excellent: 'Görsel, tablo, kaynakça ve dil bilgisi kuralları eksiksiz.', good: 'Düzenli ancak görsel/kaynakça kısmen eksik.', needsWork: 'Dağınık ve kaynaksız.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme ve Kontrol Listesi (s. 25)',
          items: [
            'Mekânsal sorun ile coğrafyanın ilgili alt dalını doğru eşleştirebiliyorum.',
            'Bir sorunu dağılış, nedensellik ve bağlantı ilkeleriyle açıklayabiliyorum.',
            'Obruk, yanlış arazi kullanımı ve kuraklık sorunlarında insan etkisini ayırt edebiliyorum.',
            'Sünger şehir tasarımının taşkın ve kuraklığa etkisini örneklerle sunabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Sorun', def: 'Doğal çevre ile insan faaliyetleri arasındaki dengesizlikten kaynaklanan, belirli bir coğrafi dağılış gösteren ve planlama gerektiren problem.' },
        { term: 'Dağılış İlkesi', def: 'Coğrafi olay ve sorunların yeryüzünde nerede, hangi yoğunlukta bulunduğunu harita üzerinde ortaya koyan temel coğrafya ilkesi.' },
        { term: 'Bağlantı (Karşılıklı İlgi) İlkesi', def: 'Bir mekândaki olayların diğer doğal ve beşerî unsurlarla olan çok yönlü etkileşimini inceleyen ilke.' },
        { term: 'Obruk', def: 'Çözünebilir kireçtaşı tabakalarındaki yer altı boşluklarının tavanının çökmesiyle oluşan derin karstik çukurluk.' },
        { term: 'Sünger Şehir', def: 'Yağmur suyunu kanalizasyona atmak yerine geçirimli yüzeyler ve yeşil altyapıyla emip depolayarak sel ve kuraklıkla mücadele eden kent modeli.' },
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
        'Zeugma Çingene Kızı Mozaiği analojisiyle raster/piksel mantığını, Web CBS mimarisini, Göksu Havzası 2000–2020 değişimini, 5 aşamalı çözümleme zincirini (Hatay depremi, Marmaris yangını) ve TKGM KML + MTA katman çakıştırmasını öğretir.',
      keywords: ['Web CBS', 'Bulut bilişim', 'Katman', 'Raster/Piksel', 'Öz nitelik tablosu', 'Detay', 'KML', 'Sorgulama', 'Genelleme', 'Mahremiyet'],
      values: ['D8. Mahremiyet', 'D7. Estetik', 'D3. Çalışkanlık'],
      skills: ['SBAB10 Harita', 'OB2 Dijital Okuryazarlık', 'OB7 Veri Okuryazarlığı', 'BTYAB4 Dijital Ürün Geliştirme'],
      topics: [
        {
          id: 'u2-t1',
          code: 'COĞ.11.2.1',
          title: 'Web Tabanlı CBS Uygulamaları',
          in2Hour: true,
          pages: 's. 30–46',
          outcome: 'Web tabanlı CBS aracılığı ile harita uygulamaları yapabilme (harita okuma, çözümleme, çıkarım yapma ve harita oluşturma).',
          processSteps: [
            'Web tabanlı CBS uygulamasını kullanarak harita okur.',
            'Web tabanlı CBS uygulamasını kullanarak harita çözümler.',
            'Web tabanlı CBS uygulamasını kullanarak haritadan çıkarım yapar.',
            'Web tabanlı CBS uygulamasını kullanarak harita oluşturur.'
          ],
          homeworkTask: 'TUCBS (atlas.gov.tr) veya TÜİK verilerinden yararlanarak yaşadığınız ilin nüfus yoğunluğu ya da afet riski üzerine 4 aşamalı (veri, altlık, semboloji, çıkarım) mini bir Web CBS harita tasarım planı yazınız.',
          sections: [
            {
              heading: '1. Zeugma Çingene Kızı Mozaiği Analojisi ve Piksel Mantığı (s. 32–33)',
              paragraphs: [
                'Gaziantep Zeugma’daki dünyaca ünlü <strong>Çingene Kızı Mozaiği</strong>, binlerce küçük renkli taş parçasının (tessera) bir araya gelmesiyle anlamlı bir bütüne dönüşür. Uydu görüntülerinde ve <strong>raster CBS verilerinde</strong> de her bir küçük kare (<strong>piksel</strong>) tıpkı bir mozaik taşı gibi renk, yükseklik, sıcaklık veya arazi örtüsü bilgisi taşır.',
                'Tek bir taşa çok yaklaştığınızda yalnızca rengini görürsünüz; ancak binlercesini doğru ölçek ve katmanla birleştirdiğinizde bütün coğrafi resmi (ör. bir havzadaki 20 yıllık değişimi) okuyabilirsiniz. Piksellerin küçülmesi mekânsal çözünürlüğün artmasını sağlar.'
              ]
            },
            {
              heading: '2. Web Tabanlı CBS Mimarisi ve Uygulama Matrisi (s. 33–36)',
              paragraphs: [
                'Web Tabanlı CBS (Web GIS), mekânsal verilerin ağır masaüstü programları kurulmadan bulut bilişim sunucularından internet tarayıcısı aracılığıyla bilgisayar, tablet, telefon ve akıllı tahtalarda görüntülenmesini, sorgulanmasını ve paylaşılmasını sağlar.'
              ],
              table: {
                headers: ['Bileşen / Kavram', 'Tanım ve İşlev', 'Harita / Veri Örneği'],
                rows: [
                  ['Katman (Layer)', 'Aynı temadaki mekânsal verileri gruplayan açılıp kapatılabilir düzlem', 'Akarsular, il sınırları, MTA fay hatları, TKGM parselleri'],
                  ['Nokta (Point)', 'Tek X–Y koordinatıyla temsil edilen konumsal unsur', 'Okul, hastane, meteoroloji istasyonu, maden ocağı'],
                  ['Çizgi (Line)', 'Ardışık koordinatlarla uzunluk gösteren doğrusal unsur', 'Kızılırmak, Çöçelli kara yolu, boru hattı, fay hattı'],
                  ['Alan (Poligon)', 'Kapalı sınırla yüz ölçümü oluşturan alansal unsur', '81 il sınırı, İBBS bölgeleri, Göksu Deltası, orman alanı'],
                  ['Öz Nitelik Tablosu', 'Her detayın nüfus, alan, rakım, tarih gibi bilgilerini tutan tablo', 'İl adı, hanehalkı büyüklüğü, yağış ortalaması'],
                  ['Sorgulama & Semboloji', 'Öz nitelik değerine göre filtreleme ve renk/boyut ile gösterim', 'Koroplet haritada "Nüfusu > 2 milyon" filtresi'],
                  ['Genelleme', 'Ölçek küçüldükçe haritanın okunabilir kalması için sadeleştirme', 'Küçük ölçekte kıyı girintilerinin yumuşatılması']
                ]
              }
            },
            {
              heading: '3. Göksu Havzası 2000–2020 Arazi Değişimi Analizi (s. 37–38)',
              paragraphs: [
                'Farklı yıllara ait uydu görüntüleri Web CBS’de çakıştırıldığında zamansal değişim somut biçimde ölçülebilir. Akdeniz’deki <strong>Göksu Havzası ve Deltası’nın 2000–2020</strong> dönemi karşılaştırıldığında tarım, sera, kentleşme ve sulak alan sınırlarındaki kaymalar açıkça görülür.'
              ],
              table: {
                headers: ['Arazi Kullanım Sınıfı', '2000–2020 Değişim Eğilimi', 'Coğrafi Sonuç ve Risk'],
                rows: [
                  ['Örtü Altı (Sera) & Yoğun Tarım', 'Belirgin artış', 'Su ve kimyasal gübre talebinin yükselmesi'],
                  ['Sulak Alan ve Sazlıklar', 'Daralma ve parçalanma', 'Göçmen kuş habitatı ve biyoçeşitlilikte baskı'],
                  ['Kentsel ve İkincil Konut Alanı', 'Kıyı şeridinde genişleme', 'Delta toprağı kaybı ve taşkın hassasiyeti'],
                  ['Doğal Kıyı Kumulları', 'Yer yer azalma', 'Kıyı erozyonu ve tuzlu su girişimi riski']
                ]
              }
            },
            {
              heading: '4. Beş Aşamalı Çözümleme Zinciri: Hatay Depremi ve Marmaris Yangını (s. 39)',
              paragraphs: [
                'Web CBS ile afet ve çevre analizinde izlenen 5 aşamalı çözümleme zinciri, ham veriyi karar destek bilgisine dönüştürür:'
              ],
              bullets: [
                '<strong>1. Veri Toplama ve Doğrulama:</strong> Uydu görüntüleri, AFAD sismik kayıtları, MGM meteoroloji ve TUCBS verileri.',
                '<strong>2. Katmanlaştırma ve Görselleştirme:</strong> Fay hatları, hasar tespiti, eğim ve yol ağı katmanlarının üst üste bindirilmesi.',
                '<strong>3. Mekânsal Sorgulama ve Çakıştırma:</strong> Etkilenen yerleşmelerin ve ulaşım kesintilerinin sayısal olarak saptanması.',
                '<strong>4. Desen ve Neden-Sonuç Çıkarımı:</strong> <em>Hatay Depremi’nde</em> alüvyal ova zemini ile yapı hasarı ilişkisi; <em>Marmaris Orman Yangını’nda</em> eğim, rüzgâr yönü ve kızılçam örtüsüyle yayılma hızı analizi.',
                '<strong>5. Karar Üretme ve Harita Paylaşımı:</strong> Güvenli toplanma alanı, tahliye rotası ve yeniden ağaçlandırma haritalarının oluşturulması.'
              ]
            },
            {
              heading: '5. Uygulama Örneği: Çöçelli Kara Yolu TKGM KML + MTA Çakıştırma ve Mahremiyet (s. 40–46)',
              paragraphs: [
                'Bir kara yolu güzergâhı planlanırken (ör. <strong>Çöçelli kara yolu</strong> çalışması) Tapu ve Kadastro Genel Müdürlüğü (<strong>TKGM</strong>) parsel verileri <strong>KML</strong> biçiminde Web CBS ortamına aktarılır ve Maden Tetkik ve Arama Genel Müdürlüğü’nün (<strong>MTA</strong>) diri fay ile jeoloji haritalarıyla çakıştırılır. Böylece kamulaştırma maliyeti, heyelan riski ve deprem güvenliği tek ekranda değerlendirilir.',
                '<strong>Mekânsal Veri Mahremiyeti (D8):</strong> Konum verileri bireylerin ev adresi ve sağlık bilgilerini açığa çıkarabilir. Web CBS paylaşımlarında kişisel veriler izinsiz yayımlanmamalı, anonimleştirilmelidir. Ayrıca TÜİK’in <strong>ortalama hanehalkı büyüklüğü</strong> verileri İBBS Düzey 3 (81 il) poligonlarıyla birleştirilerek koroplet tematik haritalar üretilir.'
              ]
            }
          ],
          examTip: 'Raster (piksel tabanlı — Zeugma mozaiği benzetmesi, uydu görüntüsü) ile Vektör (Nokta–Çizgi–Poligon) veri farkı ve KML dosyalarının katman çakıştırma işlevi sıkça sorulur. Bir şehrin koordinatı mekânsal veri, hanehalkı büyüklüğü ise öz nitelik verisidir.',
          turkeyExample: 'TUCBS (atlas.gov.tr), TKGM Parsel Sorgu (KML), MTA Yerbilimleri Harita Görüntüleyici ve TÜİK İBBS verileri Türkiye’deki resmî Web CBS ekosistemini oluşturur.',
          worldExample: 'Avrupa Birliği’nin Copernicus uydu programı ve ArcGIS Living Atlas (Yaşayan Atlas) platformu küresel ölçekte ücretsiz zamansal uydu verisi sunar.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 2.1 — Web CBS Detay Türü ve Kavram Eşleştirme',
        matchingDesc: 'Coğrafi veri örneğini doğru Web CBS kavramı veya geometri türüyle eşleştirin.',
        matching: [
          { left: 'Kızılırmak Nehri ve Çöçelli kara yolu güzergâhı', right: 'Çizgi (Line) Detayı' },
          { left: 'Türkiye’nin 81 il sınırı ve Göksu Deltası', right: 'Alan (Poligon) Detayı' },
          { left: 'Okul, hastane ve deprem ölçüm istasyonu konumları', right: 'Nokta (Point) Detayı' },
          { left: 'İllerin ortalama hanehalkı büyüklüğü sütunu', right: 'Öz Nitelik Tablosu' },
          { left: 'Uydu görüntüsündeki her bir renkli/değerli küçük kare', right: 'Piksel (Raster Veri)' },
          { left: 'TKGM parsel dosyasının MTA fay haritası üstüne eklenmesi', right: 'KML Katman Çakıştırma' }
        ],
        tfTitle: 'Etkinlik 2.2 — Web CBS 12 Maddelik Doğru / Yanlış Kontrolü (s. 35–36)',
        trueFalse: [
          { statement: 'Web tabanlı CBS kullanmak için mutlaka ücretli ve ağır bir masaüstü yazılım kurulması şarttır.', answer: false, explanation: 'Yanlış. Web CBS bulut bilişim sayesinde tarayıcı üzerinden her cihazda çalışır.' },
          { statement: 'Zeugma Çingene Kızı Mozaiği’ndeki her bir taş parçası, uydu görüntüsündeki piksel (raster) mantığına benzetilebilir.', answer: true, explanation: 'Doğru. Her piksel renk/spektral değer taşıyan en küçük görüntü birimidir.' },
          { statement: 'Bir haritada fay hatları ve nüfus yoğunluğu katmanlarını üst üste açarak mekânsal analiz yapılabilir.', answer: true, explanation: 'Doğru. Katman bindirme (overlay) CBS’nin temel çözümleme tekniğidir.' },
          { statement: 'Kişilere ait anlık konum ve açık ev adresleri herkese açık haritalarda izin alınmadan paylaşılabilir.', answer: false, explanation: 'Yanlış. Mekânsal verilerde mahremiyet ve kişisel veri gizliliği temel etik kuraldır.' },
          { statement: 'İBBS verileri Web CBS ile Türkiye tematik (koroplet) haritalarına dönüştürülebilir.', answer: true, explanation: 'Doğru. TÜİK verileri il poligonlarıyla birleştirilerek tematik haritalar üretilir.' },
          { statement: 'Semboloji seçimi ve renk skalası haritanın anlaşılırlığını ve görsel estetiğini doğrudan etkiler.', answer: true, explanation: 'Doğru. Doğru sınıflandırma ve renk paleti harita okuryazarlığını artırır.' },
          { statement: 'Göksu Havzası’nda 2000 ve 2020 uydu görüntülerinin karşılaştırılması zamansal değişim analizine örnektir.', answer: true, explanation: 'Doğru. Farklı tarihli görüntüler arazi kullanım değişimini somut olarak gösterir.' },
          { statement: 'KML dosyaları yalnızca ses kayıtlarını saklamak için kullanılan bir veri biçimidir.', answer: false, explanation: 'Yanlış. KML/KMZ coğrafi nokta, çizgi ve poligon verilerini paylaşmaya yarayan mekânsal dosya biçimidir.' },
          { statement: 'Ölçek küçüldükçe haritanın okunabilirliğini korumak için yapılan sadeleştirmeye kartografik genelleme denir.', answer: true, explanation: 'Doğru. Küçük ölçekli haritalarda küçük detaylar sadeleştirilir.' },
          { statement: 'Nüfus, sıcaklık ve yükseklik gibi sayısal bilgiler yalnızca harita çerçevesinde saklanır; öz nitelik tablosunda bulunmaz.', answer: false, explanation: 'Yanlış. Tüm sayısal ve sözel özellikler öz nitelik tablosunda tutulur.' },
          { statement: 'Hatay depremi hasar dağılımı ve Marmaris orman yangını yayılımı 5 aşamalı CBS çözümleme zinciriyle incelenebilir.', answer: true, explanation: 'Doğru. Veri toplama, katmanlaştırma, sorgulama, çıkarım ve karar üretme afet analizini hızlandırır.' },
          { statement: 'TKGM parsel katmanı ile MTA fay/jeoloji katmanının çakıştırılması güvenli kara yolu güzergâhı belirlemeye yardımcı olur.', answer: true, explanation: 'Doğru. Hem mülkiyet hem de jeolojik risk birlikte değerlendirilmiş olur.' }
        ],
        openQuestions: [
          {
            question: 'Zeugma Çingene Kızı Mozaiği ile uydu görüntülerindeki raster/piksel yapısı arasında nasıl bir benzerlik vardır?',
            modelAnswer: 'Mozaikte binlerce küçük renkli taş birleşerek bütünsel bir yüz ve ifade oluşturur. Uydu görüntüsünde de binlerce piksel yükseklik, sıcaklık veya arazi örtüsü bilgisini taşır; tek tek değil bir bütün ve doğru ölçekte incelendiğinde anlamlı coğrafi desen ortaya çıkar.'
          },
          {
            question: 'Çöçelli kara yolu örneğinde TKGM KML verileri ile MTA diri fay/jeoloji katmanlarını çakıştırmak hangi avantajları sağlar?',
            modelAnswer: 'Mülkiyet ve kamulaştırma sınırlarıyla jeolojik risk sahaları (heyelan, aktif fay, gevşek zemin) aynı haritada görülür; böylece hem ekonomik maliyet hem de afet riski minimize edilir.'
          },
          {
            question: 'Mekânsal veri toplama ve Web CBS ile harita paylaşma süreçlerinde "mahremiyet" ilkesi neden gözetilmelidir?',
            modelAnswer: 'Konum verileri bireylerin ev adresi, sağlık durumu ve hareket rotalarını ifşa edebilir. Kişisel veriler izinsiz yayımlanmamalı, mahalle/il düzeyinde anonimleştirilerek paylaşılmalıdır.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 2.1 — Çöçelli Kara Yolu Katman Çakıştırma Planı (s. 40–43)',
          description: 'Web CBS ortamında yol güzergâhı seçerken kullanacağınız katmanları ve karar gerekçelerinizi yazınız.',
          fields: [
            { id: 'u2-ws-katman', label: '1. Çakıştıracağım Tematik Katmanlar (TKGM, MTA, vb.)', placeholder: 'TKGM parsel KML, MTA fay ve heyelan katmanı, eğim haritası...' },
            { id: 'u2-ws-sorgu', label: '2. Uygulayacağım Öz Nitelik Sorgusu', placeholder: 'Eğim < %12 ve aktif faya uzaklık > 200 m olan koridorlar...' },
            { id: 'u2-ws-etik', label: '3. Alacağım Veri Güvenliği / Mahremiyet Önlemi', placeholder: 'Parsel sahibi isimlerini açık haritada gizlemek, anonim göstermek...' }
          ]
        },
        performanceTask: {
          title: '2. Ünite Performans Görevi — TÜİK Ortalama Hanehalkı Büyüklüğü Haritası (s. 44–46)',
          description: 'TÜİK İBBS Düzey 3 (81 il) ortalama hanehalkı büyüklüğü verilerini Web CBS ortamına aktararak koroplet bir tematik harita oluşturunuz; bölgesel farklılıkların sosyal ve ekonomik nedenlerini raporlayınız.',
          rubric: [
            { criterion: 'Harita Okuma ve Veri Hazırlığı', excellent: 'TÜİK verileri hatasız aktarılmış, öz nitelik tablosu eksiksiz düzenlenmiş.', good: 'Veri doğru ancak kısmi eksikler var.', needsWork: 'Veri kaynağı belirsiz veya hatalı.' },
            { criterion: 'Harita Oluşturma ve Estetik', excellent: 'Renk skalası, başlık, lejant, ölçek, kuzey oku ve sınıflandırma üst düzey.', good: 'Temel harita ögeleri mevcut.', needsWork: 'Lejant veya semboloji okunaksız.' },
            { criterion: 'Çözümleme ve Çıkarım', excellent: 'Bölgesel dağılışın sosyoekonomik nedenleri tutarlı biçimde yorumlanmış.', good: 'Genel dağılış doğru yorumlanmış.', needsWork: 'Yalnızca yüzeysel betimleme yapılmış.' },
            { criterion: 'Veri Etiği ve İş Birliği', excellent: 'Kaynak belirtme, mahremiyet hassasiyeti ve grup sorumluluğu tam.', good: 'Etik kurallara uyulmuş.', needsWork: 'Kaynak ve etik vurgusu eksik.' }
          ]
        },
        selfEval: {
          title: 'Kontrol Listesi — Web CBS Harita Uygulaması (s. 46)',
          items: [
            'Haritamda açıklayıcı başlık, lejant, ölçek, kuzey oku ve kaynak bilgisi yer alıyor.',
            'Nokta, çizgi, poligon ve raster veri türlerini doğru ayırt edebiliyorum.',
            'Öz nitelik tablosu üzerinden sorgulama yaparak çıkarım üretebiliyorum.',
            'Mekânsal verilerde kişisel mahremiyet kurallarına dikkat ediyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Web CBS (Web GIS)', def: 'İnternet ve bulut bilişim üzerinden harita görüntüleme, sorgulama, analiz ve paylaşım sağlayan coğrafi bilgi sistemi.' },
        { term: 'Piksel / Raster Veri', def: 'Uydu görüntüleri gibi ızgara tabanlı verilerde renk, yükseklik veya sıcaklık değeri taşıyan en küçük kare birim.' },
        { term: 'KML (Keyhole Markup Language)', def: 'Coğrafi nokta, çizgi, poligon ve katmanların Web CBS uygulamaları arasında paylaşımını sağlayan açık dosya biçimi.' },
        { term: 'Katman (Layer)', def: 'Haritada belirli bir temaya ait mekânsal detayların ayrı bir düzlemde tutulduğu yapı.' },
        { term: 'Öz Nitelik Tablosu', def: 'Haritadaki her coğrafi detaya ait sayısal ve sözel özelliklerin saklandığı veri tablosu.' },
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
        'Su döngüsünü, okyanus/deniz/göl/akarsu/buzul/yer altı kaynakları ile Ramsar alanlarını, Çad Gölü vakasını ve Türkiye’deki su kaynaklarının çevresel, ekonomik, politik (Mavi Vatan, Kıta Sahanlığı, MEB) ve sosyokültürel etkilerini sorgular.',
      keywords: ['Su döngüsü', 'Mavi Vatan', 'Ramsar', 'Çad Gölü', 'Kıta sahanlığı', 'MEB', 'Sınıraşan sular', 'Sınır oluşturan sular', 'Su kültürü', 'Tasarruf'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      skills: ['KB2.5 Sınıflandırma', 'SBAB8 Coğrafi Sorgulama', 'SBAB10 Harita'],
      topics: [
        {
          id: 'u3-t1',
          code: 'COĞ.11.3.1',
          title: 'Su Kaynakları, Su Döngüsü ve Sınıflandırılması',
          in2Hour: true,
          pages: 's. 56–68',
          outcome: 'Yeryüzündeki su kaynaklarını ölçütlere göre sınıflandırabilme.',
          processSteps: [
            'Yeryüzündeki su kaynaklarını sınıflandırabilmek için gerekli ölçütleri belirler.',
            'Su kaynaklarını belirlediği ölçütlere göre ayrıştırır, tasnif eder ve etiketler.'
          ],
          homeworkTask: 'Türkiye’deki bir Ramsar sulak alanını (ör. Kızılırmak Deltası, Göksu Deltası, Manyas veya Sultan Sazlığı) araştırarak su rejimi, biyoçeşitlilik ve koruma sorunlarını özetleyen yarım sayfalık bilgi kartı hazırlayınız.',
          sections: [
            {
              heading: '1. Su Döngüsü ve Yeryüzündeki Suyun Dağılımı (s. 54–57)',
              paragraphs: [
                'Güneş enerjisi ve yer çekiminin etkisiyle suyun okyanus, atmosfer ve kara arasında buharlaşma, terleme, yoğuşma, yağış, sızma ve yüzey akışı yoluyla kesintisiz hareketine <strong>su döngüsü</strong> denir.',
                'Dünya yüzeyinin yaklaşık %71’i sularla kaplı olmasına karşın toplam su varlığının <strong>%97,5’i tuzlu su</strong> (okyanus ve denizler), yalnızca <strong>%2,5’i tatlı sudur</strong>. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, yalnızca <strong>%1,2’si</strong> akarsu ve göl gibi erişilebilir yüzey tatlı sularındadır.'
              ],
              table: {
                headers: ['Sınıflandırma Ölçütü', 'Alt Kategoriler', 'Örnekler (Dünya ve Türkiye)'],
                rows: [
                  ['Kimyasal Özellik (Tuzluluk)', 'Tuzlu, Tatlı, Sodalı, Acı', 'Tuzlu: Akdeniz, Tuz Gölü · Tatlı: Beyşehir, Sapanca · Sodalı: Van Gölü · Acı: Burdur, Acıgöl'],
                  ['Bulunduğu Yer (Konum)', 'Yüzey & Yer Altı Suları', 'Yüzey: Okyanus, deniz, akarsu, göl, buzul · Yer altı: Akifer, karstik, fay, artezyen, yamaç, gayzer'],
                  ['Akış / Hareket Durumu', 'Durgun (Lentik) & Akıcı (Lotik)', 'Durgun: Göller, bataklıklar, barajlar · Akıcı: Fırat, Kızılırmak, Nil, Amazon'],
                  ['Oluşum Biçimi', 'Doğal & Yapay', 'Doğal: Van Gölü, Dicle · Yapay: Atatürk Barajı, Yusufeli, Süveyş Kanalı']
                ]
              }
            },
            {
              heading: '2. Okyanus/Denizler, Göller, Akarsular, Buzullar ve Yer Altı Kaynakları (s. 58–64)',
              bullets: [
                '<strong>Okyanus ve Denizler:</strong> İklimi dengeler, O₂ üretir ve küresel deniz ticaretinin %80’inden fazlasına ev sahipliği yapar.',
                '<strong>Göller:</strong> Oluşumlarına göre tektonik (Tuz, İznik), volkanik/volkanik set (Van, Nemrut), karstik (Salda, Avlan), buzul (Ağrı, Kaçkar sirk gölleri), kıyı set (Büyükçekmece) ve yapay baraj gölleri.',
                '<strong>Akarsular ve Rejimler:</strong> Ekvatoral düzenli rejim (Amazon, Kongo), Akdeniz/karasal düzensiz rejim (Türkiye’deki çoğu akarsu) ve karma rejim (Fırat, Kızılırmak).',
                '<strong>Buzullar:</strong> Kutuplar ve yüksek dağlarda (Türkiye’de Cilo/Buzul, Kaçkar, Ağrı) en büyük tatlı su rezervidir.',
                '<strong>Yer Altı Suları ve Kaynaklar:</strong> <em>Karstik (Voklüz)</em> kaynaklar (Toroslar), <em>Yamaç</em> kaynakları, <em>Fay</em> kaynakları (sıcak/termal — Ege ve KAF kuşağı), <em>Artezyen</em> (basınçlı sondaj) ve aktif volkanik bölgelerdeki <em>Gayzerler</em> (İzlanda, ABD Yellowstone).'
              ]
            },
            {
              heading: '3. Ramsar Sulak Alanları ve Çad Gölü Vaka İncelemesi (s. 65–68)',
              paragraphs: [
                '<strong>Ramsar Sözleşmesi (1971):</strong> Uluslararası öneme sahip sulak alanları ve göçmen kuş yaşam alanlarını korumayı amaçlar. Türkiye’de Kızılırmak Deltası, Göksu Deltası, Manyas (Kuş) Gölü, Sultan Sazlığı, Seyfe, Burdur, Gediz Deltası, Akyatan, Yumurtalık, Nemrut Kalderası ve Ulubat gibi 14 Ramsar alanı vardır.',
                '<strong>Çad Gölü Vaka İncelemesi (s. 67):</strong> Afrika’daki Çad Gölü, 1960’larda yaklaşık 25.000 km² yüz ölçümüne sahipken iklim değişikliği, artan kuraklık, nüfus artışı ve gölü besleyen akarsuların kontrolsüz tarımsal sulamada kullanılması nedeniyle alanının <strong>%90’ından fazlasını</strong> kaybetmiştir. Bu küçülme balıkçılık kaybına, gıda krizine ve bölgesel göçlere yol açmıştır.'
              ]
            }
          ],
          examTip: 'Tatlı suyun en büyük deposu akarsular değil BUZULLAR (%68,7) ve YER ALTI SULARIDIR (%30,1)! Kaynak türlerinde Türkiye’de görülmeyen tek kaynak tipi aktif volkanizma gerektiren GAYZER’dir.',
          turkeyExample: 'Türkiye’nin en büyük gölü Van Gölü (sodalı), ikinci büyük gölü Tuz Gölü (tuzlu), en büyük tatlı su gölü Beyşehir’dir. Sınırlarımız içindeki en uzun akarsu Kızılırmak (1.355 km), toplam uzunluğu en fazla olan ise Fırat’tır (2.800 km).',
          worldExample: 'Çad Gölü (Afrika) ve Aral Gölü (Orta Asya) yanlış su yönetimi ile iklim değişikliğinin gölleri nasıl küçülttüğünün en çarpıcı küresel örnekleridir; Rusya’daki Baykal Gölü ise sıvı yüzey tatlı sularının ~%20’sini tutar.'
        },
        {
          id: 'u3-t2',
          code: 'COĞ.11.3.2',
          title: 'Türkiye’deki Su Kaynaklarının Etkileri ve Mavi Vatan',
          in2Hour: true,
          pages: 's. 69–75',
          outcome: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerini sorgulayabilme.',
          processSteps: [
            'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerine yönelik sorular sorar ve bilgi toplar.',
            'Toplanan bilgileri düzenler, harita üzerinde çözümler ve ulusal su güvenliği/Mavi Vatan açısından çıkarımlarını paylaşır.'
          ],
          homeworkTask: 'Fırat, Dicle, Meriç veya Asi nehirlerinden birini seçerek doğduğu ülke, geçtiği ülkeler ve Türkiye açısından ekonomik/politik önemini 10–12 cümlelik kısa bir rapor hâlinde yazınız.',
          sections: [
            {
              heading: '1. Mavi Vatan, Kıta Sahanlığı ve MEB (s. 69–70)',
              paragraphs: [
                'Üç tarafı denizlerle çevrili (8.333 km kıyı uzunluğu) ve iki stratejik boğaza sahip Türkiye için denizler; enerji, güvenlik, ticaret ve egemenlik alanı olan <strong>Mavi Vatan</strong>’dır (Karadeniz, Marmara, Ege ve Doğu Akdeniz).',
                '<strong>Türkiye’nin 1982 BM Deniz Hukuku Sözleşmesi’ne (BMDHS) Taraf Olmama Nedeni:</strong> Ege Denizi’nin yarı kapalı ve çok adalı yapısı nedeniyle 12 mil kara suyu kuralı Ege’yi tek ülkenin iç denizine çevirip Türkiye’nin açık denizlere çıkışını engelleyeceğinden Türkiye taraf olmamış ve hakkaniyet ilkesini savunmuştur.'
              ],
              table: {
                headers: ['Deniz Yetki Alanı', 'Hukuki ve Coğrafi Kapsam'],
                rows: [
                  ['İç Sular', 'Esas hattın kara tarafında kalan koy, körfez, liman, boğaz ve Marmara Denizi (tam egemenlik).'],
                  ['Kara Suları', 'Esas hattan açık denize uzanan egemen deniz kuşağı (Karadeniz ve Akdeniz’de 12 mil, Ege’de 6 mil).'],
                  ['Kıta Sahanlığı', 'Kara ülkesinin deniz altındaki doğal uzantısı; deniz tabanı/altı kaynak hakları (ilan edilmese de doğuştan vardır).'],
                  ['Münhasır Ekonomik Bölge (MEB)', 'Esas hattan 200 mile kadar ilan edilebilen; su sütunu ve tabandaki canlı/cansız tüm ekonomik kaynak hakları.']
                ]
              }
            },
            {
              heading: '2. Türkiye’nin Su Kaynaklarının 4 Boyutlu Etkileri (s. 71–72)',
              bullets: [
                '<strong>Çevresel Etkiler:</strong> Ramsar sulak alanlarında biyoçeşitlilik, göçmen kuşların korunması ve kıyı ikliminin ılımanlaşması.',
                '<strong>Ekonomik Etkiler:</strong> Hidroelektrik enerji (Atatürk, Keban, Karakaya, Ilısu, Yusufeli barajları), GAP/KOP sulaması, Boğazlar/liman ticareti, balıkçılık, termal ve kıyı turizmi.',
                '<strong>Politik Etkiler:</strong> Türkiye–Libya Deniz Yetki Alanları Anlaşması (2019), sınıraşan sular (Fırat, Dicle, Çoruh, Aras, Kura, Asi, Meriç), sınır oluşturan sular (Meriç, Arpaçay, Mutlu Dere, Hezil) ve <strong>KKTC Su Temin Projesi</strong>.',
                '<strong>Sosyokültürel Etkiler:</strong> Vakıf çeşmeleri, sebiller, şadırvanlar, hamamlar, Mimar Sinan’ın Mağlova Kemeri, kaplıca kültürü ve Çoruh/Köprüçay rafting turizmi.'
              ]
            }
          ],
          examTip: 'Sınıraşan su ile sınır oluşturan su farkına dikkat! Meriç hem Bulgaristan’dan gelip Ege’ye döküldüğü için sınıraşan, hem de Türkiye–Yunanistan sınırını çizdiği için sınır oluşturan sudur.',
          turkeyExample: 'Mersin Anamur Alaköprü Barajı’ndan alınan suyun Akdeniz altından askılı boru hattıyla KKTC Geçitköy Barajı’na taşındığı KKTC Su Temin Projesi dünyada türünün ilk örneğidir.',
          worldExample: 'Nil Nehri Havzası’nda Etiyopya’nın Büyük Rönesans Barajı ile Mısır ve Sudan arasındaki su paylaşım müzakereleri sınıraşan suların jeopolitik ağırlığını gösterir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 3.1 — Su Kaynaklarını Sınıflandırma & Mavi Vatan (s. 66)',
        matchingDesc: 'Sol sütundaki kavram veya akarsuyu doğru tanım/özellikle eşleştirin.',
        matching: [
          { left: 'Meriç, Arpaçay ve Mutlu Dere', right: 'Sınır oluşturan akarsular' },
          { left: 'Fırat, Dicle, Çoruh, Aras ve Kura', right: 'Türkiye’den doğup yurt dışına dökülen sınıraşan sular' },
          { left: 'Kıta Sahanlığı', right: 'Doğal uzantı gereği ilan şartı olmadan doğuştan hak' },
          { left: 'Münhasır Ekonomik Bölge (MEB)', right: '200 deniz miline kadar ilan edilen ekonomik yetki alanı' },
          { left: 'Çad Gölü ve Aral Gölü', right: 'Yanlış sulama ve kuraklıkla %90+ küçülen göller' },
          { left: 'Alaköprü – Geçitköy Boru Hattı', right: 'KKTC Su Temin Projesi (Asrın Projesi)' }
        ],
        tfTitle: 'Etkinlik 3.2 — Su Kaynakları ve Mavi Vatan Doğru / Yanlış',
        trueFalse: [
          { statement: 'Yeryüzündeki tatlı su kaynaklarının en büyük bölümünü akarsular ve göller oluşturur.', answer: false, explanation: 'Yanlış. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, yalnızca %1,2’si yüzey tatlı sularındadır.' },
          { statement: 'Türkiye, Ege Denizi’nin özel coğrafi konumu nedeniyle 1982 BM Deniz Hukuku Sözleşmesi’ne taraf olmamıştır.', answer: true, explanation: 'Doğru. 12 mil kara suyu kuralı Ege’de Türkiye’nin açık denizlere çıkışını engelleyeceği için taraf olunmamıştır.' },
          { statement: 'Asi Nehri Türkiye’de doğar ve Suriye üzerinden Akdeniz’e dökülür.', answer: false, explanation: 'Yanlış. Asi Nehri Lübnan’da doğar, Suriye’den geçerek Hatay’dan (Türkiye) Akdeniz’e dökülür.' },
          { statement: 'Kıta sahanlığı hakları bir kıyı devleti için ilan edilmese dahi doğal uzantı gereği baştan itibaren mevcuttur.', answer: true, explanation: 'Doğru. MEB ilan gerektirirken kıta sahanlığı doğal uzantıdan doğan asli bir haktır.' },
          { statement: 'Gayzer kaynakları aktif volkanizma gerektirdiği için Türkiye’de görülmez.', answer: true, explanation: 'Doğru. Türkiye’de karstik, fay, yamaç ve artezyen kaynaklar yaygındır; aktif gayzer yoktur.' }
        ],
        openQuestions: [
          {
            question: 'Türkiye’nin 1982 Birleşmiş Milletler Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi gerekçesi nedir?',
            modelAnswer: 'Ege Denizi yarı kapalı ve çok adalı özel bir denizdir. 12 mil kara suyu kuralı Ege’ye uygulandığında Türkiye’nin açık denizlere erişimi ağır biçimde daralacağından Türkiye taraf olmamış ve hakkaniyet ilkesini savunmuştur.'
          },
          {
            question: 'Çad Gölü’nün son 60 yılda %90’dan fazla küçülmesinin doğal ve beşerî nedenlerini yazınız.',
            modelAnswer: 'Doğal: Sahel kuşağında iklim değişikliği, yağış azalması ve yüksek buharlaşma. Beşerî: Hızlı nüfus artışı ve gölü besleyen Şari/Logone nehirlerinin kontrolsüz tarımsal sulamada kullanılması.'
          },
          {
            question: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerine birer örnek veriniz.',
            modelAnswer: 'Çevresel: Kızılırmak Deltası (Ramsar). Ekonomik: Atatürk Barajı HES ve GAP sulaması. Politik: Mavi Vatan ve KKTC Su Temin Projesi. Sosyokültürel: Vakıf çeşmeleri ve Çoruh rafting kültürü.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 3.1 — Sürdürülebilir Su 3 İstasyon Çalışması (s. 68–69)',
          description: 'Üç istasyon sorusunu doldurarak sınıf tartışmasına hazırlanın.',
          fields: [
            { id: 'u3-ws-ist1', label: 'İstasyon 1 — Sulak Alan & Ramsar Koruma Adımları', placeholder: 'Kirlilik kontrolü, sazlıkların korunması, ekoturizm...' },
            { id: 'u3-ws-ist2', label: 'İstasyon 2 — Çad Gölü’nden Çıkarılan Küresel Ders', placeholder: 'Havza iş birliği, damla sulama, kuraklığa dirençli tarım...' },
            { id: 'u3-ws-ist3', label: 'İstasyon 3 — Mavi Vatan & Su Diplomasisi Önemi', placeholder: 'Deniz yetki alanları, enerji güvenliği, sınıraşan su hakları...' }
          ]
        },
        performanceTask: {
          title: '3. Ünite Performans Görevi — Türkiye’den Bir Su Kaynağının Değişim ve Yönetim Raporu (s. 73–75)',
          description: 'Türkiye’deki bir deniz, göl veya akarsuyu seçerek 4 grup etkinliği çerçevesinde son 30 yıldaki çevresel, ekonomik, politik ve sosyokültürel değişimini ve sürdürülebilir yönetim önerilerini raporlaştırınız.',
          rubric: [
            { criterion: 'Bilgi ve Veri Toplama', excellent: 'DSİ, MGM ve uydu görselleriyle zaman içi değişim belgelenmiş.', good: 'Yeterli genel veri toplanmış.', needsWork: 'Güncel veri ve kaynak eksik.' },
            { criterion: 'Çok Boyutlu Sorgulama', excellent: 'Çevresel, ekonomik, politik ve sosyokültürel etkilerin tamamı ilişkilendirilmiş.', good: 'En az 2–3 boyut ele alınmış.', needsWork: 'Tek boyutlu anlatım yapılmış.' },
            { criterion: 'Sürdürülebilir Yönetim Önerisi', excellent: 'Somut, uygulanabilir eylem planı hazırlanmış.', good: 'Genel önlemler sıralanmış.', needsWork: 'Öneri bölümü zayıf.' },
            { criterion: 'Sunum ve Görselleştirme', excellent: 'Harita, grafik ve kaynakça düzenli ve etkileyici.', good: 'Anlaşılır sunum yapılmış.', needsWork: 'Görsel destek yok.' }
          ]
        },
        selfEval: {
          title: 'Kontrol Listesi — 3. Ünite Öz Değerlendirme (s. 75)',
          items: [
            'Su döngüsünü ve yeryüzündeki tatlı su dağılım oranlarını açıklayabiliyorum.',
            'Göller, akarsular ve yer altı kaynak türlerini ölçütlere göre sınıflandırabiliyorum.',
            'Kıta sahanlığı, MEB ve kara suları kavramlarını ayırt edebiliyorum.',
            'Sınıraşan ve sınır oluşturan sulara Türkiye’den doğru örnekler verebiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Su Döngüsü', def: 'Suyun okyanus, atmosfer ve kara arasında buharlaşma, yoğuşma, yağış ve akış yoluyla sürekli devridaimi.' },
        { term: 'Ramsar Alanı', def: 'Uluslararası öneme sahip sulak alanları koruma sözleşmesi kapsamında güvence altına alınan ekosistemler.' },
        { term: 'Mavi Vatan', def: 'Türkiye’nin çevre denizlerindeki kara suları, kıta sahanlığı ve MEB haklarının bütününü ifade eden deniz yetki alanı.' },
        { term: 'Münhasır Ekonomik Bölge (MEB)', def: 'Esas hattan 200 deniz miline kadar canlı/cansız kaynaklar üzerinde ekonomik egemenlik tanıyan ilan edilmiş alan.' },
        { term: 'Kıta Sahanlığı', def: 'Kara kütlesinin deniz altında devam eden doğal uzantısı ve deniz tabanı/altı kaynak hak alanı.' },
        { term: 'Sınıraşan / Sınır Oluşturan Su', def: 'Birden çok ülkeden geçen akarsu sınıraşan (Fırat, Dicle), iki devletin sınırını çizen akarsu sınır oluşturan (Meriç, Arpaçay) sudur.' }
      ]
    }
  );
})();
