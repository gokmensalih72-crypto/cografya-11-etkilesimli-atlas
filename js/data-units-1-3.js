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
        'Mekânsal sorunların (obruklar, Iğdır hava kirliliği, Bursa Ovası yanlış arazi kullanımı, 15 Aralık 2024 Kerç Boğazı petrol sızıntısı, kuraklık ve Sünger Şehirler) çözümünde coğrafya biliminin bilimsel katkısını dağılış, bağlantı ve nedensellik ilkeleriyle yapılandırır.',
      keywords: ['Bağlantı', 'Bilimsel yaklaşım', 'Dağılış', 'Mekânsal sorunlar'],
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
            'Mekânsal sorunları ölçek, tematik içerik ve mekân niteliğine göre sınıflandırır; ilgili coğrafya alt dallarıyla ilişkilendirir.',
            'Coğrafya biliminin mekânsal sorunların çözümüne sunduğu katkıları dağılış, bağlantı ve nedensellik ilkeleriyle bütünleştirir.'
          ],
          homeworkTask: 'Yaşadığınız mahalle veya ilçede gözlemlediğiniz bir mekânsal sorunu (taşkın, hava kirliliği, trafik, tarım alanı kaybı vb.) seçiniz; ölçeğini, ilgili coğrafya alt dalını ve çözüm önerinizi içeren 1 sayfalık rapor ve kroki hazırlayınız.',
          sections: [
            {
              heading: '1. Mekânsal Sorunların Sınıflandırılması ve Coğrafyanın İlkeleri (s. 14–16)',
              paragraphs: [
                'İnsan ile doğal çevre etkileşimi sonucunda belirli bir coğrafi alanda ortaya çıkan, dağılış gösteren ve çevre mekânları da etkileyen problemlere <strong>mekânsal sorun</strong> denir. Coğrafya bilimi bu sorunları yalnızca yerel bir nokta olarak görmez; üç yaygın ölçüte göre sınıflandırır ve temel ilkeleriyle bütüncül biçimde analiz eder.'
              ],
              bullets: [
                '<strong>Ölçeğine Göre:</strong> Yerel, bölgesel ve küresel mekânsal sorunlar.',
                '<strong>Tematik İçeriğine Göre:</strong> Sosyal, ekonomik, çevresel ve politik/yönetsel sorunlar.',
                '<strong>Mekânın Niteliğine Göre:</strong> Kentsel ve kırsal mekânsal sorunlar.',
                '<strong>Temel Coğrafi İlkeler:</strong> <em>Dağılış</em> (Nerede yoğunlaşıyor?), <em>Nedensellik</em> (Doğal/beşerî sebebi ve sonucu ne?) ve <em>Bağlantı</em> (Diğer sistem ve mekânlarla etkileşimi ne?).'
              ]
            },
            {
              heading: '2. Dokuz Mekânsal Sorun ve İlgili Coğrafya Alt Dalları (s. 16)',
              paragraphs: [
                'Başlarken etkinliğinde yer alan 9 tipik Türkiye sorunu, coğrafyanın farklı uzmanlık dallarının somut katkılarını ortaya koyar:'
              ],
              table: {
                headers: ['Mekânsal Sorun Örneği', 'İlgili Coğrafya Alt Dalı', 'Çözüme Katkısı'],
                rows: [
                  ['Trabzon’da heyelanların ulaşım altyapısında oluşturduğu aksaklıklar', 'Afetler Coğrafyası', 'Heyelan duyarlılık haritaları ve güvenli güzergâh planlaması'],
                  ['Harran Ovası’nda bilinçsiz sulama kaynaklı tuzlanma ve verim kaybı', 'Toprak Coğrafyası', 'Arazi yetenek analizi, drenaj ve tuzlanma izleme'],
                  ['Kırsaldan büyükşehirlere genç göçüyle yaşlı nüfus oranının artması', 'Nüfus Coğrafyası', 'Göç projeksiyonları ve kırsal kalkınma politikaları'],
                  ['Akdeniz iklim bölgesinde yaz orman yangınlarının canlı türlerini tehdit etmesi', 'Biyocoğrafya', 'Habitat koruma, ekolojik koridor ve tür izleme'],
                  ['İstanbul’da plansız kentleşmenin ulaşım ve altyapı sorunlarını derinleştirmesi', 'Yerleşme Coğrafyası', 'Sürdürülebilir kentsel planlama ve donatı dengesi'],
                  ['Zonguldak’ta kömür madenciliğinin daralmasıyla işsizliğin artması', 'Ekonomik Coğrafya', 'Sektörel çeşitlendirme ve bölgesel kalkınma stratejisi'],
                  ['Küresel ısınmayla ortalama sıcaklık artışı ve iklim bölgesi sınırlarının kayması', 'Klimatoloji', 'İklim modelleme ve uyum/azaltım haritalaması'],
                  ['Doğu Anadolu’da akarsu debisi düşüşünün sulama ve enerjiyi etkilemesi', 'Hidrografya', 'Havza bazlı su bütçesi ve baraj/sulama yönetimi'],
                  ['Artvin’de dağlık-engebeli arazinin ulaşımı zorlaştırması', 'Jeomorfoloji', 'Eğim, vadi ve tünel/köprü zemin uygunluk analizleri']
                ]
              }
            },
            {
              heading: '3. Konuya Başlarken: Obruk Oluşumu ve Güncel Veriler (s. 17)',
              paragraphs: [
                'Türkiye’nin tahıl ambarı olan <strong>Konya Ovası</strong> ve çevresinde kurak geçen kışın ardından bahar yağışlarının etkisiyle çökmeler hızlanmıştır. <strong>Mayıs 2024 – Mayıs 2025</strong> döneminde <strong>20 yeni obruk</strong> kaydedilmiş (Konya 12, Karaman 3, Aksaray 2, Eskişehir 1, Afyonkarahisar 1, Sivas 1) ve ülkedeki büyük obrukların toplam sayısı <strong>642</strong>’ye ulaşmıştır. Haritada obruk görülen <strong>18 il</strong> öne çıkmaktadır (Eskişehir, Afyonkarahisar, Burdur, Antalya, Ankara, Çankırı, Çorum, Konya, Karaman, Mersin, Aksaray, Nevşehir, Niğde, Sivas, Şanlıurfa, Batman, Siirt, Bitlis).'
              ],
              bullets: [
                '<strong>3 Aşamalı Oluşum:</strong> (1) Kayaç çatlaklarından yer altına su sızması → (2) Yer altı sularının çözünebilir kayaçları eriterek oyuk açması → (3) Mağara sisteminin genişlemesi ve tavanın çökmesiyle obruk oluşması.',
                '<strong>Temel Beşerî Neden:</strong> Yarı kurak iklimde aşırı ve kontrolsüz yer altı suyu çekimi.',
                '<strong>Modern Çözüm:</strong> Yer altı suyu kullanımının denetlenmesi ve ülkemizde geliştirilen <strong>yapay zekâ destekli obruk duyarlılık haritası modeli</strong>.'
              ]
            },
            {
              heading: '4. Üç Vaka İncelemesi: Iğdır, Bursa Ovası ve Kerç Boğazı (s. 18–20)',
              paragraphs: [
                'Aşağıdaki üç örnek yerel, bölgesel ve uluslararası ölçekte coğrafyanın doğal ve beşerî unsurları nasıl bir arada analiz ettiğini gösterir:'
              ],
              table: {
                headers: ['Vaka Örneği', 'Mekânsal Sorun ve Nedenleri', 'Coğrafi Çözüm ve Alınan Önlemler'],
                rows: [
                  ['Iğdır’da Hava Kirliliği (s. 18)', 'Etrafı dağlarla çevrili çukur topoğrafya + kış akşamlarında oluşan sıcaklık terselmesi (inversiyon) + kalitesiz ısınma yakıtı, sanayi ve ulaşım emisyonları (PM artışı). Türkiye ve Avrupa’nın en kirli havalarından biri olarak gündeme gelmiştir.', 'Serhat Kalkınma Ajansı (SERKA) ve ilgili kurumların bilimsel çalışmalarıyla “Temiz Hava Eylem Planı”: doğal gazın yaygınlaştırılması, yakıt/yakma denetimi, bina mantolaması ve taşıt kirliliğinin azaltılması.'],
                  ['Bursa Ovası’nda Yanlış Arazi Kullanımı (s. 19)', 'Verimli meyve-sebze ovasında Türkiye’nin ilk organize sanayi bölgesinin kurulması, yoğun göç ve hızlı kentleşme nedeniyle tarım alanı kaybı ve ekolojik baskı.', '2017’de “Büyük Ova Koruma Alanı” ilanı, çevre düzeni planlarıyla sınırların belirlenmesi, kaçak yapıların uydu görüntüleri ve CBS ile tespiti, İl Toprak Koruma Kurulu denetimleri.'],
                  ['Kerç Boğazı Petrol Sızıntısı — 15 Aralık 2024 (s. 19–20)', 'Fırtına sırasında 2 petrol tankerinin kaza yapması sonucu denize yaklaşık 2.400 ton akaryakıt sızması; Temryukskiy, Anapa ve turistik Krasnodar sahillerinde acil durum ve doğal yaşam tehdidi.', 'Kontrollü yakma, bariyer ve kepçelerle fiziksel toplama, kimyasallarla yayılımı sınırlama ve biyolojik ayrıştırıcı mikroorganizmalarla deniz/kıyı ekosistemini temizleme.']
                ]
              }
            },
            {
              heading: '5. Kuraklık ve Sünger Şehirler (s. 21–23)',
              paragraphs: [
                '<strong>I. Makale — Kuraklığın Etkileri:</strong> Yavaş ilerleyen ve geniş alanları etkileyen kuraklık; kırsalda <em>tarım</em> (toprak nemi/verim düşüşü), <em>hayvancılık/yaylacılık</em> (su-yem yetersizliği, göç), <em>balıkçılık</em> (habitat daralması, balık ölümleri) ve <em>ormancılık</em> (yangın ve zararlı artışı, ağaç beslenme sorunu) alanlarını vurur. Kentlerde ise göçü hızlandırır, plansız kentleşme ve su baskısını büyütür. Erken uyarı, uzaktan algılama ve geçim çeşitlendirme temel hafifletme stratejileridir.',
                '<strong>II. Makale — Sünger Şehirler:</strong> BM 2030 Sürdürülebilir Kalkınma Gündemi <strong>11. Amaç (“Sürdürülebilir Şehirler ve Topluluklar”)</strong> ile uyumlu bu yaklaşım, suyu hızla uzaklaştıran <em>“gri altyapı”</em> yerine doğa tabanlı <em>“yeşil altyapı”</em>ya geçişi savunur. Çin’deki sel mücadelesinden doğan Sünger Şehir modeli 5 temel bileşene dayanır:'
              ],
              bullets: [
                '<strong>1) Erken Aşamada Dâhil Olmak:</strong> Kent planlamasının en başında su döngüsünü gözetmek.',
                '<strong>2) Suyu Kaynağında Yönetmek:</strong> Yağışı düştüğü noktada tutup kontrol altına almak.',
                '<strong>3) Yüzey Suyunu Kaynak Görmek:</strong> Yağmur suyu hasadı ve bitkisel filtrelemeyle yeniden kullanım.',
                '<strong>4) Doğa Tabanlı Kirlilik Yönetimi:</strong> Yağmur bahçeleri ve sulak alan tamponlarıyla arıtım.',
                '<strong>5) Sürdürülebilir Kentsel Drenaj:</strong> Geçirimli kaldırımlar, yeşil çatılar ve yer altı depolama sistemleri.'
              ]
            },
            {
              heading: '6. Ölçme Vakaları: Mumbai, Atık Yönetimi, Gaziantep TARM ve Müsilaj (s. 26–29)',
              paragraphs: [
                'Ünite ölçme bölümü dört güncel vaka üzerinden bütüncül bilimsel yaklaşımı sınar: <strong>Mumbai</strong> (BM 2025 tahmini ~18 mn şehir / 20+ mn metropol; Dharavi gecekondu kuşağı, Deonar çöplüğü çevresinde ~200 bin kişinin sağlık riski, muson seli ve kıyı mangrov ormanlarının korunması), <strong>Türkiye’de Atık Yönetimi</strong> (CBS ile düzenli depolama yer seçimi, hayvancılık bölgelerinde biyogaz tesisleri), <strong>Gaziantep TARM CBS Projesi (2000–2002)</strong> (uydu ve yer doğrulama ile arazi dağılımı: <em>Tarım %47, Tarım Dışı %29, Orman-Mera %24</em>) ve <strong>Müsilaj (Deniz Salyası)</strong> (sıcaklık artışı + düşük akıntı + besin/atık deşarjı sonucu oksijen azalması ve CBS ile kıyı izleme).'
              ]
            }
          ],
          examTip: 'Iğdır vakasında odak noktası "mikroklima" değil, çukur topoğrafya ve kış akşamı sıcaklık terselmesinin (inversiyon) tetiklediği HAVA KİRLİLİĞİ ve SERKA Temiz Hava Eylem Planı’dır! Kerç Boğazı ise 15 Aralık 2024 tanker kazası (~2.400 ton akaryakıt sızıntısı) olarak işlenmektedir.',
          turkeyExample: 'Konya–Karapınar’da 642 obruk için yapay zekâ duyarlılık haritası, Bursa Ovası’nda 2017 Büyük Ova Koruma Alanı, Iğdır’da SERKA Temiz Hava Eylem Planı ve Gaziantep’te TARM CBS tarım tespiti (%47 tarım) öne çıkan Türkiye örnekleridir.',
          worldExample: '15 Aralık 2024 Kerç Boğazı petrol sızıntısına karşı temizlik yöntemleri, Çin’in Sünger Şehir yeşil altyapı hamlesi ve Mumbai’de muson taşkınlarına karşı mangrov koruması küresel ölçekte coğrafyanın katkısını gösterir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 1.1 — 9 Mekânsal Sorun ve Coğrafya Alt Dalı Eşleştirme (s. 16)',
        matchingDesc: 'Sol sütundaki mekânsal soruna tıklayın, ardından birincil rol oynayan coğrafya alt dalıyla eşleştirin.',
        matching: [
          { left: 'Trabzon’da heyelanların ulaşım altyapısını aksatması', right: 'Afetler Coğrafyası' },
          { left: 'Harran Ovası’nda bilinçsiz sulamayla toprak tuzlanması', right: 'Toprak Coğrafyası' },
          { left: 'Kırsaldan genç göçüyle yaşlı nüfus oranının yükselmesi', right: 'Nüfus Coğrafyası' },
          { left: 'Akdeniz’de yaz orman yangınlarının türleri tehdit etmesi', right: 'Biyocoğrafya' },
          { left: 'İstanbul’da plansız kentleşme ve altyapı yetersizliği', right: 'Yerleşme Coğrafyası' },
          { left: 'Zonguldak’ta kömür madenciliği daralması ve işsizlik', right: 'Ekonomik Coğrafya' },
          { left: 'Küresel ısınmayla iklim bölgesi sınırlarının değişmesi', right: 'Klimatoloji' },
          { left: 'Doğu Anadolu’da akarsu debisi düşüşünün sulamayı etkilemesi', right: 'Hidrografya' },
          { left: 'Artvin’de dağlık-engebeli arazinin ulaşımı zorlaştırması', right: 'Jeomorfoloji' }
        ],
        tfTitle: 'Etkinlik 1.2 — Doğru / Yanlış Değerlendirmesi',
        trueFalse: [
          { statement: 'Coğrafya bilimi mekânsal sorunları yalnızca fiziki çevre faktörleriyle açıklar; insan etkisini incelemez.', answer: false, explanation: 'Yanlış. Coğrafya doğal ve beşerî süreçlerin karşılıklı etkileşimini bütüncül analiz eder.' },
          { statement: 'Iğdır’da çukur topoğrafya ve kış akşamları oluşan sıcaklık terselmesi hava kirliliğini ağırlaştırmaktadır.', answer: true, explanation: 'Doğru. İnversiyon kirli havanın dağılmasını önler; SERKA Temiz Hava Eylem Planı bu nedenle yürütülmektedir.' },
          { statement: 'Sünger Şehir yaklaşımı, suyu hızla uzaklaştıran gri altyapı yerine doğa tabanlı yeşil altyapıyı savunur.', answer: true, explanation: 'Doğru. BM 2030 Amaç 11 ile uyumlu bu model hem seli hem kuraklığı yönetir.' },
          { statement: 'Gaziantep TARM CBS (2000–2002) projesi uydu görüntüleriyle arazi sınıflarının hızlı ve doğru tespitini sağlamıştır.', answer: true, explanation: 'Doğru. Projede Tarım %47, Tarım Dışı %29, Orman-Mera %24 olarak belirlenmiştir.' },
          { statement: '15 Aralık 2024 Kerç Boğazı kazası gibi petrol sızıntılarında coğrafya bilimi yalnızca köprü inşaatıyla ilgilenir.', answer: false, explanation: 'Yanlış. Akıntı, kıyı ekosistemi, risk haritalama ve temizlik stratejilerinde doğrudan katkı sağlar.' }
        ],
        openQuestions: [
          {
            question: 'Iğdır’da yaşanan hava kirliliği sorununda doğal ve beşerî faktörleri ayırt edip Temiz Hava Eylem Planı’ndaki 3 önlemi yazınız.',
            modelAnswer: 'Doğal: Dağlarla çevrili çukur topoğrafya ve kış akşamlarında oluşan sıcaklık terselmesi (inversiyon). Beşerî: Kalitesiz ısınma yakıtı, sanayi ve ulaşım emisyonları. Önlemler: Doğal gazın yaygınlaştırılması, yakıt/yakma denetimi, bina mantolaması ve taşıt emisyonlarının azaltılması.'
          },
          {
            question: 'Mayıs 2024–Mayıs 2025 döneminde 20 yeni obruğun oluştuğu Konya Havzası ile Bursa Ovası’ndaki yanlış arazi kullanımını karşılaştırınız.',
            modelAnswer: 'Konya Havzası’nda karstik kireçtaşı zemin aşırı yer altı suyu çekimiyle birleşince 642 büyük obruğa ulaşan çökme riski doğmuştur (yapay zekâ duyarlılık haritası). Bursa Ovası’nda ise ilk OSB, göç ve yapılaşma verimli tarım toprağını daraltmıştır (2017 Büyük Ova Koruma Alanı ve CBS denetimi).'
          },
          {
            question: 'Sünger Şehir modelinin 5 temel bileşeninden 3’ünü ve kuraklığa/taşkına katkılarını açıklayınız.',
            modelAnswer: '1) Suyu kaynağında yönetmek (yüzey akışını azaltır), 2) Yüzey suyunu kaynak görmek (yağmur suyu hasadıyla kurak dönemde kullanım), 3) Doğa tabanlı kirlilik yönetimi ve sürdürülebilir drenaj (geçirimli yüzey ve yağmur bahçeleriyle yer altı suyu beslenir).'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 1.1 — 3 Vaka Mekânsal Sorun Çözümleme Tablosu (s. 20–23)',
          description: 'Iğdır, Bursa Ovası ve Kerç Boğazı vakalarını ya da kendi seçtiğiniz bir mekânsal sorunu coğrafi ilkelerle analiz ediniz.',
          fields: [
            { id: 'u1-ws-sorun', label: '1. Mekân ve Konumsal Özellikler (Dağılış)', placeholder: 'Örn. Iğdır — Türkiye’nin doğusunda dağlarla çevrili çukur alan...' },
            { id: 'u1-ws-neden', label: '2. Doğal ve Beşerî Bağlantılar (Nedensellik)', placeholder: 'Sıcaklık terselmesi + kalitesiz yakıt / aşırı su çekimi...' },
            { id: 'u1-ws-bag', label: '3. Çevre ve İnsan Üzerindeki Etkiler (Bağlantı)', placeholder: 'Solunum riski, kıyı ekosistemi kaybı, tarım alanı daralması...' },
            { id: 'u1-ws-cozum', label: '4. Coğrafya Biliminin ve Diğer Disiplinlerin Çözüm Katkısı', placeholder: 'CBS haritalama, Temiz Hava Eylem Planı, Sünger Şehir yeşil altyapısı...' }
          ]
        },
        performanceTask: {
          title: '1. Ünite Performans Görevi — Mekânsal Sorun Çözüm Raporu (s. 23–25)',
          description: 'Bir belgesel, kitap veya bilimsel çalışmadan yola çıkarak bir mekânsal sorunu inceleyiniz ve coğrafyanın çözüm katkılarını içeren yapılandırılmış rapor hazırlayınız (s. 24 analitik rubrik puanlaması: 30 + 30 + 40 = 100 puan).',
          rubric: [
            { criterion: 'Bilgi Toplama (30 Puan)', excellent: '30p — Güvenilir bilimsel/resmî kaynaklardan eksiksiz veri, harita ve görsel toplanmış.', good: '20p — Yeterli veri toplanmış ancak kaynak çeşitliliği sınırlı.', needsWork: '5–10p — Tek veya yüzeysel kaynak kullanılmış.' },
            { criterion: 'Bilgileri Düzenleme (30 Puan)', excellent: '30p — Dağılış, nedensellik ve bağlantı ilkeleri mantıksal bütünlükle sınıflandırılmış.', good: '20p — Bilgiler büyük ölçüde düzenli ve ilişkili.', needsWork: '5–10p — Bilgiler dağınık ve ilişkisiz.' },
            { criterion: 'Rapor Hazırlama & Görseller (40 Puan)', excellent: '40p — Rapor yazım teknikleri, destekleyici harita/grafik ve kaynakça eksiksiz.', good: '30p — Düzenli ancak görsel veya kaynakça kısmen eksik.', needsWork: '5–15p — Teknik düzen ve görsel destek yetersiz.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme Formu — 1. Ünite (s. 25)',
          items: [
            'Mekânsal soruna yönelik güvenilir bilimsel bilgi toplayabiliyorum.',
            'Topladığım bilgileri dağılış, nedensellik ve bağlantı ilkelerine göre düzenleyebiliyorum.',
            'Rapor yazma tekniklerini ve destekleyici harita/görselleri etkili kullanabiliyorum.',
            'Sünger Şehir yaklaşımının taşkın ve kuraklığa katkısını açıklayabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Sorun', def: 'Doğal çevre ile insan etkileşimi sonucu ortaya çıkan, belirli bir dağılış gösteren ve planlama gerektiren yerel/bölgesel/küresel problem.' },
        { term: 'Dağılış İlkesi', def: 'Coğrafi olay ve sorunların yeryüzünde nerede yoğunlaştığını haritalayarak ortaya koyan temel coğrafya ilkesi.' },
        { term: 'Bağlantı (Karşılıklı İlgi) İlkesi', def: 'Bir mekândaki olayların diğer doğal ve beşerî unsurlarla olan çok yönlü etkileşimini inceleyen ilke.' },
        { term: 'Bilimsel Yaklaşım', def: 'Nicel ve nitel veriyi konum bilgisiyle birleştirerek dağılış, bağlantı ve örüntülerden kanıta dayalı çözüm üretme süreci.' },
        { term: 'Obruk', def: 'Çözünebilir kayaçlardaki yer altı mağara tavanlarının çökmesiyle oluşan derin karstik çukurluk.' },
        { term: 'Sünger Şehir', def: 'Gri altyapı yerine doğa tabanlı yeşil altyapıyla yağmur suyunu kaynağında tutan, süzen ve yeniden kullanan kent modeli.' }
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
        'Zeugma Çingene Kızı Mozaiği (tessera) analojisi, Web CBS mimarisi ve 10 kullanım alanı, Göksu Havzası 2000–2020 değişimi (+%110 yapılaşma), 5 aşamalı çözümleme zinciri (Birleştirme → Sembolleştirme), Hatay/Marmaris, 6 Şubat sonrası Çöçelli TKGM KML + MTA çakıştırması ve TÜİK 2008–2025 hanehalkı haritasını öğretir.',
      keywords: ['Bulut bilişim', 'Detay', 'Genelleme', 'Katman', 'Öz nitelik tablosu', 'Sembol', 'Sorgulama', 'Veri girişi', 'Veri görüntüleme', 'Yaşayan atlas', 'Web CBS'],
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
            'Web tabanlı CBS uygulamasını kullanarak harita okur ve katman bileşenlerini ayırt eder.',
            'Birleştirme, çakıştırma, sorgulama, genelleştirme ve sembolleştirme zinciriyle harita çözümler.',
            'Haritadan mekânsal çıkarım yapar ve TÜİK / OGM Materyal CBS Platformu üzerinde yeni harita oluşturur.'
          ],
          homeworkTask: 'OGM Materyal CBS Platformu’nu (ogmmateryal.eba.gov.tr) ve TÜİK 2008–2025 illere göre ortalama hanehalkı büyüklüğü verisini kullanarak 4 adımlı (veri hazırlığı, eşleştirme, semboloji, çıkarım) bir Web CBS harita tasarım özeti hazırlayınız.',
          sections: [
            {
              heading: '1. Zeugma Çingene Kızı Mozaiği (Tessera) ve Dijital Harita (s. 32–33)',
              paragraphs: [
                'Gaziantep Zeugma Müzesi’ndeki <strong>Çingene Kızı Mozaiği</strong>, <em>“tessera”</em> adı verilen binlerce küçük renkli taşın bir araya gelmesiyle anlamlı bir bütün oluşturur. Uzaktan algılamada ve raster CBS verilerinde de her küçük kare (<strong>piksel</strong>) tıpkı bir mozaik taşı gibi renk, yükseklik veya arazi örtüsü bilgisi taşır.',
                'Basılı gezi rehberi haritalarıyla karşılaştırıldığında mobil dijital haritalar; anlık konum, mesafe ölçümü, alternatif güzergâh ve önemli nokta (POI: konaklama, sağlık, müze, yakıt) sorgulamalarıyla günlük yaşamı kolaylaştırır.'
              ]
            },
            {
              heading: '2. Web CBS Mimarisi ve 10 Kullanım Alanı (s. 34, 37)',
              paragraphs: [
                '<strong>1990’lı yıllarda</strong> genel ağ ve bulut bilişimle birleşerek ortaya çıkan Web CBS üç temel bileşene dayanır: <strong>Kullanıcı (istemci)</strong>, <strong>Genel Ağ</strong> ve <strong>Sunucu / Bulut Sistemi</strong>. Masaüstü CBS’ye göre daha sınırlı ve temel analizler sunsa da kurulum gerektirmeden düşük maliyetle milyonlarca kullanıcıya ulaşır.'
              ],
              bullets: [
                '<strong>10 Başlıca Kullanım Alanı (Görsel 2.2):</strong> Ulaşım, Turizm, Güvenlik, Ormancılık, Afet Yönetimi, Şehir Planlama, Tarım, Eğitim, Ticaret ve Sağlık.',
                '<strong>Veri Yapısı:</strong> Katmanlar (raster/vektör), detay türleri (nokta, çizgi, alan), öz nitelik tablosu, yetki dâhilinde veri girişi ve canlı veri görüntüleme.',
                '<strong>Toplumsal Katkı:</strong> Anlık trafik/yangın izleme, acil konum paylaşımı, veri/harita okuryazarlığı ve küresel vatandaşlık bilinci.'
              ]
            },
            {
              heading: '3. Göksu Nehri Havzası 2000–2020 Arazi Örtüsü Değişimi (s. 38)',
              paragraphs: [
                'Farklı tarihli Web CBS katmanları karşılaştırıldığında insan baskısının mekânsal boyutu sayısal olarak okunabilir. <strong>Göksu Nehri Havzası (2000–2020)</strong> değişim tablosu şu somut verileri sunar:'
              ],
              table: {
                headers: ['Arazi Kullanım Sınıfı', '2000 Yılı (km²)', '2020 Yılı (km²)', 'Değişim (%)'],
                rows: [
                  ['Yapılaşma', '191 km²', '402 km²', '+%110 (en yüksek artış)'],
                  ['Sulak alan seyrek bitki örtüsü', '27 km²', '12 km²', '-%54 (en yüksek kayıp)'],
                  ['Tarım arazisi', '263 km²', '210 km²', '-%20'],
                  ['Yarı kurak alan', '6.520 km²', '6.370 km²', '-%2'],
                  ['Kısa çalılık alan', '2.840 km²', '2.790 km²', '-%1'],
                  ['Orman örtüsü', '884 km²', '901 km²', '+%1']
                ]
              }
            },
            {
              heading: '4. Beş Aşamalı Çözümleme Zinciri, Hikâye Haritaları ve Yaşayan Atlaslar (s. 39)',
              paragraphs: [
                'Web CBS’de afet (<strong>6 Şubat 2023 Hatay depremi</strong> öncesi–Ağustos 2024 sonrası yıkım görüntüsü) ve çevre değişimi (<strong>2021 Marmaris orman yangını</strong>) şu kesin 5 aşamalı çözümleme zinciriyle işlenir:'
              ],
              table: {
                headers: ['Aşama', 'İşlem ve İşlev', 'Örnek Uygulama'],
                rows: [
                  ['1. Birleştirme', 'Farklı sunucu/bulut kaynaklı parçalı katmanları tek tutarlı katmanda toplama.', 'Tüm bina verilerinin tek “yapı” katmanında birleştirilmesi.'],
                  ['2. Çakıştırma', 'Farklı katmanları üst üste bindirerek örtüşme ve örüntüleri gerçek zamanlı görme.', 'Yol, içme suyu ve kanalizasyon katmanlarının üst üste açılması.'],
                  ['3. Sorgulama', 'Dinamik filtre ve panellerle belirli ölçütlere uyan detayları seçme.', 'Son 5 yılda inşa edilen binaların filtrelenmesi.'],
                  ['4. Genelleştirme', 'Veri boyutunu azaltma ve farklı ölçek/cihazlarda okunabilirliği koruma.', 'Ulaşım haritasında ara sokakları çıkarıp ana yolları bırakma.'],
                  ['5. Sembolleştirme', 'Renk paleti, stil ve sembol boyutu ayarıyla veriyi etkili biçimde görselleştirme.', 'Koroplet haritada düşükten yükseğe sıralı renk skalası seçme.']
                ]
              },
              bullets: [
                '<strong>Hikâye Haritaları:</strong> Metin, fotoğraf, video ve etkileşimli harita katmanlarını tek kaydırmalı anlatı akışında birleştirir.',
                '<strong>Yaşayan Atlaslar:</strong> Bulut tabanlı güncel küresel katmanlar, gerçek zamanlı hava/afet akışları ve kullanıcı verisi karşılaştırma imkânı sunar.'
              ]
            },
            {
              heading: '5. Çöçelli Kara Yolu (TKGM KML + MTA Çakıştırma) ve Ölçme Vakaları (s. 40–51)',
              paragraphs: [
                '<strong>2. Etkinlik Vakası (s. 40–43):</strong> <strong>6 Şubat 2023 Pazarcık Depremi</strong> (saat 04.17, büyüklük <strong>7.7 MW</strong>, derinlik <strong>8.6 km</strong>, Akdemir Mah., 37.2880 K – 37.0430 D) sonucunda hasar alan <strong>Çöçelli Kara Yolu</strong> (Ördekdede Mah., <strong>Ada 206, Parsel 1</strong>, 37.2833 K – 37.1143 D) için önce <strong>TKGM Parsel Sorgulama</strong> üzerinden parselin <strong>KML</strong> dosyası indirilir. Ardından <strong>MTA Yer Bilimleri Harita Görüntüleyici</strong>’ye yüklenerek <em>Jeolojik Formasyon</em>, <em>Diri Fay</em> ve <em>6 Şubat 2023 Kahramanmaraş Depremleri Yüzey Kırığı</em> katmanlarıyla çakıştırılıp mesafe ölçümü yapılır.',
                '<strong>Performans ve Ölçme Vakaları (s. 44–51):</strong> Performans görevi <strong>TÜİK 2008–2025 illere göre ortalama hanehalkı büyüklüğü</strong> verisinin <strong>OGM Materyal CBS Platformu</strong>’na yüklenerek haritalanmasını kapsar. Ölçme soruları ise <strong>TÜİK 2021–2024 toplam doğurganlık hızı</strong> (en yüksek il <strong>Şanlıurfa</strong>), <strong>Gaziantep Bülbülzade Mahallesi 2009–2024 kentsel gelişimi</strong>, <strong>Kahramanmaraş 2017–2024 arazi örtüsü</strong> (yerleşim +%11, orman +%1, tarım ve mera -%6; batıya yayılım) ve <strong>İslâhiye deprem sonrası heyelan set gölü</strong> (~3 km, İdilli/Değirmencik deresi) vakalarına dayanır.'
              ]
            }
          ],
          examTip: '5 aşamalı çözümleme zinciri sırasını unutmayın: 1) Birleştirme → 2) Çakıştırma → 3) Sorgulama → 4) Genelleştirme → 5) Sembolleştirme! Çöçelli Kara Yolu ise 6 Şubat 2023 depremi sonrası hasarın nedenini TKGM KML + MTA diri fay/yüzey kırığı çakıştırmasıyla inceleyen uygulamadır.',
          turkeyExample: 'TKGM Parsel Sorgu (KML), MTA Yer Bilimleri Portalı, OGM Materyal CBS Platformu ve TÜİK istatistikleri Türkiye’nin açık Web CBS ekosisteminin temel taşlarıdır.',
          worldExample: 'Yaşayan Atlas (Living Atlas) ve Sentinel-2 / Copernicus uydu verileri afet izleme ve kentsel değişimde küresel ücretsiz veri katmanları sunar.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 2.1 — Web CBS Çözümleme ve Kavram Eşleştirme (s. 47, 49)',
        matchingDesc: 'Veri veya analiz örneğini doğru Web CBS kavramıyla eşleştirin.',
        matching: [
          { left: 'Farklı kaynaklardaki bina verilerinin tek “yapı” katmanında toplanması', right: 'Birleştirme' },
          { left: 'Yol, içme suyu ve kanalizasyon katmanlarının üst üste açılması', right: 'Çakıştırma' },
          { left: 'Son 5 yılda inşa edilen binaların filtrelenerek seçilmesi', right: 'Sorgulama' },
          { left: 'Ulaşım haritasında ara sokakların çıkarılıp ana yolların bırakılması', right: 'Genelleştirme' },
          { left: 'Renk skalası ve sembol boyutlarıyla görsel temsil ayarlanması', right: 'Sembolleştirme' },
          { left: 'TKGM’den indirilen XML tabanlı parsel dosyasının MTA’da açılması', right: 'KML Katman Aktarımı' }
        ],
        tfTitle: 'Etkinlik 2.2 — Web Tabanlı CBS 12 Maddelik Doğru / Yanlış (s. 36)',
        trueFalse: [
          { statement: 'Web tabanlı CBS kullanımı için yüksek maliyetli lisanslı yazılım satın almak zorunludur.', answer: false, explanation: 'Yanlış. Birçok Web CBS uygulaması ücretsiz veya tarayıcı üzerinden düşük maliyetli erişim sunar.' },
          { statement: 'Kullanıcıdan mutlaka ayrıca özel ve pahalı mekânsal veri tabanı kurması istenir.', answer: false, explanation: 'Yanlış. Bulut sunucularındaki hazır temel ve tematik katmanlar doğrudan kullanılabilir.' },
          { statement: 'Temel Web CBS uygulamalarını kullanmak için ileri düzey uzmanlık ve teknik bilgi şarttır.', answer: false, explanation: 'Yanlış. Arayüzler geniş kitlelerin kolayca kullanabileceği biçimde tasarlanır.' },
          { statement: 'Web tabanlı CBS uygulamalarının hedef kitlesi genel olarak tüm kullanıcılardır.', answer: true, explanation: 'Doğru. Öğrencilerden vatandaşlara ve karar vericilere kadar herkes yararlanabilir.' },
          { statement: 'Web tabanlı CBS’nin bilgisayara kurulumu çok zor ve karmaşıktır.', answer: false, explanation: 'Yanlış. Ek kurulum gerektirmeden internet tarayıcısıyla çalışır.' },
          { statement: 'Temel harita çözümlemeleri için çok pahalı ve güçlü masaüstü donanımı gerekmez.', answer: true, explanation: 'Doğru. Kritik işlemler bulut sunucularda yürütülür.' },
          { statement: 'Web tabanlı CBS, masaüstü CBS’deki istenilen tüm gelişmiş çözümleme türlerini eksiksiz yapma imkânı verir.', answer: false, explanation: 'Yanlış. Web CBS masaüstüne göre daha sınırlı ve temel analiz araçları sunar.' },
          { statement: 'Web tabanlı CBS uygulamalarının kullanımı için genel ağ bağlantısı gerekir.', answer: true, explanation: 'Doğru. Veriler ve katmanlar bulut sunuculardan çevrim içi çekilir.' },
          { statement: 'Genel ağ erişiminin bulunduğu her yerden Web CBS haritalarına ulaşılabilir.', answer: true, explanation: 'Doğru. Telefon, tablet, bilgisayar ve akıllı tahtalardan eş zamanlı erişim mümkündür.' },
          { statement: 'Web tabanlı CBS çalışmaları emek ve zamandan önemli ölçüde tasarruf sağlar.', answer: true, explanation: 'Doğru. Otomatik güncelleme ve hızlı paylaşım büyük kolaylık sunar.' },
          { statement: 'Web tabanlı CBS uygulamaları yalnızca resmî devlet kurumları tarafından geliştirilmiştir.', answer: false, explanation: 'Yanlış. Akademik kurumlar, özel sektör ve açık kaynak toplulukları da geliştirir.' },
          { statement: 'Genel ağ sayesinde Web tabanlı CBS dünyadaki tüm kullanıcılara açık hâle gelebilir.', answer: true, explanation: 'Doğru. Açık veri paylaşımı küresel harita okuryazarlığını artırır.' }
        ],
        openQuestions: [
          {
            question: 'Göksu Havzası’nın 2000–2020 değişim tablosunda hangi sınıflarda en yüksek artış ve azalış yaşanmıştır? Bu durum yerleşmelerin kurulduğu alanlara dair ne gösterir?',
            modelAnswer: 'Yapılaşma +%110 artarken (191→402 km²) sulak alan seyrek bitki örtüsü -%54 (27→12 km²) ve tarım arazisi -%20 (263→210 km²) azalmıştır. Bu veri yerleşmelerin büyük ölçüde tarım ve sulak alanlar pahasına genişlediğini gösterir.'
          },
          {
            question: '6 Şubat 2023 Pazarcık Depremi sonrası hasar gören Çöçelli Kara Yolu analizinde TKGM KML dosyası ile MTA diri fay/yüzey kırığı katmanlarının çakıştırılması ne sağlar?',
            modelAnswer: 'Parsel sınırlarıyla (Ada 206, Parsel 1) jeolojik formasyon, en yakın diri fay segmenti ve 6 Şubat yüzey kırığına olan mesafe aynı haritada ölçülerek hasarın jeolojik nedenleri bilimsel olarak ortaya konur.'
          },
          {
            question: 'Web CBS’nin 5 aşamalı çözümleme zincirini sırasıyla yazıp İslâhiye heyelan set gölü örneğine uyarlayınız.',
            modelAnswer: '1) Birleştirme (eğim, fay, yol, dere verileri), 2) Çakıştırma (heyelan alanı ile İdilli/Değirmencik deresi ve karayolu), 3) Sorgulama (su altında kalan yol ve enerji direkleri), 4) Genelleştirme (ölçeğe göre sade gösterim), 5) Sembolleştirme (risk ve göl sınırının renkli temsili).'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 2.1 — Çöçelli Kara Yolu TKGM + MTA Çakıştırma Planı (s. 40–43)',
          description: '6 Şubat 2023 Pazarcık depremi sonrası hasar alan Çöçelli Kara Yolu analiz adımlarınızı kaydediniz.',
          fields: [
            { id: 'u2-ws-katman', label: '1. Kullandığım Web CBS Uygulamaları ve Katmanlar (TKGM, MTA)', placeholder: 'TKGM KML (Ada 206, Parsel 1), Jeolojik Formasyon, Diri Fay, 6 Şubat Yüzey Kırığı...' },
            { id: 'u2-ws-sorgu', label: '2. Uyguladığım Ölçüm ve Çözümleme Adımları', placeholder: 'Pazarcık merkez üssü–parsel mesafesi, diri fay ve yüzey kırığı uzaklığı...' },
            { id: 'u2-ws-etik', label: '3. Veri Doğrulama ve Mahremiyet Önlemim', placeholder: 'Parsel sahibi kişisel verilerini gizleme, resmî kaynak belirtme...' }
          ]
        },
        performanceTask: {
          title: '2. Ünite Performans Görevi — TÜİK 2008–2025 Hanehalkı Büyüklüğü Haritası (s. 44–46)',
          description: 'TÜİK portalından 2008 ve 2025 yıllarına ait “İllere göre ortalama hanehalkı büyüklüğü” Excel verisini indirip OGM Materyal CBS Platformu’nda iki tematik harita oluşturunuz ve bölgesel değişimi karşılaştırınız (4×25 = 100 puan).',
          rubric: [
            { criterion: 'Harita Okuma (25 Puan)', excellent: '25p — Tüm kartografik ögeler, renk skalası ve il değerleri doğru okunmuş.', good: '20p — Temel veriler doğru okunmuş.', needsWork: '5–15p — Harita okuma eksiklikleri var.' },
            { criterion: 'Harita Çözümleme (25 Puan)', excellent: '25p — 2008 ve 2025 dağılışındaki bölgesel farklar tutarlı çözümlenmiş.', good: '20p — Ana farklar belirtilmiş.', needsWork: '5–15p — Yüzeysel karşılaştırma.' },
            { criterion: 'Haritadan Çıkarım Yapma (25 Puan)', excellent: '25p — Değişimin sosyoekonomik nedenleri ve planlama etkileri gerekçelendirilmiş.', good: '20p — Temel çıkarımlar yapılmış.', needsWork: '5–15p — Neden-sonuç bağlantısı zayıf.' },
            { criterion: 'Harita Oluşturma (25 Puan)', excellent: '25p — Başlık, lejant, yön oku, etiketler ve estetik renk seçimi eksiksiz.', good: '20p — Temel harita ögeleri tam.', needsWork: '5–15p — Eksik veya okunaksız tasarım.' }
          ]
        },
        selfEval: {
          title: 'Kontrol Listesi — Web CBS Harita Uygulaması (s. 43, 46)',
          items: [
            'Koordinat sorgulayarak noktasal veriyi harita üzerinde gösterebiliyorum.',
            'TKGM’den indirdiğim KML dosyasını MTA veya başka bir Web CBS uygulamasında açabiliyorum.',
            'Birleştirme, çakıştırma, sorgulama, genelleştirme ve sembolleştirme adımlarını ayırt edebiliyorum.',
            'Haritamda başlık, lejant, yön oku ve veri kaynağına yer verip mahremiyete dikkat ediyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Web CBS (Web GIS)', def: 'Bulut bilişim ve genel ağ üzerinden kurulumsuz harita görüntüleme, temel analiz ve paylaşım sağlayan sistem.' },
        { term: 'Yaşayan Atlas', def: 'Bulut ortamında sürekli güncellenen hazır küresel uydu, iklim, afet ve tematik veri katmanları koleksiyonu.' },
        { term: 'Katman (Layer)', def: 'Aynı temadaki mekânsal verilerin üst üste bindirilip yönetilebildiği şeffaf harita düzlemi.' },
        { term: 'Öz Nitelik Tablosu', def: 'Haritadaki her coğrafi detaya ait nüfus, alan, yıl gibi sayısal ve sözel bilgilerin tutulduğu tablo.' },
        { term: 'Genelleme / Genelleştirme', def: 'Ölçek küçüldükçe veri boyutunu azaltıp haritanın okunabilirliğini korumak için detayların sadeleştirilmesi.' },
        { term: 'Detay', def: 'Haritada nokta, çizgi veya alan geometrisiyle temsil edilen coğrafi unsur.' }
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
        'Fırat Nehri girişinden başlayarak su döngüsü, 5 okyanus, göl/akarsu/buzul/yer altı kaynakları, Ramsar (14 alan) ve Çad Gölü vakasını; Türkiye’de 5 deniz yetki alanı (Bitişik Bölge dâhil), Mavi Vatan, GAP 2007–2024 ve Eğirdir Gölü Eylem Planı ile sorgular.',
      keywords: ['Deniz hukuku', 'Deniz yetki alanı', 'İç sular', 'Kara suları', 'Kıta sahanlığı', 'Mavi Vatan', 'Münhasır ekonomik bölge', 'Sınır oluşturan sular', 'Sınıraşan sular', 'Stratejik su yönetimi', 'Su kaynağı', 'Su kültürü', 'Sürdürülebilirlik', 'Tasarruf'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      skills: ['KB2.5 Sınıflandırma', 'SBAB8 Coğrafi Sorgulama', 'SBAB10 Harita'],
      topics: [
        {
          id: 'u3-t1',
          code: 'COĞ.11.3.1',
          title: 'Su Kaynakları',
          in2Hour: true,
          pages: 's. 56–68',
          outcome: 'Yeryüzündeki su kaynaklarını ölçütlere göre sınıflandırabilme.',
          processSteps: [
            'Yeryüzündeki su kaynaklarını sınıflandırabilmek için ölçütler belirler ve şema üzerinde sınıflandırır.',
            'Su döngüsü, tatlı su sınırlılığı (Çad Gölü) ve sulak alanların (Ramsar) korunma önemini değerlendirir.'
          ],
          homeworkTask: 'Türkiye’deki 14 Ramsar alanından birini (Kızılırmak Deltası, Göksu Deltası, Manyas, Sultan Sazlığı, Kuyucuk vb.) seçerek biyoçeşitlilik ve koruma sorunlarını yarım sayfalık bilgi kartında özetleyiniz.',
          sections: [
            {
              heading: '1. Su Döngüsü ve Yeryüzünde Suyun Dağılışı (s. 54–57)',
              paragraphs: [
                'Konuya <strong>Fırat Nehri</strong>’nin Mezopotamya uygarlıklarından günümüz sulama, enerji (Atatürk Barajı) ve balıkçılık kullanımına dönüşümüyle başlanır. Yaklaşık <strong>510 milyon km²</strong> yüz ölçümüne sahip Dünya’da sular <strong>%71 (361 mn km²)</strong>, karalar <strong>%29 (149 mn km²)</strong> yer kaplar; Kuzey Yarım Küre’de denizler %61, Güney Yarım Küre’de %81’dir.',
                'Toplam su varlığının <strong>%97,5’i tuzlu</strong>, yalnızca <strong>%2,5’i tatlı sudur</strong>. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, sadece <strong>%1,2’si</strong> göl ve akarsu gibi erişilebilir yüzey tatlı sularındadır.'
              ],
              table: {
                headers: ['Sınıflandırma Ölçütü', 'Alt Kategoriler', 'Dünya ve Türkiye Örnekleri'],
                rows: [
                  ['Kimyasal Özellik', 'Tuzlu, Tatlı, Sodalı, Acı', 'Kızıldeniz ~‰41, Baltık ~‰2 · Tatlı: Beyşehir, Eğirdir · Sodalı: Van · Tuzlu: Tuz Gölü'],
                  ['Konum / Bulunduğu Yer', 'Yüzey & Yer Altı Suları', '5 Okyanus (Arktik, Atlas, Büyük, Güney, Hint); iç/kenar deniz; akifer ve 5 kaynak türü'],
                  ['Akış Durumu', 'Durgun (Lentik) & Akıcı (Lotik)', 'Göller, barajlar, bataklıklar ↔ Amazon, Kongo, Ganj, Fırat, Kızılırmak'],
                  ['Oluşum Biçimi', 'Doğal & Yapay', 'Doğal: Baykal, Van, Dicle · Yapay: Atatürk, Yusufeli, Ilısu barajları']
                ]
              }
            },
            {
              heading: '2. Okyanuslar, Göller, Akarsular, Buzullar ve Yer Altı Kaynakları (s. 58–65)',
              bullets: [
                '<strong>Okyanus ve Deniz Akıntıları:</strong> İç denizler (Karadeniz, Akdeniz) ve kenar denizler (Doğu/Japon Denizi, Karayip). Ekvator ~25 °C, kutup -2 °C; <em>Gulf Stream</em> sıcak, <em>Labrador</em> soğuk akıntısı; Karadeniz–Akdeniz ters yönlü üst/alt akıntıları.',
                '<strong>Göl Oluşumları ve Rekorlar:</strong> <em>Yerlikaya</em> (tektonik, volkanik, buzul, meteorit, karstik), <em>Set</em> (lav, heyelan, alüvyal, kıyı, moren, traverten, buzul, resif, yapay) ve <em>Relikt</em>. Rekorlar: <strong>Hazar (386.400 km²)</strong> en büyük, <strong>Baykal (1.740 m)</strong> en derin, <strong>Lut (-394 m)</strong> en alçak, <strong>Titicaca (~3.810 m)</strong> en yüksek büyük göl.',
                '<strong>Akarsu Rejimleri & Sınıraşan Sular:</strong> <em>Amazon/Kongo</em> düzenli, <em>Ganj/Mekong</em> düzensiz rejimli. Dünya genelinde <strong>260’tan fazla</strong> sınıraşan havzada dünya nüfusunun <strong>~%40’ı</strong> yaşar.',
                '<strong>Buzullar & Yer Altı Kaynakları:</strong> En eski buzullar Antarktika’da, KYK en geniş örtü Grönland’da (GLIMS/WGMS izleme). 5 kaynak türü: <em>karstik (voklüz), artezyen, yamaç, fay ve gayzer</em> (gayzer Türkiye’de yoktur).'
              ]
            },
            {
              heading: '3. Bilgi Kutusu: Türkiye Akarsularının 7 Genel Özelliği (s. 61)',
              bullets: [
                '<strong>1)</strong> Akış hızları yüksektir. &nbsp; <strong>2)</strong> Boyları kısadır. &nbsp; <strong>3)</strong> Debileri genellikle düşüktür.',
                '<strong>4)</strong> Denge profiline ulaşmamışlardır. &nbsp; <strong>5)</strong> Hidroelektrik enerji (HES) potansiyelleri fazladır.',
                '<strong>6)</strong> Rejimleri çoğunlukla düzensizdir. &nbsp; <strong>7)</strong> Yük gemisi ulaşımına elverişli değildir.'
              ]
            },
            {
              heading: '4. Ramsar Sulak Alanları ve Çad Gölü Vaka İncelemesi (s. 63–67)',
              paragraphs: [
                '<strong>Ramsar Sözleşmesi (1971, Türkiye onayı 1994):</strong> Gelgit anında <strong>6 metreyi geçmeyen</strong> sular ile bataklık, sazlık, ıslak çayır ve turbalıkları korur. Dünyada <strong>2.400+ Ramsar alanı (2,5 mn km²)</strong> vardır (ilk alan: 1974 Avustralya Cobourg Yarımadası; en geniş: Bolivya 148 bin km²). <strong>Türkiye’de 14 Ramsar alanı (184.487 ha)</strong>, <strong>53 Ulusal</strong> ve <strong>9 Mahallî Önem Taşıyan Sulak Alan</strong> bulunur.',
                '<strong>Çad Gölü Vaka İncelemesi (s. 67):</strong> Çad, Kamerun, Nijer ve Nijerya arasındaki göl, <strong>1964–1990 döneminde ~10 kat küçülmüştür (25.000 km² → 2.000 km²)</strong>. 30 milyondan fazla insan etkilenmekte, halkın %80’i tarım-hayvancılık-balıkçılıkla geçinmektedir; salgın hastalık, kıtlık, göç ve biyoçeşitlilik kaybı artmıştır.'
              ]
            }
          ],
          examTip: 'Türkiye’nin 14 Ramsar alanı (184.487 ha) yanında 53 Ulusal + 9 Mahallî sulak alanı vardır. Çad Gölü’nün 1964–1990 arasında 25.000 km²’den 2.000 km²’ye düşmesi (~10 kat küçülme) tatlı su sınırlılığının ana vakasıdır.',
          turkeyExample: 'Beyşehir ve Eğirdir gideğenli tatlı su gölleri; Tuz Gölü kapalı havza tuzlu gölü; Van Gölü sodalı göldür. Sınırlarımız içindeki en uzun akarsu Kızılırmak (1.355 km), toplam uzunluğu en fazla olan Fırat’tır (2.800 km).',
          worldExample: 'Hazar (386.400 km²), Baykal (1.740 m derinlik), Lut (-394 m) ve Titicaca (~3.810 m) gölleri ile Amazon (düzenli) – Ganj (düzensiz) nehir rejimleri temel küresel karşılaştırmalardır.'
        },
        {
          id: 'u3-t2',
          code: 'COĞ.11.3.2',
          title: 'Türkiye’deki Su Kaynaklarının Etkileri',
          in2Hour: true,
          pages: 's. 69–81',
          outcome: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerini sorgulayabilme.',
          processSteps: [
            'Deniz yetki alanlarını (5 profil), Mavi Vatan’ı ve stratejik su yönetimini çözümler.',
            '4 çalışma grubuyla Türkiye’nin su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerini sorgular.'
          ],
          homeworkTask: 'Fırat, Dicle, Meriç veya Asi nehirlerinden birini seçerek doğduğu ve geçtiği ülkeleri, su kullanım amaçlarını ve Türkiye açısından politik/ekonomik önemini 10–12 cümleyle yazınız.',
          sections: [
            {
              heading: '1. Beş Deniz Yetki Alanı Profili ve Mavi Vatan (s. 69–70)',
              paragraphs: [
                'Üç tarafı denizlerle çevrili (8.333 km kıyı) Türkiye’nin denizlerdeki egemenlik ve haklarının bütünü <strong>Mavi Vatan</strong> doktrinidir (<strong>1 deniz mili = 1.852 m</strong>). Ege Denizi’nin yarı kapalı ve çok adalı yapısı nedeniyle 12 mil kuralının açık deniz çıkışını daraltacağı gerekçesiyle Türkiye 1982 BMDHS’ye taraf olmamıştır.'
              ],
              table: {
                headers: ['Deniz Yetki Alanı', 'Ölçü / Sınır', 'Hukuki ve Coğrafi Kapsam'],
                rows: [
                  ['1. İç Sular', 'Esas hattın kara tarafı', 'Koy, körfez, liman, boğaz ve Marmara Denizi (tam egemenlik).'],
                  ['2. Kara Suları', 'Karadeniz/Akdeniz 12 nm · Ege 6 nm', 'Esas hattan açık denize egemen deniz kuşağı ve ulusal hava sahası.'],
                  ['3. Bitişik Bölge', '24 deniz mili (nm)', 'Gümrük, maliye, göç ve sağlık denetim yetkisi alanı.'],
                  ['4. Kıta Sahanlığı', '~200 m derinliğe kadar doğal uzantı', 'Deniz tabanı/altı kaynak hakları; ilan edilmese de doğuştan vardır.'],
                  ['5. Münhasır Ekonomik Bölge (MEB)', '200 deniz miline (nm) kadar', 'İlan edilerek su sütunu ve tabandaki canlı/cansız tüm ekonomik haklar.']
                ]
              }
            },
            {
              heading: '2. Dört Boyutlu Etki, GAP (2007–2024) ve Eğirdir Gölü Eylem Planı (s. 71–80)',
              bullets: [
                '<strong>Çevresel (1. Grup):</strong> Ekosistem, iklim, biyoçeşitlilik, Ramsar alanları ve <strong>Eğirdir Gölü Su Eylem Planı</strong> (s. 80: 3 stratejik hedef — etkin/adil kullanım, bilimsel yönetim, doğal denge — ve 13 eylem: modern sulama, ürün deseni, yer altı suyu disiplini, sediment/pestisit kontrolü).',
                '<strong>Ekonomik (2. Grup):</strong> Tarım, sanayi, HES, turizm, ticaret, ulaşım ve <strong>GAP (DSİ 2024 verileri, s. 78):</strong> 22 baraj, 19 HES, 1,8 mn ha sulama hedefi, 27 milyar kWh/yıl elektrik. <em>2007 → 2024 dönüşümü:</em> sulanan arazi <strong>272.697 → 675.250 ha</strong>, traktör <strong>51.739 → 181.216</strong>, iş gücüne katılım <strong>%34 → %46,7</strong>, ihracat <strong>3,3 → 12,31 milyar $</strong>, nüfus yoğunluğu <strong>95 → 125 kişi/km²</strong>.',
                '<strong>Politik (3. Grup):</strong> Uluslararası anlaşmalar, Mavi Vatan, sınıraşan sular (Fırat, Dicle, Kura, Aras, Çoruh, Meriç, Asi), sınır oluşturan sular (Meriç, Aras, Arpaçay), 2019 Türkiye–Libya Anlaşması ve KKTC Su Temin Projesi.',
                '<strong>Sosyokültürel (4. Grup):</strong> Uygarlıkların doğuşu, vakıf çeşmeleri, sebiller, şadırvanlar, su kültürü, göç ve su sporları (rafting).'
              ]
            }
          ],
          examTip: 'Deniz yetki alanı profilinde Bitişik Bölge (24 nm) ve 1 deniz mili = 1.852 m bilgisini unutmayın! GAP’ta sulanan alan (272.697→675.250 ha) ve ihracat (3,3→12,31 milyar $) artışı ekonomik/sosyal kalkınmanın somut kanıtıdır.',
          turkeyExample: 'Mersin Anamur Alaköprü Barajı’ndan KKTC Geçitköy Barajı’na askılı boru hattıyla su taşınan KKTC Su Temin Projesi ve Eğirdir Gölü’nün 13 maddelik Su Eylem Planı öne çıkar.',
          worldExample: 'Nil Havzası’nda (Mısır–Sudan–Etiyopya) ve İndus/Colorado havzalarında sınıraşan su paylaşımı bölgesel istikrar ve su diplomasisinin önemini gösterir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 3.1 — Su Kaynaklarını Sınıflandırma & Mavi Vatan (s. 66, 79)',
        matchingDesc: 'Sol sütundaki kavram veya akarsuyu doğru tanım/özellikle eşleştirin.',
        matching: [
          { left: 'Meriç, Aras ve Arpaçay', right: 'Sınır oluşturan akarsular' },
          { left: 'Fırat, Dicle, Çoruh ve Kura', right: 'Türkiye’den doğan sınıraşan sular' },
          { left: 'Bitişik Bölge', right: '24 nm’ye kadar gümrük ve güvenlik denetimi alanı' },
          { left: 'Kıta Sahanlığı', right: 'Doğal uzantı gereği ilan şartı olmayan deniz tabanı hakkı' },
          { left: 'Münhasır Ekonomik Bölge (MEB)', right: '200 deniz miline kadar ilan edilen ekonomik yetki alanı' },
          { left: 'Alaköprü – Geçitköy Boru Hattı', right: 'KKTC Su Temin Projesi' }
        ],
        tfTitle: 'Etkinlik 3.2 — Su Kaynakları ve Mavi Vatan Doğru / Yanlış',
        trueFalse: [
          { statement: 'Dünya’daki tatlı su varlığının en büyük payı buzullardadır (%68,7); yüzey tatlı suları yalnızca %1,2’dir.', answer: true, explanation: 'Doğru. Yer altı suları ise %30,1 payla ikinci büyük depodur.' },
          { statement: 'Türkiye 1994’te Ramsar Sözleşmesi’ni onaylamıştır ve 14 Ramsar sulak alanına sahiptir.', answer: true, explanation: 'Doğru. Toplam 184.487 ha Ramsar alanının yanında 53 ulusal ve 9 mahallî sulak alan bulunur.' },
          { statement: 'Çad Gölü 1964–1990 yılları arasında yaklaşık 10 kat büyüyerek yeni deniz oluşturmuştur.', answer: false, explanation: 'Yanlış. Aksine 25.000 km²’den 2.000 km²’ye (~10 kat) küçülmüştür.' },
          { statement: 'Türkiye’deki akarsular genel olarak denge profiline ulaşmış ve yük gemisi ulaşımına çok elverişlidir.', answer: false, explanation: 'Yanlış. Boyları kısa, akış hızları ve eğimleri yüksek olduğundan denge profiline ulaşmamıştır.' },
          { statement: 'Ege Denizi’nde 12 mil kara suyu kuralının açık deniz çıkışını engelleyecek olması Türkiye’nin 1982 BMDHS’ye taraf olmama nedenidir.', answer: true, explanation: 'Doğru. Türkiye Karadeniz/Akdeniz’de 12, Ege’de 6 mil uygular.' }
        ],
        openQuestions: [
          {
            question: 'DSİ 2024 verilerine göre GAP’ın 2007–2024 arası tarımsal, ekonomik ve demografik değişimlerini değerlendiriniz.',
            modelAnswer: 'Sulanan arazi 272.697 ha’dan 675.250 ha’ya, traktör sayısı 51.739’dan 181.216’ya, iş gücüne katılım %34’ten %46,7’ye, ihracat 3,3’ten 12,31 milyar dolara ve nüfus yoğunluğu 95’ten 125 kişi/km²’ye yükselmiştir. Bu artış bölgesel kalkınmayı ve istihdamı güçlendirmiştir.'
          },
          {
            question: 'Çad Gölü’nün 1964–1990 arasında 25.000 km²’den 2.000 km²’ye küçülmesinin bölge halkı üzerindeki etkilerini yazınız.',
            modelAnswer: '30 milyondan fazla insan etkilenmekte, %80’i tarım/hayvancılık/balıkçılıkla geçinen halkta kıtlık, kolera/tifo gibi sağlık sorunları, göç, kaynak çatışmaları ve biyoçeşitlilik kaybı yaşanmaktadır.'
          },
          {
            question: 'Eğirdir Gölü Su Eylem Planı’ndaki 3 stratejik hedefi ve 4 koruma uygulamasını belirtiniz.',
            modelAnswer: 'Hedefler: suyu etkin/adil kullanmak, yer altı ve yer üstü sularını bilimsel yönetmek, doğal dengeyi korumak. Uygulamalar: sulama tesislerinin yenilenmesi, ürün deseni yönetimi, yer altı suyu disiplini, pestisit/kimyasal gübre kirliliğinin önlenmesi ve su verimliliği eğitimi.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 3.1 — Su Kaynaklarının Sürdürülebilirliği 3 İstasyon (s. 68–69)',
          description: 'Sınıf içi istasyon tekniğindeki 3 istasyon çıktınızı kaydediniz (her 5 dakikada istasyon rotasyonu).',
          fields: [
            { id: 'u3-ws-ist1', label: '1. İstasyon — Slogan Oluşturma (Su Tasarrufu ve Farkındalık)', placeholder: 'Örn. Bugün koruduğun her damla, yarının nefesidir...' },
            { id: 'u3-ws-ist2', label: '2. İstasyon — Öykü Yazma (Kısa Çad Gölü / Su Tasarrufu Öyküsü)', placeholder: 'Su kaynaklarının kısıtlılığını anlatan kısa bir hikâye özeti...' },
            { id: 'u3-ws-ist3', label: '3. İstasyon — Poster Tasarımı (Görsel Fikir ve Ana Mesajlar)', placeholder: 'Poster başlığı, çizilecek grafik/sembol ve 3 tasarruf maddesi...' }
          ]
        },
        performanceTask: {
          title: '3. Ünite Performans Görevi — Su Kaynağı Değişim ve Yönetim Raporu (s. 73–75)',
          description: 'Türkiye’den seçtiğiniz bir su kaynağının kullanımını, yönetimini ve zaman içi değişimini raporlaştırıp sununuz (s. 74 analitik rubrik: 4 ölçüt × 25 = 100 puan).',
          rubric: [
            { criterion: 'Bilgi Toplama (25 Puan)', excellent: '25p — DSİ, harita ve güvenilir kaynaklardan zengin veri toplanmış.', good: '15p — Temel veriler yeterli.', needsWork: '5–10p — Veri ve kaynak eksik.' },
            { criterion: 'Bilgileri Düzenleme (25 Puan)', excellent: '25p — Çevresel, ekonomik, politik ve sosyokültürel etkiler sistemli düzenlenmiş.', good: '15p — Çoğu boyut düzenli aktarılmış.', needsWork: '5–10p — Dağınık anlatım.' },
            { criterion: 'Rapor Hazırlama (25 Puan)', excellent: '25p — Neden-sonuç, kaynakça ve görsel materyaller eksiksiz.', good: '15p — Düzenli ancak kısmi eksik.', needsWork: '5–10p — Eksik rapor düzeni.' },
            { criterion: 'Sunum Yapma (25 Puan)', excellent: '25p — Akıcı, zamanında ve etkileşimli sunum.', good: '15p — Anlaşılır sunum.', needsWork: '5–10p — Hazırlıksız sunum.' }
          ]
        },
        selfEval: {
          title: 'Grup & Öz Değerlendirme Formu — 7 Ölçüt (s. 72–73, 75)',
          items: [
            'Yardımlaşma ve dinleme kurallarına uyarak grup içi iş birliği yaptım.',
            'Çalışmaya etkin katıldım ve zamanı verimli kullandım.',
            'Sorgulama, saygı ve bilgi paylaşımı ilkelerini gözettim.',
            'Su döngüsü, Ramsar alanları ve 5 deniz yetki alanını doğru açıklayabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Deniz Yetki Alanı', def: 'Kıyı devletinin denizde ve tabanında egemenlik veya ekonomik hak kullandığı kuşaklar (iç sular, kara suları, bitişik bölge, kıta sahanlığı, MEB).' },
        { term: 'Deniz Hukuku', def: 'Devletlerin denizlerdeki egemenlik, ulaşım, kaynak ve sınır yetkilerini düzenleyen uluslararası kurallar bütünü.' },
        { term: 'Bitişik Bölge', def: 'Kara sularının dış sınırından 24 deniz miline kadar uzanan gümrük, maliye, göç ve sağlık denetim alanı.' },
        { term: 'Mavi Vatan', def: 'Türkiye’nin çevre denizlerindeki kara suları, kıta sahanlığı ve MEB haklarının bütününü ifade eden stratejik doktrin.' },
        { term: 'Stratejik Su Yönetimi', def: 'Suyun gıda, enerji ve ulusal güvenlik boyutlarını gözeterek sürdürülebilir, verimli ve hakkaniyetli biçimde yönetilmesi.' },
        { term: 'Su Kültürü', def: 'Toplumların suyla kurduğu tarihî, mimari, sanatsal ve günlük yaşam değerleri (çeşme, sebil, şadırvan, tasarruf geleneği).' }
      ]
    }
  );
})();
