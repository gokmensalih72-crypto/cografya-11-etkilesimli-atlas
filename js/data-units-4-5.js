(function () {
  window.COG11 = window.COG11 || {};
  window.COG11.UNITS = window.COG11.UNITS || [];

  window.COG11.UNITS.push(
    {
      id: 'unite-4',
      number: 4,
      title: 'Beşerî Sistemler ve Süreçler',
      shortTitle: 'Beşerî Sistemler (Yerleşmeler)',
      color: '#be5430',
      image: './images/unit4.jpg',
      pages: 'Sayfa 82–109',
      hours4: 12,
      hours2: 6,
      labId: 'lab-4',
      labTitle: 'Yerleşmelerin Mekânsal Deseni, Hiyerarşisi ve Etki Alanı Çözümleyicisi',
      summary:
        'Türkiye ve dünyadaki yerleşmelerin mekânsal organizasyonunu (desen, fonksiyonel bölgeler, mekânsal geçiş, bağlantı ve hiyerarşi) çözümler; yerel, bölgesel ve küresel etki alanlarını sorgular.',
      keywords: ['Mekânsal organizasyon', 'Mekânsal desen', 'Mekânsal hiyerarşi', 'Mekânsal etki', 'Mekânsal geçiş', 'Konum', 'Yerleşme', 'Akıllı şehir'],
      values: ['D5. Duyarlılık', 'D3. Çalışkanlık', 'SDB2.2 İş Birliği'],
      skills: ['SBAB7 Mekânsal Düşünme', 'SBAB8 Coğrafi Sorgulama', 'SBAB10.3 Haritadan Çıkarım Yapma'],
      topics: [
        {
          id: 'u4-t1',
          code: 'COĞ.11.4.1',
          title: 'Yerleşmelerin Mekânsal Organizasyonları',
          in2Hour: true,
          pages: 's. 84–94',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin mekânsal organizasyonunu çözümleyebilme.',
          processSteps: [
            'Yerleşmeleri oluşturan unsurların mekânsal desenini (düzenli, kümelenmiş, rassal vb.) algılar.',
            'Mekânsal organizasyon üzerinde etkili coğrafi koşulları tanımlar; benzer bölgeleri, mekânsal geçişi, bağlantıları ve hiyerarşiyi çözümler.',
            'Türkiye ve dünya örneklerini benzerlik ve farklılıklarına göre karşılaştırır.'
          ],
          sections: [
            {
              heading: '1. Mekânsal Organizasyon ve Mekânsal Desen Türleri',
              paragraphs: [
                'Bir yerleşmeyi oluşturan konut, ticaret (MİA), sanayi, ulaşım, yeşil alan ve kamusal hizmet birimlerinin arazi üzerindeki diziliş düzeni ile aralarındaki işlevsel bağlara <strong>mekânsal organizasyon</strong> denir. Uydu görüntüleri ve haritalar incelendiğinde yerleşmelerin belirli mekânsal desenler oluşturduğu görülür.'
              ],
              table: {
                headers: ['Mekânsal Desen Türü', 'Görünüm ve Oluşum Koşulları', 'Türkiye ve Dünya Örnekleri'],
                rows: [
                  ['Düzenli (Izgara / Planlı)', 'Birbirini dik kesen cadde ve bloklardan oluşur; düz topoğrafyada planlı gelişir.', 'Barselona (Eixample), New York (Manhattan), Atakum/Samsun, Eskişehir yeni yerleşimleri'],
                  ['Kümelenmiş (Toplu)', 'Su kaynağı, verimli ova, kale veya kavşak etrafında sıkı yoğunlaşma görülür.', 'İç Anadolu ve Güneydoğu Anadolu köyleri, Konya ve Kayseri tarihî çekirdekleri'],
                  ['Rassal / Dağınık', 'Engebeli arazi, parçalı tarım toprağı ve bol su kaynağı nedeniyle evler birbirinden uzaktır.', 'Doğu Karadeniz (Rize, Trabzon, Artvin) kırsal yerleşmeleri, Alp dağ köyleri'],
                  ['Çizgisel (Hat Boyu)', 'Akarsu vadisi, kıyı şeridi veya ana kara/demir yolu ekseninde uzunlamasına uzanır.', 'Karadeniz kıyı kentleri, Nil Vadisi yerleşmeleri, Amasya (Yeşilırmak vadisi)'],
                  ['Dairesel / Işınsal', 'Merkezî bir meydandan çevreye doğru halkalar ve ışınsal bulvarlarla açılır.', 'Paris, Moskova, Eskişehir/Ankara’nın ana aks kavşakları, Konya (düz ova üzerinde dairesel gelişim)']
                ]
              }
            },
            {
              heading: '2. Fonksiyonel Bölgeler, Mekânsal Geçiş ve Hiyerarşi',
              paragraphs: [
                'Şehir içi arazi kullanımında benzer özellikteki alanlar fonksiyonel bölgeler oluşturur: <strong>Merkezî İş Alanı (MİA / CBD)</strong>, konut bölgeleri, organize sanayi bölgeleri, lojistik/liman sahaları ve rekreasyon alanları. Bu bölgeler keskin duvarlarla değil, birbiri içine geçen <strong>mekânsal geçiş kuşaklarıyla</strong> (ör. kent–kır çeperi, konut–ticaret karma kuşağı) bağlanır.',
                '<strong>Mekânsal Hiyerarşi:</strong> Yerleşmeler sundukları mal ve hizmet çeşitliliğine göre basamaklı bir sıralama oluşturur: <em>Köy/Mahalle → Belde/Kasaba → İlçe Merkezi → İl Merkezi → Bölgesel Metropol → Küresel Megakent</em>. Üst basamaktaki merkezler (ör. üniversite hastanesi, uluslararası havalimanı) daha geniş bir hinterlanda hizmet verir.'
              ],
              bullets: [
                '<strong>Afetlere Dirençli Planlama:</strong> Doğru mekânsal organizasyon; fay zonlarını yeşil alan/toplanma alanı olarak ayırır, acil ulaşım akslarını açık tutar ve kaynak-zaman verimliliği sağlar.',
                '<strong>Akıllı Şehirler:</strong> Akıllı ulaşım, yenilenebilir enerji mikro şebekeleri, akıllı atık ve su yönetimiyle mekânsal organizasyonu dijitalleştiren kentlerdir (ör. Singapur, Kopenhag, Konya/Gaziantep/İstanbul akıllı şehir projeleri).'
              ]
            }
          ],
          examTip: 'Uydu görüntüsü veya harita sorularında: Su az + düz arazi → Kümelenmiş (Toplu) desen; Su bol + engebeli arazi → Dağınık desen; Vadi/kıyı/yol boyunca → Çizgisel desen; Dik kesişen planlı bloklar → Düzenli (Izgara) desen!',
          turkeyExample: 'Amasya’nın Yeşilırmak Vadisi boyunca çizgisel, Konya’nın düz ovada dairesel/ışınsal, Rize köylerinin engebe ve yağış nedeniyle dağınık yerleşim göstermesi coğrafi koşulların mekânsal desene etkisini kanıtlar.',
          worldExample: 'İspanya’daki Barselona’nın Ildefons Cerdà tarafından tasarlanan sekizgen bloklu ızgara planı (Eixample) ile Brezilya’nın sıfırdan uçak biçiminde planlanan başkenti Brasilia, düzenli mekânsal organizasyonun ders kitabı örnekleridir.'
        },
        {
          id: 'u4-t2',
          code: 'COĞ.11.4.2',
          title: 'Yerleşmelerin Etki Alanları',
          in2Hour: false,
          pages: 's. 95–102',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin etki alanını sorgulayabilme.',
          processSteps: [
            'Yerleşmelerin diğer mekânlara etkisini şekillendiren ulaşım, ekonomik, idari, siyasi, sosyal ve kültürel faktörleri araştırır.',
            'Türkiye ve dünyadaki örnek yerleşmeleri yerel, bölgesel ve küresel etki ölçeğine göre sınıflandırıp çıkarım yapar.'
          ],
          sections: [
            {
              heading: '1. Yerleşmelerin Etki Alanını Belirleyen Faktörler',
              paragraphs: [
                'Bir yerleşmenin çevresindeki veya dünyanın uzak köşelerindeki mekânları ekonomik, kültürel, siyasi ya da teknolojik açıdan etkileme gücüne <strong>etki alanı (hinterland)</strong> denir. Bir şehrin nüfusunun çok olması tek başına küresel etki yaratmaz; etki alanını asıl büyüten unsur sahip olduğu <strong>fonksiyonların çeşitliliği ve küresel bağlantılarıdır</strong>.'
              ],
              bullets: [
                '<strong>Ekonomik & Finansal Güç:</strong> Borsalar, çok uluslu şirket merkezleri, sanayi ve liman ticareti (New York, Londra, Tokyo, Şanghay, İstanbul).',
                '<strong>Siyasi & İdari Merkezlik:</strong> Başkentler ve uluslararası örgüt merkezleri (Ankara, Brüksel, Cenevre, Washington D.C.).',
                '<strong>Kültürel, Dinî & Bilimsel Çekim:</strong> İnanç merkezleri (Mekke, Medine, Kudüs, Roma/Vatikan), köklü üniversiteler (Oxford, Cambridge) ve sanat/moda merkezleri (Paris, Milano).'
              ]
            },
            {
              heading: '2. Ölçeğine Göre Yerleşme Etki Alanları',
              table: {
                headers: ['Etki Ölçeği', 'Temel Özellikleri', 'Türkiye Örnekleri', 'Dünya Örnekleri'],
                rows: [
                  ['Yerel Etki Alanı', 'Genellikle tarım, hayvancılık veya sınırlı hizmet sunar; etkisi yakın köy/ilçelerle sınırlıdır.', 'Bayburt, Ardahan, Tunceli, Kırşehir, küçük tarım kasabaları', 'Küçük kırsal kasabalar, yerel tarım yerleşmeleri'],
                  ['Bölgesel Etki Alanı', 'Gelişmiş sanayi, üniversite, sağlık, lojistik veya turizmle bulunduğu bölge ve komşu illeri etkiler.', 'Ankara, İzmir, Gaziantep, Kayseri, Konya, Adana, Trabzon, Erzurum, Antalya', 'Tahran, Kiev, Kahire, Lagos, Barselona, Münih, Bakü'],
                  ['Küresel Etki Alanı', 'Finans, diplomasi, ticaret, ulaşım, kültür veya dinî fonksiyonlarıyla tüm dünyayı etkiler.', 'İstanbul (küresel ticaret, kültür, tarih, hava-deniz ulaşımı)', 'New York, Londra, Tokyo, Paris, Şanghay, Mekke, Medine, Roma, Singapur']
                ]
              }
            }
          ],
          examTip: 'Çok önemli ayırt edici nokta: Nüfusu 15–20 milyonu aşan bazı gelişmemiş metropoller (ör. Dhaka, Kinşasa) yüksek nüfuslarına rağmen "bölgesel" etkide kalırken; nüfusu çok daha az olan Cenevre, Zürih, Oxford veya Vatikan sahip oldukları özel fonksiyonlar nedeniyle "küresel" etki alanına sahiptir!',
          turkeyExample: 'İstanbul; iki kıtayı birleştiren stratejik konumu, uluslararası havalimanları, limanları, finans merkezi ve binlerce yıllık tarihî-kültürel mirasıyla Türkiye’nin küresel etki alanına sahip tek megakentidir. Gaziantep ve Kayseri ise sanayi-ticaret güçleriyle güçlü bölgesel merkezlerdir.',
          worldExample: 'Mekke ve Medine dinî fonksiyonlarıyla, Londra ve New York finans-borsa güçleriyle, Tokyo teknoloji ve ekonomiyle, Brüksel ise AB/NATO merkezi olarak siyasi fonksiyonuyla küresel etkiye sahiptir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 4.1 — Şehir ve Baskın Etki Ölçeği / Fonksiyonu Eşleştirme',
        matchingDesc: 'Örnek yerleşmeyi baskın mekânsal özelliği veya etki ölçeğiyle eşleştirin.',
        matching: [
          { left: 'İstanbul, New York, Londra, Tokyo', right: 'Küresel etki alanı (finans, ulaşım, kültür)' },
          { left: 'Mekke, Medine, Kudüs, Roma', right: 'Küresel etki alanı (dinî ve tarihî fonksiyon)' },
          { left: 'Gaziantep, Kayseri, İzmir, Erzurum', right: 'Bölgesel etki alanı (sanayi, ticaret, hizmet)' },
          { left: 'Doğu Karadeniz kırsal yerleşmeleri (Rize)', right: 'Dağınık (Rassal) mekânsal desen' },
          { left: 'Barselona (Eixample) ve Manhattan', right: 'Düzenli (Izgara) mekânsal desen' },
          { left: 'Amasya (Yeşilırmak Vadisi boyunca)', right: 'Çizgisel (Hat boyu) mekânsal desen' }
        ],
        tfTitle: 'Etkinlik 4.2 — Yerleşmeler Doğru / Yanlış',
        trueFalse: [
          { statement: 'Bir şehrin küresel etki alanına sahip olmasının tek şartı nüfusunun 10 milyonu geçmesidir.', answer: false, explanation: 'Yanlış. Nüfustan çok uluslararası finans, diplomasi, bilim, din veya ticaret fonksiyonları belirleyicidir (ör. Cenevre, Oxford, Mekke).' },
          { statement: 'Yerleşmelerde mekânsal hiyerarşi köy → kasaba → ilçe → il → metropol şeklinde hizmet çeşitliliğine göre sıralanır.', answer: true, explanation: 'Doğru. Üst kademeye çıkıldıkça hizmet çeşitliliği ve etki alanı büyür.' },
          { statement: 'Su kaynaklarının sınırlı ve arazinin düz olduğu yerlerde dağınık yerleşme deseni görülür.', answer: false, explanation: 'Yanlış. Su az ve arazi düzse evler su etrafında toplanır (kümelenmiş/toplu desen).' },
          { statement: 'Kent merkezindeki MİA ile kırsal çevre arasında fonksiyonel geçiş kuşakları bulunur.', answer: true, explanation: 'Doğru. Mekânsal geçiş alanları ticaret, konut ve tarım kullanımlarının kademeli değişimini gösterir.' },
          { statement: 'Akıllı şehir uygulamaları enerji tasarrufu, trafik optimizasyonu ve afet direnci açısından mekânsal organizasyonu iyileştirir.', answer: true, explanation: 'Doğru. Dijital sensör ve veri yönetimiyle kentsel kaynaklar verimli kullanılır.' }
        ],
        openQuestions: [
          {
            question: 'Nüfusu 200 bin civarında olan İsviçre’nin Cenevre kentinin küresel etki alanına sahip olmasını, nüfusu 10 milyonu geçen bazı kentlerin ise bölgesel etkide kalmasını nasıl açıklarsınız?',
            modelAnswer: 'Etki alanını belirleyen temel ölçüt nüfus büyüklüğü değil, kentin ürettiği uluslararası fonksiyonlardır. Cenevre; BM Avrupa Ofisi, Dünya Sağlık Örgütü, Kızılhaç ve küresel diplomasi/finans kuruluşlarına ev sahipliği yaptığı için aldığı kararlar tüm dünyayı etkiler.'
          },
          {
            question: 'Yaşadığınız şehrin mekânsal organizasyonunu (desen, fonksiyonel bölgeler, ulaşım bağlantıları ve etki ölçeği açısından) kısaca çözümleyiniz.',
            modelAnswer: 'Öğrenci kendi il/ilçesini ele alır: (1) Topoğrafya ve su kaynağına bağlı yerleşme deseni (ör. ova üzerinde dairesel veya kıyı/vadi boyunca çizgisel), (2) MİA, OSB, üniversite ve konut bölgelerinin dağılımı, (3) Çevre yolları/raylı sistem bağlantıları ve (4) Yerel/bölgesel/küresel etki ölçeği gerekçesiyle açıklanır.'
          }
        ],
        performanceTask: {
          title: '4. Ünite Performans Görevi — Yaşadığım Çevrenin Mekânsal Organizasyon Çözümlemesi',
          description: 'Uydu görüntüleri (Google Earth / TUCBS) üzerinden yaşadığınız ilçenin veya şehrin mekânsal desenini, fonksiyonel bölgelerini (konut, MİA, sanayi, yeşil alan), ulaşım bağlantılarını ve gelecek 20 yıl için sürdürülebilir akıllı şehir öngörülerinizi içeren bir sunum/poster hazırlayınız.',
          rubric: [
            { criterion: 'Mekânsal Desen ve Bölge Tespiti', excellent: 'Uydu görüntüsü üzerinde desen ve tüm fonksiyonel bölgeler doğru işaretlenmiş.', good: 'Ana bölgeler doğru tespit edilmiş.', needsWork: 'Harita/uydu görüntüsü analizi eksik.' },
            { criterion: 'Bağlantı ve Hiyerarşi İlişkisi', excellent: 'Ulaşım ağları, geçiş kuşakları ve etki ölçeği kanıtlarla açıklanmış.', good: 'Bağlantılar kısmen belirtilmiş.', needsWork: 'İlişki kurulmamış.' },
            { criterion: 'Gelecek Öngörüsü ve Dirençlilik', excellent: 'Afet direnci ve akıllı şehir ilkelerine dayalı özgün öneriler sunulmuş.', good: 'Genel kentsel öneriler verilmiş.', needsWork: 'Öngörü bölümü yok.' },
            { criterion: 'Sunum ve Görsel Düzen', excellent: 'Net harita lejandı, temiz tasarım ve akıcı sunum.', good: 'Düzenli sunum.', needsWork: 'Karışık ve okunaksız.' }
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Organizasyon', def: 'Bir yerleşmedeki konut, ticaret, sanayi, ulaşım ve yeşil alan birimlerinin mekânda düzenlenme ve işlevsel bağlanma biçimi.' },
        { term: 'Mekânsal Desen', def: 'Yerleşme birimlerinin harita veya uydu görüntüsünde oluşturduğu geometrik dağılış biçimi (düzenli, kümelenmiş, dağınık, çizgisel, dairesel).' },
        { term: 'Mekânsal Hiyerarşi', def: 'Yerleşmelerin nüfus ve sundukları hizmet çeşitliliğine göre köyden küresel megakente doğru basamaklı sıralanışı.' },
        { term: 'Mekânsal Etki (Hinterland)', def: 'Bir yerleşmenin ekonomik, siyasi, kültürel ve sosyal fonksiyonlarıyla etkilediği alanın genişliği (yerel, bölgesel, küresel).' }
      ]
    },

    {
      id: 'unite-5',
      number: 5,
      title: 'Ekonomik Faaliyetler ve Etkileri',
      shortTitle: 'Ekonomik Faaliyetler ve Etkileri',
      color: '#a8751f',
      image: './images/unit5.jpg',
      pages: 'Sayfa 110–175',
      hours4: 34,
      hours2: 14,
      labId: 'lab-5',
      labTitle: 'Türkiye Stratejik Madenler, Enerji Koridorları & Sanayi Yer Seçimi Stüdyosu',
      summary:
        'Yılın en kapsamlı ünitesidir: Tarımsal faaliyetler ve gıda güvencesi, sürdürülebilir tarım (Tarım 4.0), stratejik-kritik madenler (Bor, NTE), enerji dönüşümü & Türkiye enerji koridoru ve sanayileşmenin mekânsal etkilerini ele alır.',
      keywords: ['Gıda güvencesi', 'Gıda güvenliği', 'Tedarik zinciri', 'Tarım 4.0', 'Stratejik maden', 'Kritik maden', 'Yenilenebilir enerji', 'Enerji yönetimi', 'OSB', 'Endüstri 4.0', 'Ham madde'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'D13. Sağlıklı Yaşam', 'D5. Duyarlılık'],
      skills: ['SBAB8 Coğrafi Sorgulama', 'KB2.17 Değerlendirme', 'KB2.10 Çıkarım Yapma', 'SBAB4 Değişim ve Süreklilik'],
      topics: [
        {
          id: 'u5-t1',
          code: 'COĞ.11.5.1',
          title: 'Tarımsal Faaliyetler ve Gıda Güvencesi',
          in2Hour: true,
          pages: 's. 110–122',
          outcome: 'Tarımsal faaliyetleri gıda güvencesi açısından sorgulayabilme.',
          processSteps: [
            'Gıda güvencesi, gıda güvenliği ve tedarik zinciri kavramlarını ilişkilendirir.',
            'Küresel krizlerin (savaş, salgın, iklim değişikliği) tarım ve gıda tedarikine etkilerini çözümleyip Türkiye’nin rolünü değerlendirir.'
          ],
          sections: [
            {
              heading: '1. Gıda Güvencesi, Gıda Güvenliği ve Tedarik Zinciri Farkı',
              paragraphs: [
                'Bu üç kavram günlük dilde sık karıştırılsa da coğrafyada kesin ayrımlara sahiptir:'
              ],
              bullets: [
                '<strong>Gıda Güvencesi (Food Security):</strong> Tüm insanların her zaman, aktif ve sağlıklı bir yaşam için yeterli miktarda besleyici gıdaya fiziksel ve ekonomik olarak erişebilmesidir. 4 boyutu vardır: <em>Bulunabilirlik, Erişim, Kullanım, İstikrar</em>.',
                '<strong>Gıda Güvenliği (Food Safety):</strong> Gıdanın tarladan sofraya kadar fiziksel, kimyasal (pestisit/ağır metal) ve biyolojik tehlikelerden arındırılmış, sağlıklı ve hijyenik olmasıdır.',
                '<strong>Gıda Tedarik Zinciri:</strong> Üretim → hasat → depolama/soğuk zincir → işleme → lojistik/taşıma → dağıtım → tüketim halkalarının bütünüdür.'
              ]
            },
            {
              heading: '2. Küresel Krizler, Türkiye’nin Konumu ve Gıda İsrafı',
              paragraphs: [
                'Küresel iklim değişikliğine bağlı kuraklıklar, bölgesel savaşlar (ör. Rusya–Ukrayna Savaşı), salgın hastalıklar (COVID-19) ve enerji fiyat şokları küresel tedarik zincirini kırarak gıda fiyatlarını hızla yükseltmektedir.',
                '<strong>Türkiye’nin Stratejik Rolü:</strong> Dört mevsimin yaşandığı iklim çeşitliliği, verimli ovaları, boğazları ve üç kıtaya yakın konumuyla Türkiye hem güçlü bir tarım üreticisi hem de küresel <em>Tahıl Koridoru</em> gibi inisiyatiflerde kritik bir lojistik merkezdir. Dünyada üretilen gıdanın yaklaşık üçte biri israf edildiğinden gıda israfının önlenmesi gıda güvencesinin en hızlı çözümüdür.'
              ]
            }
          ],
          examTip: '"Gıda güvencesi = Yeterli miktara kesintisiz erişim (miktar/arz)", "Gıda güvenliği = Sağlıklı, temiz, zehirsiz olması (hijyen/kalite)". Bu ayrım yazılılarda neredeyse kesin sorulur!',
          turkeyExample: 'Türkiye, 2022–2023 Karadeniz Tahıl Koridoru anlaşmasında arabulucu ve denetleyici merkez olarak Afrika ve Orta Doğu’da milyonlarca insanın gıda krizine düşmesini önlemede kilit rol üstlenmiştir.',
          worldExample: 'FAO verilerine göre küresel gıda üretiminin yaklaşık %30’u hasat, lojistik ve tüketim aşamalarında kayıp veya israfa uğramaktadır.'
        },
        {
          id: 'u5-t2',
          code: 'COĞ.11.5.2',
          title: 'Tarım Uygulamalarında Sürdürülebilirlik',
          in2Hour: false,
          pages: 's. 123–133',
          outcome: 'Dünya ve Türkiye’deki tarım uygulamalarını sürdürülebilirlik ölçütlerine göre değerlendirebilme.',
          processSteps: [
            'Ekonomik, sosyal ve çevresel sürdürülebilirlik ölçütlerini belirler.',
            'Farklı tarım uygulamalarını (geleneksel, organik, iyi tarım, Tarım 4.0) bu ölçütlerle karşılaştırır ve Türkiye’nin seçili tarım ürünlerini değerlendirir.'
          ],
          sections: [
            {
              heading: '1. Sürdürülebilir Tarımın 3 Temel Ölçütü',
              bullets: [
                '<strong>Çevresel Sürdürülebilirlik:</strong> Toprak verimliliğini koruma, damla sulama ile su tasarrufu, aşırı kimyasal gübre/ilaçtan kaçınma, biyoçeşitliliği ve yerli tohumları koruma.',
                '<strong>Ekonomik Sürdürülebilirlik:</strong> Çiftçinin gelir istikrarı, yüksek verimlilik, kooperatifleşme ve katma değerli markalaşma.',
                '<strong>Sosyal Sürdürülebilirlik:</strong> Kırsal istihdamın korunması, genç nüfusun tarıma teşviki, adil çalışma koşulları ve sağlıklı gıda arzı.'
              ]
            },
            {
              heading: '2. Tarım 4.0 (Akıllı Tarım) ve Türkiye’nin Öne Çıkan Ürünleri',
              paragraphs: [
                '<strong>Tarım 4.0:</strong> Uydu görüntüleri, dronlar, toprak nem sensörleri, yapay zekâ destekli sulama/gübreleme, topraksız (hidroponik) seracılık ve dikey tarım teknolojileriyle daha az su ve arazi kullanarak daha yüksek ve temiz verim elde etme yaklaşımıdır.',
                '<strong>Türkiye’nin Dünya Lideri Olduğu Başlıca Ürünler:</strong> Fındık (dünya üretiminin ~%65’i), kuru incir, kuru kayısı, kiraz, ayva üretiminde 1. sırada; zeytin, elma, domates, Antep fıstığı ve narenciyede dünyanın ilk sıralarındadır. Ancak iklim değişikliğine bağlı kuraklık ve don risklerine karşı bu ürünlerde damla sulama, jeotermal seracılık ve akıllı tarım dönüşümü hayati önem taşır.'
              ]
            }
          ],
          examTip: 'Salma (vahşi) sulama hem suyu israf eder hem toprakta tuzlanmaya yol açar. Sürdürülebilir tarımda çözüm: Damla sulama + nöbetleşe ekim + organik/iyi tarım + Tarım 4.0 sensörleri!',
          turkeyExample: 'Afyonkarahisar, Denizli, İzmir ve Şanlıurfa’da yaygınlaşan jeotermal ısıtmalı topraksız modern seralar (Tarıma Dayalı İhtisas OSB’ler) sürdürülebilir Tarım 4.0’ın Türkiye’deki öncüleridir.',
          worldExample: 'İsrail ve Hollanda sınırlı arazi ve su kaynaklarına rağmen hassas damla sulama ve kapalı devre akıllı seracılıkla birim alandan en yüksek tarımsal verimi alan ülkeler arasındadır.'
        },
        {
          id: 'u5-t3',
          code: 'COĞ.11.5.3',
          title: 'Stratejik ve Kritik Madenler',
          in2Hour: false,
          pages: 's. 134–147',
          outcome: 'Dünya ve Türkiye’de bulunan stratejik-kritik madenlerin ülke ekonomileri ve ülkeler arası ilişkilerdeki yerine yönelik çıkarım yapabilme.',
          processSteps: [
            'Stratejik ve kritik madenleri tanımlar, Türkiye ve dünya dağılış haritalarını inceler.',
            'Bu madenlerin ülke ekonomileri, yüksek teknoloji ve uluslararası ilişkilerdeki etkisine yönelik çıkarımlar sunar.'
          ],
          sections: [
            {
              heading: '1. Stratejik Maden ve Kritik Maden Kavramları',
              paragraphs: [
                '<strong>Stratejik Maden:</strong> Bir ülkenin savunma sanayisi, enerji güvenliği ve ulusal bağımsızlığı için hayati önem taşıyan madenlerdir (ör. bor, uranyum, toryum, titanyum, krom, nadir toprak elementleri).',
                '<strong>Kritik Maden:</strong> Ekonomik önemi çok yüksek olan, buna karşılık arz riski (rezervin az sayıda ülkede toplanması veya ikamesinin zor olması) yüksek madenlerdir (ör. lityum, kobalt, grafit, nikel, nadir toprak elementleri, bakır, galyum).'
              ]
            },
            {
              heading: '2. Türkiye’nin Stratejik ve Kritik Maden Zenginliği',
              table: {
                headers: ['Maden', 'Türkiye’deki Başlıca Sahalar', 'Kullanım Alanı ve Stratejik Önemi'],
                rows: [
                  ['Bor Mineralleri', 'Eskişehir (Kırka), Balıkesir (Bigadiç), Kütahya (Emet), Bursa (Kestelek)', 'Dünya rezervinin ~%73’ü Türkiye’de! Savunma zırhı (bor karbür), roket yakıtı, cam, seramik, tarım, temiz enerji.'],
                  ['Nadir Toprak Elementleri (NTE)', 'Eskişehir (Beylikova — 694 milyon ton dev rezerv)', 'Elektrikli araç motoru, rüzgâr türbini mıknatısı, uydu, lazer, yarı iletken ve savunma elektroniği.'],
                  ['Lityum', 'Eskişehir Kırka & Bandırma (bor atıklarından geri kazanım)', 'Elektrikli araç (Togg vb.) ve mobil cihaz bataryalarının ana ham maddesi.'],
                  ['Krom', 'Elazığ (Guleman), Muğla (Fethiye-Köyceğiz), Bursa, Sivas, Adana', 'Paslanmaz çelik, savunma sanayisi ve yüksek ısıya dayanıklı alaşımlar.'],
                  ['Toryum & Uranyum', 'Eskişehir (Sivrihisar – Toryum), Yozgat/Manisa (Uranyum)', 'Yeni nesil nükleer enerji yakıtı potansiyeli.'],
                  ['Bakır, Demir & Boksit', 'Bakır: Artvin, Kastamonu, Rize · Demir: Sivas, Malatya · Boksit: Konya (Seydişehir)', 'Elektrik-elektronik kablolama, ağır sanayi, otomotiv ve havacılık alüminyumu.']
                ]
              }
            },
            {
              heading: '3. Küresel Kritik Maden Jeopolitiği',
              paragraphs: [
                'Yeşil enerji dönüşümü (güneş panelleri, rüzgâr türbinleri, elektrikli otomobiller) ve yapay zekâ çipleri kritik maden talebini katlamıştır. Kobaltın %70’inden fazlasının Kongo Demokratik Cumhuriyeti’nde, NTE işlemenin büyük kısmının Çin’de, lityum üçgeninin Güney Amerika’da (Şili–Arjantin–Bolivya) ve Avustralya’da yoğunlaşması ülkeler arası yeni ticaret ittifaklarını ve rekabeti tetiklemektedir.'
              ]
            }
          ],
          examTip: 'Ham maden satmak yerine uç ürüne dönüştürmek (ör. ham bor yerine bor karbür zırh veya bor atığından lityum karbonat üretmek) katma değeri onlarca kat artırır!',
          turkeyExample: 'Eskişehir Beylikova’da keşfedilen 694 milyon tonluk Nadir Toprak Elementleri (NTE) sahası, Çin’in Bayan Obo sahasından sonra dünyanın en büyük tek parça NTE rezervlerinden biridir.',
          worldExample: 'Avrupa Birliği "Kritik Ham Maddeler Yasası" ile tek bir ülkeye olan dışa bağımlılığı %65’in altına indirmeyi ve geri dönüşümü artırmayı hedeflemektedir.'
        },
        {
          id: 'u5-t4',
          code: 'COĞ.11.5.4',
          title: 'Enerji Kaynakları: Değişim, Süreklilik ve Enerji Koridoru',
          in2Hour: true,
          pages: 's. 148–155',
          outcome: 'Dünya ve Türkiye’deki enerji kaynaklarının kullanımında meydana gelen değişim ve sürekliliği algılayabilme.',
          processSteps: [
            'Enerji kaynaklarının tarihsel değişim ve gelişim sürecini (tarih şeridi) sıralar, neden ve sonuçlarını yorumlar.',
            'Türkiye’nin enerji koridoru rolünü, Mavi Vatan hidrokarbon kaynaklarını ve yenilenebilir enerji dönüşümünü öngörülerle sentezler.'
          ],
          sections: [
            {
              heading: '1. Enerji Kullanımında Değişim ve Süreklilik Tarih Şeridi',
              bullets: [
                '<strong>Sanayi Öncesi Dönem:</strong> Kas gücü, odun (biyokütle), su değirmenleri ve yelken (rüzgâr).',
                '<strong>18–19. Yüzyıl (1. Sanayi Devrimi):</strong> <em>Taş kömürü</em> ve buhar makinesi; demir-çelik ve tren çağı.',
                '<strong>20. Yüzyıl (2. Sanayi Devrimi):</strong> <em>Petrol ve doğal gaz</em>ın yükselişi; içten yanmalı motorlar, havacılık, petrokimya.',
                '<strong>20. Yüzyıl Ortası:</strong> <em>Hidroelektrik ve Nükleer enerji</em>nin küresel elektrik üretimine girişi.',
                '<strong>21. Yüzyıl (Yeşil Enerji Dönüşümü):</strong> <em>Güneş, rüzgâr, jeotermal, yeşil hidrojen ve batarya depolama</em> hızla büyürken fosil yakıtların payı kademeli azaltılmaya çalışılmaktadır (süreklilik: fosil yakıtlar hâlâ küresel enerjinin çoğunluğunu oluşturur; değişim: yeni kurulu gücün büyük kısmı yenilenebilirdir).'
              ]
            },
            {
              heading: '2. Türkiye’nin Enerji Koridoru Özelliği ve Mavi Vatan Enerjisi',
              paragraphs: [
                'Türkiye, dünyadaki kanıtlanmış petrol ve doğal gaz rezervlerinin yaklaşık %60’ına sahip Orta Doğu ve Hazar havzası ile en büyük tüketici pazar olan Avrupa Birliği arasında doğal bir <strong>enerji köprüsü ve ticaret merkezi (hub)</strong> konumundadır.'
              ],
              bullets: [
                '<strong>Başlıca Boru Hatları:</strong> TANAP (Trans Anadolu Doğal Gaz Boru Hattı – Azerbaycan/Şah Deniz → Avrupa), TürkAkım & Mavi Akım (Rusya → Karadeniz → Türkiye/Avrupa), BTC (Bakü–Tiflis–Ceyhan Ham Petrol), Kerkük–Yumurtalık (Irak).',
                '<strong>Mavi Vatan ve Yerli Hamleler:</strong> Karadeniz’de keşfedilen <em>Sakarya Gaz Sahası</em> (710+ milyar m³ rezerv), Şırnak <em>Gabar Dağı</em> petrol üretimi, Mersin <em>Akkuyu Nükleer Güç Santrali</em>, Konya <em>Karapınar GES</em> (Avrupa’nın en büyük güneş santrallerinden biri), Ege ve Marmara rüzgâr/jeotermal yatırımları.'
              ]
            }
          ],
          examTip: 'Sınavda "Enerji kaynaklarında DEĞİŞİM ve SÜREKLİLİK" sorulursa: Değişim = yenilenebilir kaynakların (güneş, rüzgâr) ve enerji çeşitliliğinin hızla artması; Süreklilik = enerji ihtiyacının kesintisiz büyümesi ve fosil kaynakların (petrol, doğal gaz, kömür) küresel ekonomide hâlâ büyük yer tutmasıdır.',
          turkeyExample: 'Türkiye’nin elektrik kurulu gücünde yenilenebilir enerji kaynaklarının (hidroelektrik + güneş + rüzgâr + jeotermal + biyokütle) payı %55’i aşarak Avrupa’da üst sıralara yükselmiştir.',
          worldExample: 'İzlanda elektriğinin neredeyse %100’ünü hidroelektrik ve jeotermalden, Norveç ise %90’dan fazlasını hidroelektrikten karşılamaktadır.'
        },
        {
          id: 'u5-t5',
          code: 'COĞ.11.5.5',
          title: 'Sanayileşmenin Mekânsal Etkileri',
          in2Hour: false,
          pages: 's. 156–165',
          outcome: 'Sanayi faaliyetlerinin mekânsal etkilerini sorgulayabilme.',
          processSteps: [
            'Sanayi tesislerinin kuruluş yerini etkileyen doğal ve beşerî faktörleri belirler.',
            'Sanayileşmenin sosyal, ekonomik ve çevresel mekânsal etkilerini çözümleyip Türkiye’nin yerli sanayi ve savunma sanayisinin dış politikadaki önemini değerlendirir.'
          ],
          sections: [
            {
              heading: '1. Sanayi Kuruluş Yerini Etkileyen Faktörler',
              paragraphs: [
                'Bir sanayi tesisinin nerede kurulacağı (yer seçimi) maliyet, verimlilik ve çevresel sürdürülebilirlik açısından kritik önemdedir:'
              ],
              bullets: [
                '<strong>Ham Maddeye Yakınlık:</strong> Çabuk bozulan (şeker pancarı, çay, süt, konserve) veya ağır/düşük tenörlü ürünler (çimento, kereste, bakır izabe).',
                '<strong>Enerji Kaynağına Yakınlık:</strong> Yüksek ısı gerektiren ağır sanayi (ör. Zonguldak taş kömürü nedeniyle Karabük ve Ereğli Demir-Çelik).',
                '<strong>Ulaşım ve Pazar:</strong> Limanlar, otoyol/demir yolu kavşakları ve yoğun nüfuslu tüketim merkezleri (İstanbul–Kocaeli–Bursa, İzmir, İskenderun Demir-Çelik, Mersin).',
                '<strong>Sermaye, Nitelikli İş Gücü, Su Kaynağı ve Devlet Teşvikleri:</strong> Teknoloji yoğun sektörler (savunma, yazılım, otomotiv) üniversiteler, teknokentler ve Organize Sanayi Bölgelerinde (OSB) yoğunlaşır.'
              ]
            },
            {
              heading: '2. Mekânsal Etkiler, OSB, Endüstri 4.0 ve Yerli Savunma Sanayisi',
              paragraphs: [
                '<strong>Sosyal & Ekonomik Etkiler:</strong> Yeni istihdam alanları, hızlı kentleşme, iç göç (ör. 1950 sonrası Batman’ın petrolle, Ereğli ve Karabük’ün demir-çelikle, Çerkezköy ve Gebze’nin OSB’lerle köyden büyük sanayi kentlerine dönüşümü), altyapı ve eğitim/sağlık yatırımlarının artışı.',
                '<strong>Çevresel Etkiler ve Çözüm:</strong> Plansız sanayileşme hava-su-toprak kirliliği, tarım arazisi kaybı ve kentsel çarpıklığa yol açar. Bu nedenle tesislerin arıtma altyapılı <strong>Yeşil Organize Sanayi Bölgelerinde (Yeşil OSB)</strong> toplanması ve <strong>Endüstri 4.0</strong> (otomasyon, yapay zekâ, düşük karbonlu üretim) uygulamalarına geçilmesi zorunludur.',
                '<strong>Türkiye’de Yerli Üretim ve Savunma Sanayisi:</strong> İHA/SİHA sistemleri (Bayraktar TB2, Akıncı, Anka), MİLGEM savaş gemileri, KAAN millî muharip uçağı, Altay tankı, haberleşme uyduları (Türksat 6A) ve yerli elektrikli otomobil (Togg); Türkiye’nin yüksek teknolojili ihracatını artırırken dış politikada stratejik bağımsızlık ve caydırıcılık sağlamaktadır.'
              ]
            }
          ],
          examTip: 'Klasik ÖSYM/MEB karşılaştırması: Karabük ve Ereğli Demir-Çelik = ENERJİ (taş kömürü) yakınlığı; İskenderun Demir-Çelik = ULAŞIM (liman); Sivas/Divriği = HAM MADDE yakınlığı!',
          turkeyExample: 'Kocaeli (Gebze), Bursa, Gaziantep, Kayseri, Konya ve OSTİM/Ankara OSB’leri Türkiye’nin üretim motorlarıdır; Bursa Gemlik’te kurulan Togg Teknoloji Kampüsü otomotiv ekosistemini elektrikli çağa taşımıştır.',
          worldExample: 'Almanya’nın Ruhr Havzası ağır kömür-çelik sanayisinden temiz teknoloji, lojistik ve üniversite merkezine dönüşerek sanayileşmede mekânsal dönüşümün en önemli örneğini sunar.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 5.1 — Ekonomik Kavram ve Türkiye Örneği Eşleştirme',
        matchingDesc: 'Kavramı veya sanayi/enerji tesisini doğru karşılığıyla eşleştirin.',
        matching: [
          { left: 'Gıdanın sağlıklı, hijyenik ve zararlı kalıntıdan arındırılmış olması', right: 'Gıda Güvenliği' },
          { left: 'Tüm insanların yeterli ve besleyici gıdaya kesintisiz erişimi', right: 'Gıda Güvencesi' },
          { left: 'Eskişehir Beylikova (694 milyon ton rezerv)', right: 'Nadir Toprak Elementleri (NTE)' },
          { left: 'Kırka, Bigadiç, Emet, Kestelek', right: 'Türkiye’nin Bor Madeni Havzaları' },
          { left: 'Karabük ve Ereğli Demir-Çelik Fabrikaları', right: 'Enerji Kaynağına (Taş Kömürü) Yakınlık' },
          { left: 'İskenderun Demir-Çelik ve İzmir Aliağa Rafinerisi', right: 'Deniz Ulaşımı (Liman) Avantajı' }
        ],
        tfTitle: 'Etkinlik 5.2 — Ekonomik Faaliyetler Doğru / Yanlış',
        trueFalse: [
          { statement: 'Gıda güvencesi ile gıda güvenliği birebir aynı anlama gelen eş anlamlı kavramlardır.', answer: false, explanation: 'Yanlış. Gıda güvencesi yeterli gıdaya erişimi, gıda güvenliği ise gıdanın sağlıklı ve hijyenik olmasını ifade eder.' },
          { statement: 'Türkiye dünya bor rezervlerinin yaklaşık %73’üne sahiptir.', answer: true, explanation: 'Doğru. Bor, Türkiye’nin en önemli stratejik madenidir.' },
          { statement: 'Şeker fabrikaları ve çay işleme tesisleri ham maddenin çabuk bozulması nedeniyle üretim sahalarına yakın kurulur.', answer: true, explanation: 'Doğru. Taze çay yaprağı ve şeker pancarı beklediğinde verimini hızla kaybeder.' },
          { statement: 'TANAP ve TürkAkım projeleri Türkiye’nin enerji koridoru olma özelliğini zayıflatmıştır.', answer: false, explanation: 'Yanlış. Aksine Türkiye’yi Asya/Hazar/Rusya ile Avrupa arasında vazgeçilmez bir enerji koridoru ve merkezi hâline getirmiştir.' },
          { statement: 'Tarım 4.0 uygulamaları dron, sensör ve yapay zekâ ile daha az su kullanarak daha yüksek verim hedefler.', answer: true, explanation: 'Doğru. Akıllı tarım kaynak israfını azaltıp sürdürülebilirliği artırır.' }
        ],
        openQuestions: [
          {
            question: 'Küresel iklim değişikliği, savaşlar ve salgınlar küresel gıda tedarik zincirini nasıl etkiler? Türkiye bu süreçte nasıl bir avantaj ve sorumluluk taşımaktadır?',
            modelAnswer: 'Krizler tarımsal üretimi düşürür, gübre/enerji maliyetlerini artırır ve deniz/kara taşımacılığını aksatarak gıda enflasyonuna yol açar. Türkiye; iklim çeşitliliği, geniş tarım potansiyeli ve boğazları kontrol eden stratejik konumuyla hem kendi gıda arzını güvenceye alma hem de Tahıl Koridoru gibi bölgesel köprüler kurma gücüne sahiptir.'
          },
          {
            question: 'Türkiye’nin bor ve nadir toprak elementlerini ham cevher olarak ihraç etmek yerine yüksek teknolojili uç ürüne dönüştürmesi ekonomiye nasıl katkı sağlar?',
            modelAnswer: 'Ham cevher tonu düşük bedelle satılırken; bor karbür zırh, lityum batarya bileşeni veya NTE mıknatıslarına işlendiğinde katma değer onlarca kat artar, cari açık azalır, nitelikli istihdam oluşur ve savunma/yeşil teknoloji alanlarında dışa bağımlılık ortadan kalkar.'
          },
          {
            question: 'Yerli savunma sanayisi yatırımlarının (İHA/SİHA, MİLGEM, KAAN vb.) Türkiye’nin dış politikasına ve ekonomisine etkilerini açıklayınız.',
            modelAnswer: 'Dışa bağımlılığı ve ambargo risklerini ortadan kaldırarak diplomatik özerklik ve caydırıcılık sağlar; yüksek katma değerli ihracat geliri getirir; yazılım, elektronik ve malzeme bilimi gibi yan sanayileri geliştirerek nitelikli mühendislik ekosistemini büyütür.'
          }
        ],
        performanceTask: {
          title: '5. Ünite Performans Görevi — Gelecekte Gıda Güvencesi Bilgi Görseli (İnfografik)',
          description: 'Küresel iklim değişikliği ve dünya nüfus artışının 2050 yılına kadar gıda güvencesi üzerindeki olası etkilerini ve sürdürülebilir çözüm yollarını (Tarım 4.0, su tasarrufu, israfı önleme) gösteren veriye dayalı bir bilgi görseli hazırlayıp sınıfta sununuz.',
          rubric: [
            { criterion: 'Hazırlık ve Veri Güvenilirliği', excellent: 'FAO, TÜİK ve bilimsel istatistikler doğru ve güncel kullanılmış.', good: 'Temel veriler doğru aktarılmış.', needsWork: 'Veri ve kaynak eksik.' },
            { criterion: 'İklim–Nüfus–Gıda İlişkisi', excellent: 'Neden-sonuç bağlantıları grafik ve karşılaştırmalarla açıkça çözümlenmiş.', good: 'Ana ilişki kurulmuş.', needsWork: 'Yüzeysel ifadelerle geçilmiş.' },
            { criterion: 'Bilgi Görseli Tasarımı', excellent: 'Dengeli görsel hiyerarşi, sade metin, anlaşılır ikon ve şemalar.', good: 'Okunaklı ve düzenli.', needsWork: 'Metin yığını veya dağınık.' },
            { criterion: 'Sunum ve Farkındalık', excellent: 'İsrafı önlemeye yönelik somut eylem çağrısıyla etkili sunum.', good: 'Anlaşılır sunum.', needsWork: 'Sunum yetersiz.' }
          ]
        }
      },
      glossary: [
        { term: 'Gıda Güvencesi', def: 'Tüm insanların her zaman sağlıklı yaşam için yeterli ve besleyici gıdaya fiziksel ve ekonomik erişimi.' },
        { term: 'Gıda Güvenliği', def: 'Gıdanın üretimden tüketime kadar hijyenik, sağlıklı ve zararlı kalıntılardan arındırılmış olması.' },
        { term: 'Tarım 4.0', def: 'Sensör, dron, uydu, yapay zekâ ve hassas sulamayı birleştiren dijital ve sürdürülebilir akıllı tarım yaklaşımı.' },
        { term: 'Stratejik ve Kritik Maden', def: 'Ulusal güvenlik, savunma, yüksek teknoloji ve yeşil enerji için vazgeçilmez olan ve arz riski taşıyan madenler (Bor, NTE, Lityum, Kobalt vb.).' },
        { term: 'Organize Sanayi Bölgesi (OSB)', def: 'Altyapı, enerji, ulaşım ve çevre arıtma tesisleri planlı olarak hazırlanmış düzenli sanayi üretim sahaları.' },
        { term: 'Endüstri 4.0', def: 'Nesnelerin interneti, robotik otomasyon, büyük veri ve yapay zekâya dayalı akıllı üretim dönemi.' }
      ]
    }
  );
})();
