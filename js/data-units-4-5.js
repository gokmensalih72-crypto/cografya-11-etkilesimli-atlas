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
        '8 yerleşme desenini (Dağınık, Toplu, Kümelenmiş, Dairesel, Çizgisel, Rassal, Radyal, Izgara), Eguisheim–Uzungöl, Bursa Nilüfer–Rotterdam Dakpark, Afete Dirençli Yerleşme, Megalopolis/Mavi Muz, Eskitaşlı–Hayriye ve Detroit–Paris örnekleriyle çözümler.',
      keywords: ['Mekânsal organizasyon', 'Mekânsal desen', 'Radyal', 'Izgara', 'Mekânsal hiyerarşi', 'Mavi Muz', 'Megalopolis', 'Afete dirençli yerleşme', 'Akıllı şehir'],
      values: ['D5. Duyarlılık', 'D3. Çalışkanlık', 'SDB2.2 İş Birliği'],
      skills: ['SBAB7 Mekânsal Düşünme', 'SBAB8 Coğrafi Sorgulama', 'SBAB10.3 Haritadan Çıkarım Yapma'],
      topics: [
        {
          id: 'u4-t1',
          code: 'COĞ.11.4.1',
          title: 'Yerleşmelerin Mekânsal Organizasyonları ve İlkeleri',
          in2Hour: true,
          pages: 's. 85–94',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin mekânsal organizasyonunu çözümleyebilme.',
          processSteps: [
            'Yerleşmeleri oluşturan unsurların 8 mekânsal desenini uydu görüntüleri üzerinden algılar.',
            'Mekânsal organizasyon ilkelerini, hiyerarşiyi, geçiş kuşaklarını ve yeşil altyapı örneklerini karşılaştırır.'
          ],
          homeworkTask: 'Uydu görüntüsü üzerinden yaşadığınız ilçenin veya köyün baskın yerleşme desenini (8 desenden hangisi) belirleyiniz; topoğrafya ve su kaynağı ilişkisini 8–10 cümleyle açıklayıp basit bir kroki çiziniz.',
          sections: [
            {
              heading: '1. Sekiz Yerleşme Deseni Türü ve Uydu Görüntüsü Analizi (s. 84–89)',
              paragraphs: [
                'Bir yerleşmedeki konut, ticaret (MİA), sanayi, ulaşım ve yeşil alanların arazi üzerindeki diziliş düzenine <strong>mekânsal organizasyon</strong> denir. Harita ve uydu görüntülerinde yerleşmeler <strong>8 temel mekânsal desen</strong> gösterir:'
              ],
              table: {
                headers: ['Mekânsal Desen', 'Görünüm ve Oluşum Koşulları', 'Türkiye ve Dünya Örnekleri'],
                rows: [
                  ['1. Dağınık', 'Engebeli arazi, parçalı tarım alanı ve bol su kaynağı nedeniyle evler aralıklıdır.', 'Doğu Karadeniz (Rize, Trabzon), Alp dağ köyleri'],
                  ['2. Toplu', 'Su kaynağının sınırlı olduğu düz/hafif dalgalı arazide evler birbirine bitişik toplanır.', 'İç Anadolu ve Güneydoğu Anadolu köyleri (Eskitaşlı vb.)'],
                  ['3. Kümelenmiş', 'Kıymetli bir doğal/kültürel odak (kale, vaha, maden, kavşak) çevresinde yoğun gruplar.', 'Tarihî kale kentleri, Şanlıurfa eski doku, Konya çekirdeği'],
                  ['4. Dairesel', 'Merkezî bir meydan veya tepe çevresinde eş merkezli halkalar hâlinde gelişir.', 'Eguisheim (Fransa), Nördlingen (Almanya), düz ovada Konya'],
                  ['5. Çizgisel', 'Akarsu vadisi, kıyı şeridi veya ana kara/demir yolu ekseni boyunca uzanır.', 'Amasya (Yeşilırmak), Uzungöl vadisi, Nil Vadisi'],
                  ['6. Rassal', 'Belirli bir geometrik plan olmaksızın zamanla kendiliğinden ve düzensiz yayılan doku.', 'Geleneksel plansız kırsal/çeper yerleşmeleri'],
                  ['7. Radyal (Işınsal)', 'Bir merkezden her yöne yıldız gibi yayılan ana bulvarlar boyunca gelişen doku.', 'Paris (Zafer Takı aksı), Moskova, Karlsruhe'],
                  ['8. Izgara (Planlı)', 'Birbirini dik kesen cadde ve eş büyüklükte yapı adalarından oluşan planlı düzen.', 'Barselona (Eixample), Manhattan (New York), Atakum (Samsun)']
                ]
              }
            },
            {
              heading: '2. Mekânsal Hiyerarşi ve Eguisheim – Uzungöl Karşılaştırması (s. 90–91)',
              paragraphs: [
                'Yerleşmeler sundukları mal ve hizmet çeşitliliğine göre basamaklı bir sıralama oluşturur: <em>Köy → Belde/Kasaba → İlçe → İl → Bölgesel Metropol → Küresel Megakent</em>.',
                'Fransa’daki <strong>Eguisheim</strong> köyü üzüm bağları ortasında sur ve meydan etrafında korunmuş <strong>dairesel (halkasal)</strong> tarihî dokusuyla turizm ve tarım dengesi sunarken; Trabzon’daki <strong>Uzungöl</strong> dar bir dağ vadisi ve göl çevresinde <strong>çizgisel-dağınık</strong> desenle gelişmiş, yüksek turizm baskısı nedeniyle koruma-kullanma dengesi açısından planlama gerektiren bir örnektir.'
              ]
            },
            {
              heading: '3. Mekânsal Organizasyon İlkeleri — Şekil 4.1 (s. 92)',
              bullets: [
                '<strong>Fonksiyonel Uyum ve Bölgelenme:</strong> Konut, sanayi, MİA ve yeşil alanların birbirini olumsuz etkilemeyecek biçimde ayrılması.',
                '<strong>Erişilebilirlik ve Bağlantılılık:</strong> Yaya, bisiklet ve toplu taşıma öncelikli ulaşım ağlarıyla zaman ve enerji tasarrufu.',
                '<strong>Afetlere Dirençlilik:</strong> Fay zonları ve dere yataklarının toplanma/yeşil alan olarak korunması.',
                '<strong>Sürdürülebilirlik ve Estetik:</strong> Doğal ekosisteme saygı, kültürel mirasın korunması ve dengeli yeşil altyapı.'
              ]
            },
            {
              heading: '4. Yeşil ve Akıllı Dönüşüm: Bursa Nilüfer ve Rotterdam Dakpark (s. 93–94)',
              paragraphs: [
                '<strong>Bursa Nilüfer:</strong> Planlı bisiklet yolları, mahalle parkları, kültür merkezleri ve yatay gelişimi teşvik eden kentsel koridorlarıyla Türkiye’de planlı yerel mekânsal organizasyonun öne çıkan örneklerindendir.',
                '<strong>Rotterdam Dakpark (Hollanda):</strong> Eski bir liman/ticaret bölgesindeki alışveriş merkezi çatısının üzerine kurulan yaklaşık 1 km uzunluğundaki bu çatı parkı, yüksek yoğunluklu kentlerde araziyi <strong>çok katmanlı ve kamusal yeşil alan</strong> olarak değerlendirmenin dünyadaki başarılı örneklerindendir.'
              ]
            }
          ],
          examTip: '8 deseni karıştırmayın: Merkezden her yöne uzanan yollar = Radyal; Dik kesişen bloklar = Izgara; Halka biçimli merkez = Dairesel; Belirsiz/kendiliğinden dağılış = Rassal; Vadi/kıyı boyu = Çizgisel!',
          turkeyExample: 'Amasya ve Uzungöl’ün vadi boyu çizgisel dokusu, Eskitaşlı (Kırklareli/Lüleburgaz) köyünün toplu/planlı, Hayriye (Bursa/İnegöl) köyünün ise orman içi dağınık/eğimli yerleşim örneği coğrafi etkiyi gösterir.',
          worldExample: 'Fransa’da Eguisheim dairesel dokuyu, İspanya’da Barselona ızgara planı, Hollanda’da Rotterdam Dakpark ise çok işlevli yeşil çatı kentsel dönüşümünü temsil eder.'
        },
        {
          id: 'u4-t2',
          code: 'COĞ.11.4.2',
          title: 'Yerleşmelerin Etki Alanları, Megalopolis ve Afet Direnci',
          in2Hour: false,
          pages: 's. 95–102',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin etki alanını sorgulayabilme.',
          processSteps: [
            'Yerleşmelerin etki alanını belirleyen ulaşım, ekonomik, idari, siyasi ve kültürel faktörleri araştırır.',
            'Yerel, bölgesel, küresel merkezleri, megalopolisleri (Mavi Muz) ve kentlerin yükseliş-dönüşüm süreçlerini (Detroit vs. Paris) karşılaştırır.'
          ],
          homeworkTask: 'Türkiye’den 1 yerel, 1 bölgesel ve 1 küresel etki alanına sahip şehir seçerek fonksiyon çeşitliliklerini karşılaştıran bir tablo hazırlayınız.',
          sections: [
            {
              heading: '1. Etki Alanları, Megalopolis ve Mavi Muz (s. 95–99)',
              paragraphs: [
                'Bir yerleşmenin ekonomik, siyasi, kültürel veya teknolojik açıdan başka mekânları etkileme gücüne <strong>etki alanı (hinterland)</strong> denir. Nüfustan çok uluslararası <strong>fonksiyon çeşitliliği</strong> belirleyicidir.',
                '<strong>Megalopolis ve Mavi Muz (Blue Banana):</strong> Birbirine büyüyerek bağlanan dev kent kuşaklarına megalopolis denir (ör. ABD’de <em>BosWash</em>, Japonya’da <em>Tokaido</em>). Avrupa’da Kuzey İngiltere’den Londra, Benelüks (Rotterdam-Brüksel), Batı Almanya (Ruhr-Münih) ve İsviçre üzerinden Kuzey İtalya’ya (Milano) uzanan yay biçimli yüksek sanayi-finans-nüfus kuşağına <strong>Mavi Muz</strong> denir.'
              ],
              table: {
                headers: ['Etki Ölçeği', 'Temel Özellikleri', 'Türkiye Örnekleri', 'Dünya Örnekleri'],
                rows: [
                  ['Yerel', 'Tarım, hayvancılık veya sınırlı hizmet; yakın çevreyle sınırlı.', 'Bayburt, Ardahan, Tunceli, küçük köyler', 'Yerel tarım kasabaları'],
                  ['Bölgesel', 'Sanayi, üniversite, sağlık, lojistik ile çevre illeri etkiler.', 'Ankara, İzmir, Gaziantep, Kayseri, Konya, Erzurum', 'Kahire, Tahran, Bakü, Barselona, Münih'],
                  ['Küresel', 'Finans, diplomasi, ticaret, kültür/din ile tüm dünyayı etkiler.', 'İstanbul (boğaz, ulaşım, finans, tarih)', 'New York, Londra, Paris, Mekke, Medine, Roma, Cenevre']
                ]
              }
            },
            {
              heading: '2. Kentlerin Dönüşümü ve Afete Dirençli Yerleşme (s. 103–109)',
              paragraphs: [
                'Kitabın ölçme ve değerlendirme bölümünde karşılaştırılan örnekler yerleşmelerin zamana ve risklere göre nasıl dönüşebileceğini ortaya koyar:'
              ],
              bullets: [
                '<strong>Eskitaşlı ve Hayriye Köyleri:</strong> Ova üzerinde toplu/düzenli gelişen Eskitaşlı ile engebeli yamaçta orman-tarım odaklı Hayriye köyü doğal koşulların kırsal desene etkisini gösterir.',
                '<strong>Detroit vs. Paris:</strong> <em>Detroit</em> (ABD) tek bir sektöre (otomotiv) aşırı bağımlılık ve küresel sanayi kaymaları yüzünden ciddi nüfus kaybı ve kentsel daralma yaşarken; <em>Paris</em> kültür, turizm, diplomasi, moda, finans ve çok çeşitli hizmet fonksiyonlarıyla küresel çekim gücünü korumuştur.',
                '<strong>Afete Dirençli Yerleşme Şeması:</strong> Güvenli zemin etüdü + deprem/sel yönetmeliğine uygun yapı stoğu + açık yeşil toplanma alanları + kesintisiz acil ulaşım koridoru + erken uyarı sistemi.'
              ]
            }
          ],
          examTip: 'Tek sektöre bağımlı kentler (ör. Detroit) ekonomik krizlerde hızla küçülebilir; çok fonksiyonlu kentler (ör. Paris, İstanbul, Londra) küresel etki alanlarını sürdürür. Mavi Muz ise Avrupa’nın en yoğun ekonomik koridorudur.',
          turkeyExample: 'İstanbul küresel, Gaziantep ve Kayseri güçlü bölgesel, Bayburt ve Ardahan ise yerel etki alanına sahip şehirlerdir.',
          worldExample: 'Avrupa’daki Mavi Muz kuşağı Londra’dan Milano’ya kadar finans, liman ve yüksek teknoloji üretimini birbirine bağlar.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 4.1 — Yerleşme Desenleri ve Örnek Şehirler Eşleştirme',
        matchingDesc: 'Örnek yerleşmeyi baskın mekânsal özelliği veya etki ölçeğiyle eşleştirin.',
        matching: [
          { left: 'Eguisheim (Fransa)', right: 'Dairesel (halkasal) mekânsal desen' },
          { left: 'Uzungöl (Trabzon) ve Amasya', right: 'Çizgisel (vadi boyu) mekânsal desen' },
          { left: 'Paris (Zafer Takı aksı) ve Moskova', right: 'Radyal (ışınsal) mekânsal desen' },
          { left: 'Barselona (Eixample) ve Manhattan', right: 'Izgara (planlı) mekânsal desen' },
          { left: 'Londra – Rotterdam – Ruhr – Milano kuşağı', right: 'Mavi Muz (Avrupa megalopolis koridoru)' },
          { left: 'Tek sektöre bağımlı küçülen kent (vs. Paris)', right: 'Detroit (otomotiv krizi etkisi)' }
        ],
        tfTitle: 'Etkinlik 4.2 — Yerleşmeler Doğru / Yanlış',
        trueFalse: [
          { statement: 'Bir şehrin küresel etki alanına sahip olmasının tek şartı nüfusunun 10 milyonu geçmesidir.', answer: false, explanation: 'Yanlış. Nüfustan çok uluslararası fonksiyon çeşitliliği belirleyicidir (Cenevre, Mekke, Oxford).' },
          { statement: 'Radyal desen merkezî bir meydandan her yöne yayılan bulvarlarla oluşurken, ızgara desen dik kesişen caddelerden oluşur.', answer: true, explanation: 'Doğru. Paris radyal, Barselona Eixample ızgara desenin tipik örnekleridir.' },
          { statement: 'Rotterdam Dakpark, alışveriş merkezi çatısında oluşturulan çok işlevli kamusal yeşil alan örneğidir.', answer: true, explanation: 'Doğru. Yoğun kentlerde yeşil altyapı kazandırmanın yenilikçi yoludur.' },
          { statement: 'Tek bir sanayi koluna bağımlı olan Detroit, çok fonksiyonlu Paris’e göre ekonomik değişimlerden daha az etkilenmiştir.', answer: false, explanation: 'Yanlış. Detroit otomotiv krizinden ağır etkilenmiş; Paris çeşitlilik sayesinde gücünü korumuştur.' },
          { statement: 'Afete dirençli yerleşmede fay hatları ve dere yatakları park ve toplanma alanı olarak değerlendirilir.', answer: true, explanation: 'Doğru. Bu yaklaşım can ve mal kaybını en aza indirir.' }
        ],
        openQuestions: [
          {
            question: 'Detroit ve Paris örneklerinden hareketle bir şehrin fonksiyon çeşitliliğinin küresel etki alanı ve ekonomik dayanıklılık üzerindeki rolünü açıklayınız.',
            modelAnswer: 'Detroit tek bir sektöre (otomotiv) aşırı bağımlı olduğu için üretim kaymaları ve krizlerde hızla nüfus kaybetmiştir. Paris ise finans, turizm, kültür, diplomasi, eğitim ve moda gibi pek çok fonksiyonu bir arada taşıdığından küresel önemini korumuştur.'
          },
          {
            question: 'Bursa Nilüfer ve Rotterdam Dakpark örneklerinin sürdürülebilir kentsel tasarıma katkılarını belirtiniz.',
            modelAnswer: 'Bursa Nilüfer planlı bisiklet ağları ve mahalle parklarıyla sağlıklı yaşamı destekler; Rotterdam Dakpark ise yapı çatısını kamusal parka dönüştürerek yoğun şehir dokusunda yeşil alan ve yağmur suyu tutulumu sağlar.'
          },
          {
            question: 'Afete dirençli bir yerleşme planında bulunması gereken 4 temel ilkeyi yazınız.',
            modelAnswer: '1) Zemin etüdü ve doğru yer seçimi, 2) Afet yönetmeliğine uygun yapı stoğu, 3) Yeterli açık/yeşil toplanma alanları, 4) Kesintisiz acil ulaşım ve erken uyarı altyapısı.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 4.1 — Nilüfer & Rotterdam Dakpark Karşılaştırması (s. 93–94)',
          description: 'İki kentsel örneği ve kendi ilçeniz için yeşil tasarım önerinizi kaydediniz.',
          fields: [
            { id: 'u4-ws-nilufer', label: '1. Bursa Nilüfer’de Öne Çıkan Planlama Özellikleri', placeholder: 'Bisiklet yolları, parklar, kültür merkezleri...' },
            { id: 'u4-ws-dakpark', label: '2. Rotterdam Dakpark’ın Arazi Kullanım Yeniliği', placeholder: 'Çatı parkı, çok katmanlı arazi kullanımı, yağmur suyu tutulumu...' },
            { id: 'u4-ws-kendi', label: '3. Kendi İlçemde Uygulanabilecek Dirençli/Yeşil Tasarım', placeholder: 'Okul bahçesi yeşil çatısı, güvenli toplanma koridoru...' }
          ]
        },
        performanceTask: {
          title: '4. Ünite Performans Görevi — Yaşadığım Çevrenin Mekânsal Organizasyon Çözümlemesi (s. 100–102)',
          description: 'Uydu görüntüleri üzerinden yaşadığınız ilçenin 8 desenden hangisine uyduğunu, fonksiyonel bölgelerini, etki ölçeğini ve afete dirençli akıllı şehir önerilerinizi poster/sunum olarak hazırlayınız.',
          rubric: [
            { criterion: 'Mekânsal Desen ve Bölge Tespiti', excellent: 'Uydu görüntüsü üzerinde desen ve tüm fonksiyonel bölgeler doğru işaretlenmiş.', good: 'Ana bölgeler doğru tespit edilmiş.', needsWork: 'Harita/uydu görüntüsü analizi eksik.' },
            { criterion: 'Bağlantı ve Hiyerarşi İlişkisi', excellent: 'Ulaşım ağları, geçiş kuşakları ve etki ölçeği kanıtlarla açıklanmış.', good: 'Bağlantılar kısmen belirtilmiş.', needsWork: 'İlişki kurulmamış.' },
            { criterion: 'Gelecek Öngörüsü ve Dirençlilik', excellent: 'Afet direnci ve akıllı şehir ilkelerine dayalı özgün öneriler sunulmuş.', good: 'Genel kentsel öneriler verilmiş.', needsWork: 'Öngörü bölümü yok.' },
            { criterion: 'Sunum ve Görsel Düzen', excellent: 'Net harita lejandı, temiz tasarım ve akıcı sunum.', good: 'Düzenli sunum.', needsWork: 'Karışık ve okunaksız.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme Formu — 4. Ünite (s. 102)',
          items: [
            '8 yerleşme desenini uydu görüntülerinden ayırt edebiliyorum.',
            'Eguisheim ile Uzungöl arasındaki mekânsal farkları açıklayabiliyorum.',
            'Megalopolis ve Mavi Muz kavramlarını örnekleriyle tanımlayabiliyorum.',
            'Afete dirençli yerleşme ilkelerini kendi çevrem için değerlendirebiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Desen', def: 'Yerleşmelerin harita veya uydu görüntüsündeki diziliş biçimi (dağınık, toplu, kümelenmiş, dairesel, çizgisel, rassal, radyal, ızgara).' },
        { term: 'Mekânsal Hiyerarşi', def: 'Yerleşmelerin nüfus ve sundukları hizmet çeşitliliğine göre köyden küresel megakente doğru basamaklı sıralanışı.' },
        { term: 'Mavi Muz (Blue Banana)', def: 'Avrupa’da Londra’dan Benelüks, Almanya ve İsviçre üzerinden Kuzey İtalya’ya uzanan yüksek yoğunluklu ekonomik koridor.' },
        { term: 'Megalopolis', def: 'Birbirine eklemlenerek genişleyen çok merkezli dev kent kuşağı (ör. BosWash, Tokaido).' },
        { term: 'Afete Dirençli Yerleşme', def: 'Doğru zemin seçimi, güvenli yapı stoğu ve açık toplanma alanlarıyla afet zararlarını en aza indiren kent planlaması.' }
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
        'Ekonomide sürdürülebilirlik zihin haritasından başlayarak gıda güvencesi, sürdürülebilir tarım (Tarım 4.0), stratejik-kritik madenler (Bor, NTE), enerji koridorları ve sanayileşmenin mekânsal etkilerini inceler.',
      keywords: ['Gıda güvencesi', 'Gıda güvenliği', 'Tedarik zinciri', 'Tarım 4.0', 'Stratejik maden', 'Kritik maden', 'Bor', 'NTE', 'Enerji koridoru', 'OSB', 'Endüstri 4.0'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'D13. Sağlıklı Yaşam', 'D5. Duyarlılık'],
      skills: ['SBAB8 Coğrafi Sorgulama', 'KB2.17 Değerlendirme', 'KB2.10 Çıkarım Yapma', 'SBAB4 Değişim ve Süreklilik'],
      topics: [
        {
          id: 'u5-t1',
          code: 'COĞ.11.5.1',
          title: 'Ekonomide Sürdürülebilirlik, Tarım ve Gıda Güvencesi',
          in2Hour: true,
          pages: 's. 114–121',
          outcome: 'Tarımsal faaliyetleri gıda güvencesi açısından sorgulayabilme.',
          processSteps: [
            'Ekonomide sürdürülebilirlik zihin haritasını (s. 112–113) ve gıda güvencesi/güvenliği/tedarik zinciri kavramlarını ilişkilendirir.',
            'Küresel krizlerin tarım ve gıda tedarikine etkilerini çözümleyip Türkiye’nin rolünü değerlendirir.'
          ],
          homeworkTask: 'Evde bir haftalık gıda israfını azaltmak için 5 uygulanabilir adım listeleyiniz ve bunların aile bütçesi ile gıda güvencesine katkısını yazınız.',
          sections: [
            {
              heading: '1. Ekonomide Sürdürülebilirlik ve Gıda Güvencesi (s. 112–117)',
              paragraphs: [
                'Ekonomik faaliyetler çevresel koruma, ekonomik verimlilik ve toplumsal refah dengesinde yürütüldüğünde <strong>sürdürülebilir</strong> olur. Tarımda ise üç kavram sık karıştırılır:'
              ],
              bullets: [
                '<strong>Gıda Güvencesi (Food Security):</strong> Tüm insanların her zaman yeterli, besleyici gıdaya fiziksel ve ekonomik olarak erişebilmesi (<em>Bulunabilirlik, Erişim, Kullanım, İstikrar</em>).',
                '<strong>Gıda Güvenliği (Food Safety):</strong> Gıdanın tarladan sofraya kadar fiziksel, kimyasal ve biyolojik tehlikelerden arındırılmış, sağlıklı ve hijyenik olması.',
                '<strong>Gıda Tedarik Zinciri:</strong> Üretim → hasat → depolama/soğuk zincir → işleme → lojistik → dağıtım → tüketim halkaları.'
              ]
            },
            {
              heading: '2. Küresel Krizler, Tahıl Koridoru ve Gıda İsrafı (s. 118–121)',
              paragraphs: [
                'İklim değişikliğine bağlı kuraklıklar, bölgesel savaşlar (Rusya–Ukrayna), salgınlar (COVID-19) ve enerji şokları gıda tedarik zincirini bozarak fiyatları yükseltir.',
                '<strong>Türkiye’nin Rolü:</strong> Dört mevsimin yaşandığı iklim çeşitliliği ve boğazlarıyla Türkiye hem güçlü bir tarım üreticisi hem de <em>Karadeniz Tahıl Koridoru</em> gibi küresel inisiyatiflerin merkezidir. Dünyada üretilen gıdanın yaklaşık üçte biri israf edilmektedir.'
              ]
            }
          ],
          examTip: 'Gıda güvencesi = Yeterli miktara kesintisiz erişim (miktar/arz); Gıda güvenliği = Sağlıklı, hijyenik ve zehirsiz olması (kalite)!',
          turkeyExample: 'Türkiye, 2022–2023 Karadeniz Tahıl Koridoru anlaşmasında arabulucu ve denetleyici merkez olarak milyonlarca insanın gıda krizine düşmesini önlemeye katkı sağlamıştır.',
          worldExample: 'FAO verilerine göre küresel gıda üretiminin yaklaşık %30’u hasat, lojistik ve tüketim aşamalarında kayıp veya israfa uğramaktadır.'
        },
        {
          id: 'u5-t2',
          code: 'COĞ.11.5.2',
          title: 'Sürdürülebilir Tarım ve Tarım 4.0',
          in2Hour: false,
          pages: 's. 122–137',
          outcome: 'Dünya ve Türkiye’deki tarım uygulamalarını sürdürülebilirlik ölçütlerine göre değerlendirebilme.',
          processSteps: [
            'Ekonomik, sosyal ve çevresel sürdürülebilirlik ölçütlerini belirler.',
            'Geleneksel, organik, iyi tarım ve Tarım 4.0 uygulamalarını karşılaştırıp Türkiye’nin lider tarım ürünlerini değerlendirir.'
          ],
          homeworkTask: 'Fındık, kuru incir, kuru kayısı veya zeytin ürünlerinden birini seçerek üretim alanı, iklim isteği ve ihracat değerini kısaca araştırınız.',
          sections: [
            {
              heading: '1. Sürdürülebilir Tarımın 3 Temel Ölçütü (s. 122–128)',
              bullets: [
                '<strong>Çevresel:</strong> Damla sulama ile su tasarrufu, toprak verimliliğini koruma, yerli tohum ve biyoçeşitlilik.',
                '<strong>Ekonomik:</strong> Çiftçi gelir istikrarı, yüksek verimlilik, kooperatifleşme ve markalaşma.',
                '<strong>Sosyal:</strong> Kırsal istihdam, genç nüfusun tarıma teşviki, adil çalışma koşulları ve sağlıklı gıda arzı.'
              ]
            },
            {
              heading: '2. Tarım 4.0 ve Türkiye’nin Dünya Lideri Ürünleri (s. 129–137)',
              paragraphs: [
                '<strong>Tarım 4.0:</strong> Uydu görüntüleri, dronlar, toprak nem sensörleri, yapay zekâ destekli sulama/gübreleme, topraksız (hidroponik) seracılık ve dikey tarımla daha az su ve araziyle daha yüksek verim alma yaklaşımıdır.',
                '<strong>Türkiye’nin Lider Ürünleri:</strong> Fındık (~%65 dünya payı), kuru incir, kuru kayısı, kiraz ve ayvada 1. sırada; zeytin, domates, Antep fıstığı ve narenciyede ilk sıralardadır.'
              ]
            }
          ],
          examTip: 'Salma (vahşi) sulama hem suyu israf eder hem toprakta tuzlanmaya yol açar. Çözüm: Damla sulama + nöbetleşe ekim + organik/iyi tarım + Tarım 4.0!',
          turkeyExample: 'Afyonkarahisar, Denizli, İzmir ve Şanlıurfa’daki jeotermal ısıtmalı topraksız seralar Tarım 4.0’ın Türkiye’deki öncüleridir.',
          worldExample: 'İsrail ve Hollanda sınırlı arazi/su kaynaklarına rağmen hassas damla sulama ve akıllı seracılıkla birim alandan rekor verim alır.'
        },
        {
          id: 'u5-t3',
          code: 'COĞ.11.5.3',
          title: 'Stratejik ve Kritik Madenler (Bor ve NTE)',
          in2Hour: false,
          pages: 's. 138–146',
          outcome: 'Dünya ve Türkiye’de bulunan stratejik-kritik madenlerin ülke ekonomileri ve ülkeler arası ilişkilerdeki yerine yönelik çıkarım yapabilme.',
          processSteps: [
            'Stratejik ve kritik madenleri tanımlar, dağılış haritalarını inceler.',
            'Bu madenlerin yüksek teknoloji ve uluslararası ilişkilerdeki etkisine yönelik çıkarımlar yapar.'
          ],
          homeworkTask: 'Eskişehir Beylikova NTE veya Kırka Bor tesislerinde üretilen yüksek katma değerli uç ürünlerden 3 tanesini ve kullanım alanlarını yazınız.',
          sections: [
            {
              heading: '1. Stratejik ve Kritik Maden Kavramları (s. 138–140)',
              paragraphs: [
                '<strong>Stratejik Maden:</strong> Savunma sanayisi, enerji güvenliği ve ulusal bağımsızlık için hayati madenler (bor, uranyum, toryum, titanyum, krom, NTE).',
                '<strong>Kritik Maden:</strong> Ekonomik önemi yüksek, arz riski (az sayıda ülkede yoğunlaşma/ikame zorluğu) yüksek madenler (lityum, kobalt, grafit, nikel, NTE, bakır).'
              ]
            },
            {
              heading: '2. Türkiye’nin Stratejik ve Kritik Maden Zenginliği (s. 141–146)',
              table: {
                headers: ['Maden', 'Türkiye’deki Başlıca Sahalar', 'Kullanım Alanı ve Stratejik Önemi'],
                rows: [
                  ['Bor Mineralleri', 'Kırka (Eskişehir), Bigadiç (Balıkesir), Emet (Kütahya), Kestelek (Bursa)', 'Dünya rezervinin ~%73’ü! Bor karbür zırh, roket yakıtı, cam, seramik, temiz enerji.'],
                  ['Nadir Toprak Elementleri (NTE)', 'Eskişehir (Beylikova — 694 milyon ton)', 'Elektrikli araç motoru, rüzgâr türbini mıknatısı, uydu, lazer ve savunma elektroniği.'],
                  ['Lityum', 'Kırka & Bandırma (bor atıklarından geri kazanım)', 'Elektrikli araç (Togg vb.) ve mobil cihaz bataryaları.'],
                  ['Krom', 'Elazığ (Guleman), Muğla (Fethiye-Köyceğiz), Bursa, Sivas', 'Paslanmaz çelik ve savunma alaşımları.'],
                  ['Toryum & Uranyum', 'Sivrihisar (Toryum), Yozgat/Manisa (Uranyum)', 'Yeni nesil nükleer enerji yakıtı potansiyeli.'],
                  ['Bakır, Demir & Boksit', 'Bakır: Artvin/Kastamonu · Demir: Sivas/Malatya · Boksit: Seydişehir', 'Elektrik kablolama, ağır sanayi ve havacılık alüminyumu.']
                ]
              }
            }
          ],
          examTip: 'Ham cevher satmak yerine uç ürüne dönüştürmek (ör. bor karbür zırh veya bor atığından lityum karbonat) katma değeri onlarca kat artırır!',
          turkeyExample: 'Eskişehir Beylikova’daki 694 milyon tonluk NTE sahası, Çin’in Bayan Obo sahasından sonra dünyanın en büyük tek parça NTE rezervlerinden biridir.',
          worldExample: 'Kobaltın %70+’sı Kongo DC’de, lityum üçgeni Şili–Arjantin–Bolivya ve Avustralya’da, NTE işleme kapasitesi ise büyük ölçüde Çin’de yoğunlaşmıştır.'
        },
        {
          id: 'u5-t4',
          code: 'COĞ.11.5.4',
          title: 'Enerji Kaynakları ve Enerji Koridorları',
          in2Hour: true,
          pages: 's. 147–155',
          outcome: 'Dünya ve Türkiye’deki enerji kaynaklarının kullanımında meydana gelen değişim ve sürekliliği algılayabilme.',
          processSteps: [
            'Enerji kaynaklarının tarihsel değişimini tarih şeridi üzerinde sıralar ve yorumlar.',
            'Türkiye’nin enerji koridoru rolünü ve yerli enerji dönüşümünü sentezler.'
          ],
          homeworkTask: 'TANAP, TürkAkım veya BTC boru hatlarından birini seçerek başlangıç-bitiş noktalarını ve Türkiye’ye sağladığı jeopolitik avantajı 6–8 cümleyle yazınız.',
          sections: [
            {
              heading: '1. Enerji Kullanımında Değişim ve Süreklilik (s. 147–150)',
              bullets: [
                '<strong>Sanayi Öncesi:</strong> Kas gücü, odun, su değirmeni, yelken.',
                '<strong>1. Sanayi Devrimi (18–19. yy):</strong> Taş kömürü ve buhar gücü.',
                '<strong>2. Sanayi Devrimi (20. yy):</strong> Petrol, doğal gaz, içten yanmalı motorlar.',
                '<strong>20. yy Ortası:</strong> Hidroelektrik ve nükleer enerji.',
                '<strong>21. yy Dönüşümü:</strong> Güneş, rüzgâr, jeotermal, yeşil hidrojen ve batarya depolama (süreklilik: fosiller hâlâ büyük pay sahibi; değişim: yeni kurulu güç yenilenebilir odaklı).'
              ]
            },
            {
              heading: '2. Türkiye’nin Enerji Koridoru ve Yerli Hamleler (s. 151–155)',
              bullets: [
                '<strong>Boru Hatları:</strong> TANAP (Hazar → Avrupa), TürkAkım & Mavi Akım (Rusya → Türkiye/Avrupa), BTC (Bakü–Tiflis–Ceyhan), Kerkük–Yumurtalık.',
                '<strong>Mavi Vatan ve Yerli Üretim:</strong> Karadeniz <em>Sakarya Gaz Sahası</em> (710+ milyar m³), Şırnak <em>Gabar</em> petrolü, <em>Akkuyu NGS</em>, Konya <em>Karapınar GES</em>, Ege-Marmara rüzgâr ve jeotermal yatırımları.'
              ]
            }
          ],
          examTip: 'Değişim = yenilenebilir enerjinin hızla artması; Süreklilik = enerji talebinin büyümesi ve fosil yakıtların hâlâ yüksek pay taşıması!',
          turkeyExample: 'Türkiye’nin elektrik kurulu gücünde yenilenebilir enerji payı %55’in üzerine çıkmıştır.',
          worldExample: 'İzlanda elektriğinin ~%100’ünü hidroelektrik ve jeotermalden üretmektedir.'
        },
        {
          id: 'u5-t5',
          code: 'COĞ.11.5.5',
          title: 'Sanayileşmenin Mekânsal Etkileri',
          in2Hour: false,
          pages: 's. 156–163',
          outcome: 'Sanayi faaliyetlerinin mekânsal etkilerini sorgulayabilme.',
          processSteps: [
            'Sanayi kuruluş yerini etkileyen doğal ve beşerî faktörleri belirler.',
            'Yeşil OSB, Endüstri 4.0 ve yerli savunma sanayisinin dış politikadaki önemini değerlendirir.'
          ],
          homeworkTask: 'Yaşadığınız ildeki bir organize sanayi bölgesinin (OSB) veya fabrikanın kuruluş yeri faktörlerinden (ham madde, enerji, ulaşım, pazar, iş gücü) hangilerine göre seçildiğini açıklayınız.',
          sections: [
            {
              heading: '1. Sanayi Kuruluş Yerini Etkileyen Faktörler (s. 156–159)',
              bullets: [
                '<strong>Ham Maddeye Yakınlık:</strong> Çabuk bozulan (çay, şeker pancarı, süt) veya ağır/düşük tenörlü ürünler (çimento, bakır izabe).',
                '<strong>Enerji Kaynağına Yakınlık:</strong> Karabük ve Ereğli Demir-Çelik (Zonguldak taş kömürü).',
                '<strong>Ulaşım ve Pazar:</strong> İskenderun Demir-Çelik, İzmir Aliağa, İstanbul–Kocaeli–Bursa hattı.',
                '<strong>Sermaye, İş Gücü ve Teşvikler:</strong> Teknokentler ve planlı OSB’ler.'
              ]
            },
            {
              heading: '2. Yeşil OSB, Endüstri 4.0 ve Yerli Savunma Sanayisi (s. 160–163)',
              paragraphs: [
                'Plansız sanayileşmenin kirlilik ve tarım kaybı etkilerini azaltmak için tesisler arıtmalı <strong>Yeşil OSB</strong>’lerde toplanmakta ve <strong>Endüstri 4.0</strong> (otomasyon, yapay zekâ, düşük karbon) ile dönüştürülmektedir.',
                'İHA/SİHA sistemleri (Bayraktar, Akıncı, Anka), MİLGEM, KAAN, Altay, Türksat 6A ve Togg yüksek katma değerli ihracat ve dış politikada stratejik özerklik kazandırmaktadır.'
              ]
            }
          ],
          examTip: 'Karabük/Ereğli = ENERJİ (taş kömürü); İskenderun = ULAŞIM (liman); Rize çay ve şeker fabrikaları = HAM MADDE yakınlığı!',
          turkeyExample: 'Kocaeli, Bursa, Gaziantep, Kayseri ve Konya OSB’leri ile Gemlik Togg Kampüsü Türkiye’nin üretim merkezleridir.',
          worldExample: 'Almanya’nın Ruhr Havzası kömür-çelik sanayisinden temiz teknoloji ve lojistik merkezine dönüşmüştür.'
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
          { statement: 'Gıda güvencesi ile gıda güvenliği birebir aynı anlama gelen eş anlamlı kavramlardır.', answer: false, explanation: 'Yanlış. Güvence erişim/miktar, güvenlik ise hijyen/kalitedir.' },
          { statement: 'Türkiye dünya bor rezervlerinin yaklaşık %73’üne sahiptir.', answer: true, explanation: 'Doğru. Bor Türkiye’nin en önemli stratejik madenidir.' },
          { statement: 'Şeker fabrikaları ve çay işleme tesisleri ham maddenin çabuk bozulması nedeniyle üretim sahalarına yakın kurulur.', answer: true, explanation: 'Doğru. Hızlı işleme kaybı önler.' },
          { statement: 'TANAP ve TürkAkım projeleri Türkiye’nin enerji koridoru olma özelliğini zayıflatmıştır.', answer: false, explanation: 'Yanlış. Aksine Türkiye’yi vazgeçilmez bir enerji köprüsü yapmıştır.' },
          { statement: 'Tarım 4.0 uygulamaları dron, sensör ve yapay zekâ ile daha az su kullanarak yüksek verim hedefler.', answer: true, explanation: 'Doğru. Akıllı tarım sürdürülebilirliği artırır.' }
        ],
        openQuestions: [
          {
            question: 'Küresel krizler gıda tedarik zincirini nasıl etkiler? Türkiye bu süreçte nasıl bir rol üstlenebilir?',
            modelAnswer: 'Krizler üretimi düşürür, maliyeti artırır ve taşımacılığı aksatır. Türkiye iklim çeşitliliği ve boğazlarıyla hem kendi gıda arzını güvenceye alma hem de Tahıl Koridoru gibi köprüler kurma gücüne sahiptir.'
          },
          {
            question: 'Bor ve NTE’nin ham cevher yerine uç ürüne dönüştürülmesinin ekonomiye katkıları nelerdir?',
            modelAnswer: 'Katma değer onlarca kat artar, cari açık azalır, nitelikli istihdam oluşur ve savunma/yeşil teknoloji alanlarında dışa bağımlılık azalır.'
          },
          {
            question: 'Yerli savunma sanayisinin Türkiye’nin dış politikasına ve sanayisine etkilerini açıklayınız.',
            modelAnswer: 'Ambargo riskini azaltarak diplomatik özerklik sağlar, yüksek teknolojili ihracatı büyütür ve yazılım/elektronik yan sanayisini geliştirir.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 5.1 — Ekonomide Sürdürülebilirlik Zihin Haritası Notları (s. 112–113)',
          description: 'Üç sektör üzerinden sürdürülebilir dönüşüm adımlarını yazınız.',
          fields: [
            { id: 'u5-ws-tarim', label: '1. Tarım 4.0 ve Gıda İsrafını Önleme', placeholder: 'Damla sulama, sensörler, soğuk zincir iyileştirmesi...' },
            { id: 'u5-ws-maden', label: '2. Maden & Enerjide Katma Değer ve Temiz Dönüşüm', placeholder: 'Bor karbür, NTE mıknatıs, güneş/rüzgâr yatırımları...' },
            { id: 'u5-ws-sanayi', label: '3. Yeşil OSB ve Endüstri 4.0 Uygulamaları', placeholder: 'Atık su geri kazanımı, sıfır karbon üretim, otomasyon...' }
          ]
        },
        performanceTask: {
          title: '5. Ünite Performans Görevi — Gelecekte Gıda Güvencesi İnfografik Çalışması (s. 164–165)',
          description: 'İklim değişikliği ve nüfus artışının 2050’ye kadar gıda güvencesi üzerindeki etkilerini ve sürdürülebilir çözümlerini gösteren veri odaklı bir bilgi görseli (infografik) hazırlayınız.',
          rubric: [
            { criterion: 'Hazırlık ve Veri Güvenilirliği', excellent: 'FAO, TÜİK ve bilimsel istatistikler doğru ve güncel kullanılmış.', good: 'Temel veriler doğru aktarılmış.', needsWork: 'Veri ve kaynak eksik.' },
            { criterion: 'İklim–Nüfus–Gıda İlişkisi', excellent: 'Neden-sonuç bağlantıları grafik ve karşılaştırmalarla açıkça çözümlenmiş.', good: 'Ana ilişki kurulmuş.', needsWork: 'Yüzeysel ifadelerle geçilmiş.' },
            { criterion: 'Bilgi Görseli Tasarımı', excellent: 'Dengeli görsel hiyerarşi, sade metin, anlaşılır ikon ve şemalar.', good: 'Okunaklı ve düzenli.', needsWork: 'Metin yığını veya dağınık.' },
            { criterion: 'Sunum ve Farkındalık', excellent: 'İsrafı önlemeye yönelik somut eylem çağrısıyla etkili sunum.', good: 'Anlaşılır sunum.', needsWork: 'Sunum yetersiz.' }
          ]
        },
        selfEval: {
          title: 'Öz ve Akran Değerlendirme Formu — 5. Ünite (s. 165)',
          items: [
            'Gıda güvencesi ile gıda güvenliği kavramlarını ayırt edebiliyorum.',
            'Bor, NTE ve lityum gibi stratejik-kritik madenlerin önemini açıklayabiliyorum.',
            'Türkiye’nin enerji koridoru ve yenilenebilir enerji hamlesini yorumlayabiliyorum.',
            'Sanayi kuruluş yerini belirleyen faktörlere doğru fabrika örnekleri verebiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Gıda Güvencesi', def: 'Tüm insanların her zaman sağlıklı yaşam için yeterli ve besleyici gıdaya fiziksel ve ekonomik erişimi.' },
        { term: 'Gıda Güvenliği', def: 'Gıdanın üretimden tüketime kadar hijyenik, sağlıklı ve zararlı kalıntılardan arındırılmış olması.' },
        { term: 'Tarım 4.0', def: 'Sensör, dron, uydu, yapay zekâ ve hassas sulamayı birleştiren dijital ve sürdürülebilir akıllı tarım.' },
        { term: 'Stratejik / Kritik Maden', def: 'Ulusal güvenlik, savunma ve yeşil teknoloji için vazgeçilmez, arz riski taşıyan madenler (Bor, NTE, Lityum).' },
        { term: 'Yeşil OSB', def: 'Atık yönetimi, enerji verimliliği, yenilenebilir enerji ve arıtma altyapısına sahip çevre dostu sanayi bölgesi.' },
        { term: 'Endüstri 4.0', def: 'Otomasyon, büyük veri, nesnelerin interneti ve yapay zekâya dayalı akıllı üretim dönemi.' }
      ]
    }
  );
})();
