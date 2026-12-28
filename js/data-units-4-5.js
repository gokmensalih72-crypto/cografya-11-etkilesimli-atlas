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
        '8 yerleşme desenini (Amaklit, Göreme, Safranbolu, Charlottenburg, Amasya, Mu Cang Chai, Atça/Palmanova, Barcelona), 5 organizasyon ilkesini, Bursa Nilüfer ve Rotterdam Dakpark / Room for the River 2.0 örneklerini, Kadirli–Kiev–Şanghay, Mavi Muz, Eskitaşlı–Hayriye ve Detroit–Paris vakalarını çözümler.',
      keywords: ['Konum', 'Mekânsal desen', 'Mekânsal etki', 'Mekânsal hiyerarşi', 'Mekânsal organizasyon', 'Yerleşme'],
      values: ['D5. Duyarlılık', 'D3. Çalışkanlık', 'SDB2.2 İş Birliği'],
      skills: ['SBAB7 Mekânsal Düşünme', 'SBAB8 Coğrafi Sorgulama', 'SBAB10.3 Haritadan Çıkarım Yapma'],
      topics: [
        {
          id: 'u4-t1',
          code: 'COĞ.11.4.1',
          title: 'Yerleşmelerin Mekânsal Organizasyonları',
          in2Hour: true,
          pages: 's. 85–94',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin mekânsal organizasyonunu çözümleyebilme.',
          processSteps: [
            '8 mekânsal deseni Türkiye ve dünya uydu görüntüleri (Suloszowa, Pokut Yaylası, Atça, Aldeia Panara) üzerinden algılar.',
            '5 coğrafi koşulu, mekânsal hiyerarşiyi, 5 organizasyon ilkesini ve afete dirençli iyi uygulamaları (Nilüfer, Rotterdam) çözümler.'
          ],
          homeworkTask: 'Çevrim içi haritadan yaşadığınız köy, mahalle veya ilçeyi inceleyerek 8 desenden hangisine uyduğunu belirleyiniz; 5 coğrafi koşulun (konum, yer şekilleri, su, iklim, ulaşım) desene etkisini 8–10 cümleyle yazınız.',
          sections: [
            {
              heading: '1. Sekiz Mekânsal Yerleşme Deseni (s. 85–89)',
              paragraphs: [
                'Yerleşmelerdeki konut, meydan, ulaşım ve ekonomik alanların arazi üzerindeki diziliş düzeni “Ne?”, “Nerede?” ve “Nasıl yerleştirilmiş?” sorularına yanıt veren <strong>mekânsal desen</strong> kavramıyla açıklanır. Resmî ders kitabı <strong>8 temel yerleşme desenini</strong> şu gerçek örneklerle sınıflandırır:'
              ],
              table: {
                headers: ['Mekânsal Desen', 'Görünüm ve Oluşum Koşulları', 'Ders Kitabı Türkiye ve Dünya Örnekleri'],
                rows: [
                  ['1. Dağınık', 'Eğimli/parçalı arazi, yüksek yağış ve bol su; konutlar aralıklı.', 'Amaklit Yaylası ve Pokut Yaylası (Rize), İsviçre Alpleri, Himalaya etekleri'],
                  ['2. Toplu', 'Belirli su kaynağı/meydan çevresinde düzenli ve birbirine yakın evler; düz/verimli ovalar.', 'Göreme (Nevşehir), Türkiye iç kesimleri, Almanya/Polonya/ABD ova köyleri'],
                  ['3. Kümelenmiş', 'Ortak merkez (cami, çarşı, meydan) etrafında sıkışık/düzensiz doku; dayanışma ve güvenlik.', 'Safranbolu (Karabük), Artvin, Varanasi (Hindistan), Rocamadour (Fransa)'],
                  ['4. Dairesel (Oval)', 'Dairesel meydan veya kamu alanı çevresinde halka şeklinde sıralı konutlar.', 'Charlottenburg (Romanya), Aldeia Panara (Brezilya), Eguisheim (Fransa), Rundling/Runddorf'],
                  ['5. Çizgisel', 'Akarsu vadisi, kıyı, kara/demir yolu hattı boyunca uzunlamasına diziliş.', 'Amasya, Gümüşhane, Kümbetli (Kars), Uzungöl (Trabzon), Suloszowa (Polonya)'],
                  ['6. Rassal (Tesadüfi)', 'Aile arazilerinde plansız, meydan ve sokak bütünlüğü olmayan dağılış.', 'Mu Cang Chai (Vietnam), Doğu Karadeniz dağlık yayla yerleşmeleri'],
                  ['7. Radyal (Işınsal)', 'Merkezî odaktan çevreye yıldız gibi yayılan yollar ve yapılar.', 'Atça Mahallesi (Sultanhisar/Aydın), Palmanova (İtalya), Washington D.C.'],
                  ['8. Izgara Kalıp', 'Birbirini dik kesen sokaklar ve kare/dikdörtgen yapı adaları; kolay adresleme.', 'Barcelona (İspanya), San Francisco (ABD), Eskitaşlı (Lüleburgaz/Kırklareli)']
                ]
              }
            },
            {
              heading: '2. Beş Coğrafi Koşul, Mekânsal Hiyerarşi ve 2. Etkinlik (s. 89–92)',
              paragraphs: [
                'Yerleşme içi organizasyonu şekillendiren <strong>5 coğrafi koşul</strong> şunlardır: <em>Konum, Yer Şekilleri, Su Kaynakları, İklim Koşulları</em> (ör. soğuk iklimde güney cephe ve kalın duvar) ve <em>Ulaşım</em>. Türkiye’de <strong>mekânsal hiyerarşi</strong> basamakları: <strong>Köy → Kasaba → Şehir → Büyükşehir → Metropol</strong>.',
                '<strong>Eguisheim (Fransa) ve Uzungöl (Trabzon) Karşılaştırması (s. 90–91):</strong> Eguisheim sur ve merkezî meydan çevresinde <em>dairesel/konsantrik</em> korunmuş tarihî doku sunarken; Uzungöl dar dağ vadisi ve göl kıyısında <em>çizgisel</em> büyümüş, turizm baskısı nedeniyle koruma-kullanma dengesi gerektiren bir örnektir.'
              ]
            },
            {
              heading: '3. Mekânsal Unsurların Organize Edilme İlkeleri — Şekil 4.1 (s. 92)',
              bullets: [
                '<strong>1) Fonksiyonel Ayrışma:</strong> Konut, ticaret ve sanayinin (ör. Organize Sanayi Bölgesi — OSB) uyum içinde ayrılması.',
                '<strong>2) Erişilebilirlik ve Ulaşım:</strong> Zamanın verimli kullanımı için dengeli ulaşım ve yaya/bisiklet bağlantıları.',
                '<strong>3) Merkezîlik ve Hiyerarşi:</strong> Hizmetlerin nüfus ve önem derecesine göre kademeli dağılımı.',
                '<strong>4) Doğal Çevreye Uyum:</strong> Topoğrafya, su kaynakları, iklim ve afet eşiklerine saygılı planlama.',
                '<strong>5) Sosyal ve Kültürel Yapı:</strong> Toplumsal dayanışma, kimlik ve ortak yaşam alanlarının korunması.'
              ]
            },
            {
              heading: '4. İyi Uygulama Örnekleri: Bursa Nilüfer ve Rotterdam (s. 93–94)',
              paragraphs: [
                '<strong>Bursa Nilüfer:</strong> Planlı büyüme, geniş yeşil alanlar ve yaya/bisiklet yollarıyla öne çıkar. Fay hattına yakınlık nedeniyle <em>mikrobölgeleme, yapı denetim sistemleri ve kentsel altyapı</em> (deprem direnci); yeşil alanlar ve <em>yağmur suyu drenaj sistemleri</em> (sel ve sıcak hava dalgası direnci) uygulanmaktadır.',
                '<strong>Rotterdam — Yeşil Çatılar (Dakpark) &amp; Room for the River 2.0:</strong> Yüz ölçümünün <strong>%90’ından fazlası deniz seviyesinin altında</strong> olan bölgede; kentsel ısı adası ve su baskınına karşı <strong>Yeşil Çatılar</strong> (Avrupa’nın en büyük çatı parkı <strong>Dakpark</strong>) ile <strong>30’dan fazla lokasyonda 4 nehre güvenli taşkın alanı</strong> sağlayan <em>Room for the River 2.0</em> projesi yürütülmektedir.'
              ]
            }
          ],
          examTip: 'Radyal desen denince Aydın/Sultanhisar/Atça ve Palmanova’yı; Dairesel denince Charlottenburg ve Eguisheim’ı; Izgara denince Barcelona, San Francisco ve Eskitaşlı’yı; Rassal denince Mu Cang Chai’yi hatırlayın!',
          turkeyExample: 'Aydın’ın Atça Mahallesi Türkiye’deki planlı radyal yerleşmenin simgesidir; Eskitaşlı (1897, ızgara plan) ile Hayriye (dağınık) ise doğal koşulların etkisini gösterir.',
          worldExample: 'Rotterdam’daki Dakpark çatı parkı ve Room for the River 2.0 programı iklim ve taşkın uyumunda küresel iyi uygulama modelidir.'
        },
        {
          id: 'u4-t2',
          code: 'COĞ.11.4.2',
          title: 'Yerleşmelerin Etki Alanları',
          in2Hour: false,
          pages: 's. 95–109',
          outcome: 'Türkiye ve dünyadaki yerleşmelerin etki alanını sorgulayabilme.',
          processSteps: [
            'Etki alanını belirleyen 7 faktörü (konum, ulaşım, sosyal, kültürel, ekonomik, siyasi, idari) 5 şehir örneğiyle (Hamburg, Erzincan, Bakü, Yeni Delhi, Tokyo) sorgular.',
            'Yerel, bölgesel ve küresel merkezleri, Mavi Muz megalopolisini, Eskitaşlı–Hayriye ve Detroit–Paris vakalarını karşılaştırır.'
          ],
          homeworkTask: 'Türkiye’den 1 yerel (ör. Kadirli/Beypazarı), 1 bölgesel (ör. Gaziantep/Samsun) ve 1 küresel (İstanbul) yerleşme seçerek 7 etki alanı faktörüne göre tablo hâlinde karşılaştırınız.',
          sections: [
            {
              heading: '1. Etki Alanını Belirleyen 7 Faktör ve 3 Ölçek (s. 95–99)',
              paragraphs: [
                'Bir yerleşmenin çevresindeki mekânları ekonomik, sosyal, kültürel ve siyasi olarak etkileme gücüne <strong>mekânsal etki</strong> denir. Bunu belirleyen <strong>7 faktör:</strong> <em>Konum, Ulaşım, Sosyal, Kültürel, Ekonomik, Siyasi ve İdari faktörler</em>. (2. Etkinlik’te <strong>Hamburg, Erzincan, Bakü, Yeni Delhi ve Tokyo</strong> liman ve afet riski yönleriyle incelenir.)'
              ],
              table: {
                headers: ['Etki Ölçeği', 'Temel Özellikler', 'Ders Kitabı Ana Vakaları & Örnekler'],
                rows: [
                  ['Yerel Etki', 'Tarım ve hayvancılık temel geçim; sınırlı hizmet ve sosyal faaliyet.', 'Kadirli (Osmaniye — ana vaka), Beypazarı (Uygulama), Şirince, Bayburt, Gümüşhane, Hallstatt (Avusturya)'],
                  ['Bölgesel Etki', 'Eğitim, sağlık, ticaret ve sanayiyle çevre illeri/bölgeleri etkiler.', 'Kiev (Ukrayna — Dinyeper kıyısı, ana vaka), Johannesburg (Uygulama — altın/platin/krom/elmas), Eskişehir, Samsun, Tahran, Mexico City, Wellington'],
                  ['Küresel Etki', 'Finans, diplomasi, lojistik, bilim, sanat ve teknolojiyle dünyayı etkiler.', 'Şanghay (Çin — 1980’lerden sonra serbest ticaret bölgesiyle küresel liman/finans merkezi), New York (Uygulama), İstanbul, Londra, Paris']
                ]
              }
            },
            {
              heading: '2. Ölçme Vakaları: Eskitaşlı–Hayriye, Afete Dirençli Yerleşme, Detroit–Paris & Mavi Muz (s. 103–109)',
              bullets: [
                '<strong>Eskitaşlı vs. Hayriye (s. 103–104):</strong> <em>Eskitaşlı</em> (Lüleburgaz/Kırklareli, 1897 Bulgaristan göçmenleri, 103 m rakım, <strong>ızgara plan</strong>, merkezde cami/okul/meydan, düz tarım arazisi). <em>Hayriye Mahallesi</em> (İnegöl/Bursa, 540–600 m rakım, vadili engebeli arazi, <strong>dağınık yerleşme</strong>, başlıca geçim <strong>ormancılık</strong>).',
                '<strong>Afete Dirençli Yerleşme 6 Başlığı (s. 106):</strong> (1) <em>Konum</em>, (2) <em>Yapılaşma</em> (mikrobölgeleme ve denetim), (3) <em>Açık ve yeşil alanlar</em>, (4) <em>Altyapı</em> (drenaj, kesintisiz enerji/su), (5) <em>Ulaşım</em> (geniş alternatif yollar), (6) <em>Toplumsal hazırlık</em>.',
                '<strong>Detroit vs. Paris (s. 107–108):</strong> <em>Detroit</em> (20. yy ortası otomotiv sanayisi, ızgara plan, demir yolu ve liman çevresinde sanayi/işçi konutları) vs. <em>Paris</em> (merkezî-dairesel tarihî plan, Seine Nehri çevresinde ticaret/yönetim/turizm/moda/kültür — çok işlevli küresel başkent).',
                '<strong>Mavi Muz Megalopolisi (s. 109):</strong> Kuzey İtalya’dan Benelüks üzerinden İngiltere’ye uzanan dev kent kuşağı; tarihsel ticaret, Sanayi Devrimi, AB kurumları ve inovasyon merkezi. <em>Türkiye potansiyeli:</em> Başta <strong>Marmara (İstanbul–Kocaeli–Sakarya–Bursa–Tekirdağ)</strong> koridoru.'
              ]
            }
          ],
          examTip: '4.2 konusu haftada 4 ders saati okutulan sınıflara özgüdür! Küresel örneklerde Şanghay’ın 1980 sonrası serbest ticaret bölgeleriyle dönüşümünü ve Eskitaşlı (103 m, ızgara, tarım) – Hayriye (540–600 m, dağınık, ormancılık) farkını unutmayın.',
          turkeyExample: 'Kadirli ve Beypazarı yerel; Eskişehir, Samsun ve Gaziantep bölgesel; İstanbul ise küresel etki alanına sahiptir. Marmara ekseni Türkiye’nin megalopolis adayıdır.',
          worldExample: 'Kiev Dinyeper kıyısında bölgesel merkez, Johannesburg maden-finans gücüyle bölgesel, Şanghay ve New York ise küresel etki merkezleridir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 4.1 — Yerleşme Desenleri ve Ders Kitabı Örnekleri Eşleştirme (s. 86–98)',
        matchingDesc: 'Örnek yerleşmeyi baskın mekânsal deseni veya etki alanıyla eşleştirin.',
        matching: [
          { left: 'Atça (Aydın) ve Palmanova (İtalya)', right: 'Radyal (ışınsal) desen' },
          { left: 'Charlottenburg (Romanya) ve Eguisheim', right: 'Dairesel (oval) desen' },
          { left: 'Barcelona (İspanya) ve Eskitaşlı (1897)', right: 'Izgara kalıp desen' },
          { left: 'Suloszowa (Polonya) ve Amasya', right: 'Çizgisel desen' },
          { left: 'Mu Cang Chai (Vietnam)', right: 'Rassal (tesadüfi) desen' },
          { left: 'Kadirli (Osmaniye) ve Beypazarı', right: 'Yerel etki alanlı yerleşme' },
          { left: 'Kiev (Ukrayna) ve Johannesburg', right: 'Bölgesel etki alanlı yerleşme' },
          { left: 'Şanghay (Çin) ve New York', right: 'Küresel etki alanlı yerleşme' }
        ],
        tfTitle: 'Etkinlik 4.2 — Yerleşmeler Doğru / Yanlış',
        trueFalse: [
          { statement: 'Aydın’ın Atça Mahallesi ve İtalya’daki Palmanova, radyal (ışınsal) yerleşme desenine örnektir.', answer: true, explanation: 'Doğru. Merkezî odaktan dışa açılan ışınsal yollarla gelişmişlerdir.' },
          { statement: 'Bursa’nın Hayriye Mahallesi düz ovada ızgara planlı kurulmuşken, Kırklareli’nin Eskitaşlı köyü engebeli alanda dağınıktır.', answer: false, explanation: 'Yanlış. Tam tersidir: Eskitaşlı (103 m) düz ovada ızgara planlı/tarım odaklı, Hayriye (540–600 m) engebeli alanda dağınık/ormancılık odaklıdır.' },
          { statement: 'Rotterdam’ın yüz ölçümünün %90’ından fazlası deniz seviyesinin altında olup Room for the River 2.0 ile 4 nehre güvenli taşkın alanı oluşturulmuştur.', answer: true, explanation: 'Doğru. Dakpark yeşil çatısı ile birlikte iklim ve taşkın direnci sağlanmaktadır.' },
          { statement: 'Şanghay 1980’li yıllardan itibaren serbest ticaret bölgeleri ve liman/finans gücüyle küresel etki merkezine dönüşmüştür.', answer: true, explanation: 'Doğru. Etki alanları zamanla ve politikalarla değişebilir.' },
          { statement: 'Mavi Muz Megalopolisi Güney Amerika’da And Dağları boyunca uzanan kırsal tarım kuşağıdır.', answer: false, explanation: 'Yanlış. Kuzey İtalya’dan Benelüks üzerinden İngiltere’ye uzanan Avrupa kent-sanayi kuşağıdır.' }
        ],
        openQuestions: [
          {
            question: 'Eskitaşlı köyü (Lüleburgaz) ile Hayriye Mahallesi’ni (İnegöl) rakım, yerleşme deseni, ulaşım ve temel geçim kaynağı açısından karşılaştırınız.',
            modelAnswer: 'Eskitaşlı: 103 m rakım, düz ova, ızgara plan, kolay ve düzenli ulaşım, geniş tarım arazisi. Hayriye: 540–600 m rakım, küçük vadili engebeli arazi, dağınık yerleşme, eğimli/maliyetli ulaşım, başlıca geçim ormancılık ve aralıklı tarım parselleri.'
          },
          {
            question: 'Afete Dirençli Yerleşme şemasındaki 6 temel başlığı birer uygulama örneğiyle açıklayınız.',
            modelAnswer: '1) Konum (fay ve dere yatağı dışına kurulum), 2) Yapılaşma (mikrobölgeleme, yapı denetimi), 3) Açık/yeşil alanlar (toplanma alanı, geçirgen park), 4) Altyapı (drenaj, kesintisiz su/enerji), 5) Ulaşım (geniş alternatifli acil yollar), 6) Toplumsal hazırlık (afet eğitimi ve tatbikat).'
          },
          {
            question: 'Bursa Nilüfer ve Rotterdam (Yeşil Çatılar/Dakpark & Room for the River 2.0) uygulamalarının hangi afetlere direnç kazandırdığını belirtiniz.',
            modelAnswer: 'Bursa Nilüfer mikrobölgeleme ve yapı denetimiyle depreme, yeşil alan/drenajla sel ve sıcak hava dalgalarına direnç kazanır. Rotterdam ise yeşil çatılar/Dakpark ile ısı adası ve su baskınına, Room for the River 2.0 ile nehir taşkınlarına karşı direnç geliştirir.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 4.1 — 6 Kavramla Afete Dirençli Yerleşme Metni (s. 94)',
          description: '“Afet, Afete dirençli olmak, Mekânsal desen, Mekânsal unsur, Organize etmek, Yerleşme” kavramlarını kullanarak kendi özgün değerlendirmenizi yazınız.',
          fields: [
            { id: 'u4-ws-nilufer', label: '1. Bursa Nilüfer’de Mekânsal Organizasyon & Direnç Kazanılan Afetler', placeholder: 'Mikrobölgeleme, yapı denetim, yağmur suyu drenajı...' },
            { id: 'u4-ws-dakpark', label: '2. Rotterdam Dakpark ve Room for the River 2.0 Uygulaması', placeholder: 'Yeşil çatı parkı, 30+ lokasyonda taşkın odaları, 4 nehir...' },
            { id: 'u4-ws-kendi', label: '3. 6 Kavramı Kullanarak Yazdığım Özgün Metin (Kendi İlçem İçin)', placeholder: 'Yerleşmemizin mekânsal desenini organize ederek afetlere dirençli olmak için...' }
          ]
        },
        performanceTask: {
          title: '4. Ünite Performans Görevi — Yaşadığım Çevrenin Mekânsal Organizasyon Sunusu (s. 100–102)',
          description: '6 inceleme başlığıyla (konum, ulaşım, desen, nüfus yoğunluğu, ekonomik faaliyetler, afet riski) yaşadığınız yerleşmeyi çözümleyip geleceğe dair öngörüler sununuz (s. 101 analitik rubrik: 5 ölçüt × 20 = 100 puan).',
          rubric: [
            { criterion: 'Bilgi Toplama (20 Puan)', excellent: '20p — 6 başlık için güncel ve güvenilir harita/veri toplanmış.', good: '15p — Çoğu başlık veriyle desteklenmiş.', needsWork: '5–10p — Veri eksik.' },
            { criterion: 'Bilgileri Düzenleme (20 Puan)', excellent: '20p — Uydu görüntüsü ve tablo düzenli yapılandırılmış.', good: '15p — Temel düzen yeterli.', needsWork: '5–10p — Dağınık.' },
            { criterion: 'İlişki Kurma (20 Puan)', excellent: '20p — Doğal/beşerî koşullar ile desen ve afet riski ilişkilendirilmiş.', good: '15p — Kısmi ilişki kurulmuş.', needsWork: '5–10p — İlişki zayıf.' },
            { criterion: 'Sonuç Çıkarma (20 Puan)', excellent: '20p — Geleceğe dönük gerçekçi ve dirençli öngörüler üretilmiş.', good: '15p — Genel çıkarımlar mevcut.', needsWork: '5–10p — Öngörü yok.' },
            { criterion: 'Sunum Yapma (20 Puan)', excellent: '20p — Etkileyici görsel tasarım ve akıcı sunum.', good: '15p — Anlaşılır sunum.', needsWork: '5–10p — Okunaksız veya eksik.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme Formu — 4. Ünite (s. 102)',
          items: [
            '8 yerleşme desenini Türkiye ve dünya uydu örneklerinden ayırt edebiliyorum.',
            'Yerleşme içi organizasyonun 5 ilkesini (Şekil 4.1) açıklayabiliyorum.',
            'Kadirli, Kiev ve Şanghay örnekleriyle yerel/bölgesel/küresel etki ölçeğini karşılaştırabiliyorum.',
            'Afete dirençli yerleşme için 6 temel boyutu değerlendirebiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Mekânsal Desen', def: 'Yerleşmelerin harita veya uydu görüntüsündeki diziliş biçimi (dağınık, toplu, kümelenmiş, dairesel, çizgisel, rassal, radyal, ızgara).' },
        { term: 'Mekânsal Hiyerarşi', def: 'Türkiye’de köyden kasabaya, şehre, büyükşehre ve metropole uzanan hizmet ve önem sıralaması.' },
        { term: 'Mekânsal Etki', def: 'Bir yerleşmenin ekonomik, sosyal, kültürel, siyasi ve idari işlevleriyle çevresindeki mekânları etkileme alanı.' },
        { term: 'Mavi Muz (Blue Banana)', def: 'Kuzey İtalya’dan Benelüks üzerinden İngiltere’ye uzanan Avrupa’nın en yoğun sanayi-finans-ulaşım megalopolis kuşağı.' },
        { term: 'Afete Dirençli Yerleşme', def: 'Konum, yapılaşma, yeşil alan, altyapı, ulaşım ve toplumsal hazırlık ilkeleriyle afet zararlarını azaltan kent modeli.' }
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
      labTitle: 'Türkiye Stratejik/Kritik Madenler, 12 Enerji Hattı & Sanayi Stüdyosu',
      summary:
        'İzmir-Dikili TDİOSB’den başlayarak gıda güvencesi ve israfı (93 kg/kişi-yıl), Tarım 1.0→4.0, Komşuköy Agrivoltaik ve Montreal Hidroponik seralar, Bor (%74) ile 11 stratejik-kritik maden ve Beylikova NTE, 12 enerji boru hattı ile 2007–2053 enerji verimliliği yol haritası, GAOSB ve ASELSAN vakalarını kapsar.',
      keywords: ['Arazi kullanımı', 'Endüstri 4.0', 'Enerji yönetimi', 'Gıda güvencesi', 'Gıda güvenliği', 'Ham madde', 'Kritik maden', 'Organize sanayi bölgesi (OSB)', 'Sanayi', 'Sanayi türleri', 'Stratejik maden', 'Sürdürülebilirlik', 'Tarım', 'Tarım 4.0', 'Tedarik zinciri', 'Yenilenebilir enerji', 'Yenilenemeyen enerji'],
      values: ['D17. Tasarruf', 'D19. Vatanseverlik', 'D13. Sağlıklı Yaşam', 'D5. Duyarlılık'],
      skills: ['SBAB8 Coğrafi Sorgulama', 'KB2.17 Değerlendirme', 'KB2.10 Çıkarım Yapma', 'SBAB4 Değişim ve Süreklilik'],
      topics: [
        {
          id: 'u5-t1',
          code: 'COĞ.11.5.1',
          title: 'Tarımsal Faaliyetler ve Gıda Güvencesi',
          in2Hour: true,
          pages: 's. 114–121',
          outcome: 'Tarımsal faaliyetleri gıda güvencesi açısından sorgulayabilme.',
          processSteps: [
            'Ekonomide sürdürülebilirlik zihin haritasını (s. 112), İzmir-Dikili TDİOSB’yi (s. 113) ve gıda güvencesinin 4 boyutunu ilişkilendirir.',
            'Küresel ve ulusal tarım verileriyle gıda israfı ve tedarik zinciri sorunlarını sorgular.'
          ],
          homeworkTask: 'Evde bir haftalık gıda israfını azaltmak için 5 uygulanabilir adım belirleyip UNEP (%61 evsel / %26 hizmet / %13 perakende) verileriyle ilişkilendiriniz.',
          sections: [
            {
              heading: '1. Ekonomide Sürdürülebilirlik, İzmir-Dikili TDİOSB ve Gıda Güvencesi (s. 112–116)',
              paragraphs: [
                'Konuya Başlarken (s. 113), jeotermal enerji destekli modern <strong>İzmir-Dikili Tarıma Dayalı İhtisas (Sera) Organize Sanayi Bölgesi (TDİOSB)</strong> ile sürdürülebilir üretimi tanıtır. <strong>1948 İnsan Hakları Evrensel Beyannamesi</strong> gıdaya erişimi temel insan hakkı sayar.',
                '<strong>Gıda Güvencesinin 4 Boyutu:</strong> <em>(1) Bulunabilirlik</em> (yeterli arz), <em>(2) Ulaşılabilirlik</em> (fiziksel ve ekonomik erişim), <em>(3) Kalite</em> (besleyicilik ve çeşitlilik) ve <em>(4) Gıda Güvenliği</em> (hijyenik ve zararsız olması).'
              ]
            },
            {
              heading: '2. Küresel Veriler, Türkiye Tarımı (TÜİK 2024) ve Gıda İsrafı (s. 117–121)',
              table: {
                headers: ['Ölçek / Gösterge', 'Güncel Veri (Ders Kitabı)', 'Coğrafi Anlamı'],
                rows: [
                  ['Dünya 2050 Nüfus & Gıda', '9,7 milyar nüfus · +%50 üretim ihtiyacı', 'Sınırlı arazi/suyla verimlilik artışı zorunludur.'],
                  ['Küresel Açlık & Arazi Bozulması', '735 milyon aç · tarım alanlarının %33’ü verimsiz', 'Erozyon, tuzlanma ve savaşlar riski büyütür.'],
                  ['Türkiye Tarım (TÜİK 2024)', '85,5 mn nüfus · >70 milyar $ üretim · 8 milyar $ dış ticaret fazlası', 'Tarım alanı 26,6 → 24 mn ha; ort. yağış 653 mm (%15–25 azalış riski).'],
                  ['Gıda İsrafı (UNEP & Türkiye)', 'Türkiye: kişi başı 93 kg/yıl · %17 hazır gıda çöpte', 'UNEP payları: %61 evsel, %26 hizmet, %13 perakende; 9,6 mn km² alan, %25 temiz su israfı.']
                ]
              }
            }
          ],
          examTip: 'Gıda güvencesinin 4 boyutu (bulunabilirlik, ulaşılabilirlik, kalite, gıda güvenliği) ile Türkiye’deki 93 kg/kişi-yıl gıda israfını ve %61 evsel UNEP payını dikkatle öğrenin!',
          turkeyExample: 'İzmir-Dikili TDİOSB ve Karadeniz Tahıl Koridoru diplomasisi Türkiye’nin üretim ve küresel tedarik zincirindeki gücünü gösterir.',
          worldExample: 'İsraf edilen gıdalar için dünyada 9,6 mn km² arazi ve tatlı su kaynaklarının %25’i boşa harcanmaktadır.'
        },
        {
          id: 'u5-t2',
          code: 'COĞ.11.5.2',
          title: 'Tarım Uygulamalarında Sürdürülebilirlik',
          in2Hour: false,
          pages: 's. 122–137',
          outcome: 'Dünya ve Türkiye’deki tarım uygulamalarını sürdürülebilirlik ölçütlerine göre değerlendirebilme.',
          processSteps: [
            'BM 1987 Brundtland Raporu ışığında Tarım 1.0→4.0 evrimini ve 3 sürdürülebilirlik boyutunu açıklar.',
            'Komşuköy Agrivoltaik, Montreal Hidroponik çatı seraları, İyi Tarım ve Türkiye’nin yeterlilik oranlarını değerlendirir.'
          ],
          homeworkTask: 'Fındık (%67 dünya payı), kuru incir veya kayısı ürünlerinden birinin iklim isteğini, üretim bölgesini ve 2023–2024 yeterlilik derecesini araştırınız.',
          sections: [
            {
              heading: '1. Brundtland (1987), Tarım 1.0→4.0 ve Türkiye’de Dönüşüm (s. 122–132)',
              paragraphs: [
                'Sürdürülebilirlik kavramı küresel düzeyde <strong>1987 BM Brundtland Raporu</strong> ile tanımlanmıştır. Tarım tarihi dört aşamada incelenir: <em>Tarım 1.0</em> (insan/hayvan gücü), <em>Tarım 2.0</em> (makine/kimyasal gübre), <em>Tarım 3.0</em> (otomasyon/GPS), <em>Tarım 4.0</em> (sensör, dron, uydu, yapay zekâ ve robotik).'
              ],
              bullets: [
                '<strong>İyi Tarım Uygulamaları (2007 → 2024):</strong> 18 → <strong>71 il</strong> · 651 → <strong>7.822 üretici</strong> · 5.361 → <strong>393.146 ha</strong> · 56 bin → <strong>6.135.681 ton</strong>.',
                '<strong>Türkiye Yapısal Dönüşüm (1970 → 2024):</strong> Tarımsal istihdam <strong>%70,9 → %14,8</strong>; GSYİH payı <strong>%37,3 → %5,6</strong>; dış ticarette ihracat <strong>17 → 33 milyar $</strong>, ithalat <strong>11 → 22 milyar $</strong>.',
                '<strong>15 Bitkisel Ürün &amp; 5 Hayvancılık Alanı:</strong> Fındık (<strong>%67 dünya 1.’si</strong>), incir (dünya 1.’si), çay (dünya 5.’si), zeytin (ilk 5), üzüm (%60 çekirdekli/%40 çekirdeksiz), sebze (%4 alan/%27 üretim); küçükbaş, büyükbaş, kümes (%95 tavuk), arıcılık ve balıkçılık (%70–80 Karadeniz).',
                '<strong>2023–2024 Yeterlilik Dereceleri (s. 168):</strong> Fındık <strong>%573,6</strong>, Kayısı <strong>%379,3</strong>, İncir <strong>%332,4</strong>, Buğday <strong>%118,4</strong>, Soya <strong>%4,1</strong>.'
              ]
            },
            {
              heading: '2. Örnek Uygulamalar: Komşuköy Agrivoltaik ve Montreal Hidroponik Çatı Seraları (s. 134–137)',
              bullets: [
                '<strong>İstanbul Komşuköy Agrivoltaik:</strong> Güneş panelleri ile tarımsal üretimin aynı arazide birleştirilmesi; geleneksel ayrı kullanıma göre <strong>%33–%230 daha az arazi</strong> gereksinimiyle hem enerji hem gıda üretir.',
                '<strong>Kanada Montreal Hidroponik Çatı Seraları:</strong> Şehir içi bina çatılarında topraksız kapalı devre üretim; klasik seralara kıyasla yaklaşık <strong>yarı enerji</strong> tüketerek birim alandan <strong>300 kata kadar daha fazla ürün</strong> imkânı sunar.',
                '<strong>Altı Şapka Tekniği Tartışmaları:</strong> Monokültür tarım, yoğun seracılık ve agroforestry (tarımsal ormancılık) uygulamaları ekonomik/sosyal/çevresel açıdan değerlendirilir.'
              ]
            }
          ],
          examTip: 'Türkiye fındıkta dünya üretiminin yaklaşık %67’siyle 1.’dir; yeterlilik oranında soya (%4,1) ithalata bağımlılık örneğidir. Komşuköy = Agrivoltaik (güneş + tarım); Montreal = Hidroponik çatı serası!',
          turkeyExample: 'İyi Tarım Uygulamaları 2007’de 18 ildeyken 2024’te 71 ile ve 6,14 mn ton üretime ulaşmıştır; İstanbul Komşuköy agrivoltaik öncüdür.',
          worldExample: 'Kanada Montreal’deki hidroponik çatı seraları kent içi gıda güvencesi ve düşük lojistik karbonu açısından dünyaya modeldir.'
        },
        {
          id: 'u5-t3',
          code: 'COĞ.11.5.3',
          title: 'Stratejik ve Kritik Madenler',
          in2Hour: false,
          pages: 's. 138–146',
          outcome: 'Dünya ve Türkiye’de bulunan stratejik-kritik madenlerin ülke ekonomileri ve uluslararası ilişkilerdeki yerine yönelik çıkarım yapabilme.',
          processSteps: [
            'Cevher, rezerv ve tenör kavramlarıyla 16 stratejik, 26 kritik ve 9 ortak madenin küresel dağılışını analiz eder.',
            'Bor (%74) ve Eskişehir-Beylikova NTE (694 mn ton) üzerinden yüksek katma değerli uç ürün çıkarımları yapar.'
          ],
          homeworkTask: 'Aşağıdaki 11 maden tablosundan Türkiye’nin öne çıktığı 3 madeni seçerek dünya rezerv/üretim paylarını ve savunma/yeşil teknoloji kullanım alanlarını özetleyiniz.',
          sections: [
            {
              heading: '1. Bilgi Kutusu ve 16 Stratejik / 26 Kritik / 9 Ortak Maden (s. 138–140)',
              paragraphs: [
                '<strong>Cevher:</strong> Ekonomik olarak işlenebilen madenli kayaç. <strong>Maden Rezervi:</strong> Yer altında varlığı kanıtlanmış toplam miktar. <strong>Tenör:</strong> Cevher içindeki saf metal yüzdesi. Ders kitabı infografiğinde (s. 139) <strong>16 stratejik</strong>, <strong>26 kritik</strong> ve <strong>9 hem stratejik hem kritik maden</strong> (<em>Boksit, Çinko, Demir, Kobalt, Krom, Manganez, Molibden, Niyobyum, Titanyum</em>) tanımlanır.'
              ]
            },
            {
              heading: '2. 11 Maden Küresel Rezerv Liderleri ve Türkiye Yatakları (s. 140–146)',
              table: {
                headers: ['Maden', 'Küresel Rezerv Lideri', 'Türkiye Payı / Başlıca Sahalar'],
                rows: [
                  ['Bor Mineralleri', 'Türkiye (%74 rezerv!)', 'Kırka, Emet, Bigadiç, Kestelek (küresel üretim payı %40,07)'],
                  ['Kobalt', 'Kongo DC (%55 rezerv, %70,81 üretim)', 'Manisa/Gördes, Çaldağ, Eskişehir/Mihalıççık'],
                  ['Krom', 'Kazakistan (%41), G. Afrika (%36)', 'Türkiye: %5 rezerv, %8 üretim (Elazığ/Guleman, Muğla vb.)'],
                  ['Molibden', 'Çin (%39)', 'Sınırlı rezerv — çelik alaşımı ve enerji ekipmanı'],
                  ['Titanyum', 'Avustralya (%38)', 'Alaşehir (Manisa), Karasu (Sakarya) sahaları'],
                  ['Nikel', 'Endonezya (%42 rezerv, %54,99 üretim)', 'Batarya ve paslanmaz çelik girdisi'],
                  ['Niyobyum', 'Brezilya (%94)', 'Türkiye’de ekonomik rezerv yok (yüksek süper alaşım)'],
                  ['Boksit (Alüminyum)', 'Gine (%25), Avustralya (%24)', 'Seydişehir (Konya), Akseki (Antalya), Milas (Muğla)'],
                  ['Çinko', 'Çin (%20), Avustralya (%20)', 'Galvaniz, alaşım ve pil üretimi'],
                  ['Demir', 'Avustralya (%28 rezerv, %33,71 üretim)', 'Sivas (Divriği), Malatya (Hekimhan–HasanÇelebi)'],
                  ['Manganez', 'Güney Afrika (%33)', 'Çelik üretimi ve batarya katotları']
                ]
              },
              bullets: [
                '<strong>Eskişehir–Beylikova NTE (17 Element):</strong> <strong>694 milyon ton</strong> rezervle dünyada tek alanda <strong>2. büyük</strong> yataktır; yıllık <strong>10 bin ton</strong> pilot tesisten <strong>570 bin ton</strong> sanayi tesisine geçiş hedeflenmektedir (4 yeni araştırma ili: Eskişehir, Sivas, Burdur, Malatya).'
              ]
            }
          ],
          examTip: 'Resmî 2026–2027 ders kitabına göre Türkiye’nin dünya BOR rezervi payı %74’tür! 9 hem stratejik hem kritik madenden özellikle Kobalt (KDC), Niyobyum (Brezilya %94), Krom (Kazakistan %41) ve Bor’u (%74 TR) ayırt edin.',
          turkeyExample: 'Beylikova’daki 694 mn tonluk NTE sahası ve Kırka/Bandırma bor tesisleri Türkiye’yi uç ürün ihracatında üst lige taşımaktadır.',
          worldExample: 'Niyobyumun %94’ünün Brezilya’da, kobalt üretiminin %70,8’inin Kongo DC’de yoğunlaşması kritik maden tedarik kırılganlığını büyütür.'
        },
        {
          id: 'u5-t4',
          code: 'COĞ.11.5.4',
          title: 'Enerji Kaynakları',
          in2Hour: true,
          pages: 's. 147–155',
          outcome: 'Dünya ve Türkiye’deki enerji kaynaklarının kullanımında meydana gelen değişim ve sürekliliği algılayabilme.',
          processSteps: [
            '1900–2026 tarih şeridindeki 5 dönemde küresel ve ulusal enerji tüketim değişimini çözümler.',
            'Türkiye’nin 12 enerji nakil hattını ve 2007–2053 Enerji Verimliliği Yol Haritasını değerlendirir.'
          ],
          homeworkTask: 'Türkiye’nin 12 enerji nakil hattından 4 tanesini (2 ham petrol, 2 doğal gaz) seçip başlangıç-bitiş noktalarını ve jeopolitik önemini yazınız.',
          sections: [
            {
              heading: '1. Beş Tarihsel Dönem (1900–2026) ve Yenilenebilir Örnekler (s. 147–150, 154–155)',
              bullets: [
                '<strong>5 Dönem Tarih Şeridi:</strong> <em>(1) 1900–1945</em> (kömür hâkimiyeti ve petrole geçiş), <em>(2) 1945–1973</em> (ucuz petrol ve sanayi patlaması), <em>(3) 1973–1990</em> (petrol krizleri ve nükleer/gaz arayışı), <em>(4) 1990–2008</em> (doğal gaz yaygınlaşması ve küreselleşme), <em>(5) 2008–2026</em> (güneş/rüzgâr devrimi, elektrikli ulaşım, depolama).',
                '<strong>Dünya &amp; Türkiye Yenilenebilir Örnekleri:</strong> Dünya’da Çin, Norveç, Fas ve ABD Mojave Çölü; Türkiye’de <strong>Konya Karapınar GES</strong>, <strong>Aydın–Denizli jeotermal</strong>, <strong>Çeşme–Bandırma rüzgâr</strong> ve <strong>Atatürk, Keban, Deriner, Yusufeli</strong> barajları.'
              ]
            },
            {
              heading: '2. 12 Enerji Nakil Hattı ve Türkiye Enerji Verimliliği Yol Haritası (s. 151–153)',
              paragraphs: [
                'Türkiye 3 kıtanın kavşağında <strong>12 ana enerji nakil hattı</strong> ile enerji koridoru ve ticaret merkezi (hub) rolü üstlenir: <em>BTC, Irak–Türkiye, TANAP, TAP, Türk Akım, Mavi Akım, Rusya–Türkiye (Batı Hattı), BTE (Bakü–Tiflis–Erzurum), İran–Türkiye, Türkiye–Yunanistan, Türkiye–Suriye ve Iğdır–Nahçıvan</em>. Karadeniz Sakarya Gaz Sahası, Gabar petrolü ve Akkuyu NGS de arz güvenliğini destekler.'
              ],
              table: {
                headers: ['Dönem / Adım', 'Yasal Çerçeve / Plan', 'Hedef ve Somut Çıktı'],
                rows: [
                  ['2007', '5627 Sayılı Enerji Verimliliği Kanunu', 'Enerjinin etkin kullanımı ve israfın önlenmesi için yasal temel.'],
                  ['2012', 'Enerji Verimliliği Strateji Belgesi', '2023’e kadar enerji yoğunluğunu azaltma hedefleri.'],
                  ['2017–2023', 'I. Ulusal Enerji Verimliliği Eylem Planı', '24,6 mn TEP tasarruf ve 10,9 milyar $ ekonomik katkı.'],
                  ['2024–2030', 'II. Ulusal Enerji Verimliliği Eylem Planı', '7 sektörde 65 eylem · enerji tüketiminde %16 azalma · 25 mn ton/yıl sera gazı önleme.'],
                  ['2053', '2053 Net Sıfır Emisyon Vizyonu', 'Düşük karbonlu, verimli ve yenilenebilir ağırlıklı enerji ekonomisi.']
                ]
              }
            }
          ],
          examTip: 'Enerji Verimliliği Yol Haritası’ndaki 2024–2030 II. Plan hedeflerini (%16 azalma, 25 mn ton/yıl sera gazı, 7 sektör 65 eylem) ve Iğdır–Nahçıvan hattı dâhil 12 nakil hattını unutmayın!',
          turkeyExample: 'I. Planla 24,6 mn TEP tasarruf sağlanmış, II. Plan (2024–2030) ile 2053 Net Sıfır hedefine ilerlenmektedir.',
          worldExample: 'ABD Mojave Çölü ve Fas’taki dev güneş santralleri ile Norveç’in hidroelektrik altyapısı küresel enerji dönüşümünü örnekler.'
        },
        {
          id: 'u5-t5',
          code: 'COĞ.11.5.5',
          title: 'Sanayileşmenin Mekânsal Etkileri',
          in2Hour: false,
          pages: 's. 156–165',
          outcome: 'Sanayi faaliyetlerinin mekânsal etkilerini sorgulayabilme.',
          processSteps: [
            '4 Endüstri Devrimi’nin (1760→2011+) mekânsal ve teknolojik etkilerini sıralar.',
            '6 sanayi ili eşleştirmesi, Gaziantep OSB (GAOSB / Yeşil OSB) ve ASELSAN vakalarını çözümler.'
          ],
          homeworkTask: 'Yaşadığınız ildeki bir OSB’nin kuruluş yerini etkileyen faktörleri (ham madde, enerji, ulaşım, pazar, iş gücü) GAOSB ve Yeşil OSB ölçütleriyle karşılaştırınız.',
          sections: [
            {
              heading: '1. Dört Endüstri Devrimi ve 6 Sanayi Merkezi (s. 156–159)',
              bullets: [
                '<strong>1. Sanayi Devrimi (1760–1840):</strong> Buhar gücü, mekanizasyon ve kömür havzaları.',
                '<strong>2. Sanayi Devrimi (1840–1950):</strong> Elektrik, seri üretim (montaj bandı), petrol ve ağır sanayi.',
                '<strong>3. Sanayi Devrimi (1950–2011):</strong> Elektronik, bilgi teknolojileri ve otomasyon.',
                '<strong>4. Sanayi Devrimi / Endüstri 4.0 (2011+):</strong> <em>Siber Fiziksel Sistemler</em>, nesnelerin interneti, büyük veri ve yapay zekâ.',
                '<strong>6 İl × 6 Tesis İncelemesi (s. 158):</strong> Bursa, Gaziantep, Konya, Mersin, Karabük ve Kocaeli — ham madde, enerji (Karabük taş kömürü), liman/ulaşım (Mersin/Kocaeli) ve pazar/iş gücü avantajları.'
              ]
            },
            {
              heading: '2. İki Öncü Türkiye Vakası: GAOSB (Yeşil OSB) ve ASELSAN (s. 160–162)',
              paragraphs: [
                '<strong>Gaziantep Organize Sanayi Bölgesi (GAOSB) &amp; Yeşil OSB:</strong> Güneydoğu Anadolu’nun üretim ve ihracat üssü olan GAOSB; ortak atık su arıtma, güneş enerjisi santralleri, kaynak verimliliği ve düşük karbon hedefiyle <strong>Yeşil OSB</strong> dönüşümünün Türkiye’deki öncü örneklerindendir.',
                '<strong>ASELSAN (1975):</strong> Yerli savunma ve ileri teknoloji elektroniği ihtiyacından doğan ASELSAN, yüksek katma değerli Ar-Ge ürünlerini bugün <strong>80’den fazla ülkeye ihraç ederek</strong> Türkiye’nin dış politikadaki stratejik özerkliğini ve teknolojik sanayi gücünü pekiştirmektedir.'
              ]
            }
          ],
          examTip: '4. Endüstri Devrimi’nin anahtar kavramı "Siber Fiziksel Sistemler"dir (2011+). GAOSB = Yeşil OSB dönüşümü; ASELSAN (1975) = 80+ ülkeye ihracat yapan savunma teknolojisi vakası!',
          turkeyExample: 'Gaziantep GAOSB, Ankara’da ASELSAN (1975) ve Bursa Gemlik Togg Kampüsü modern sanayi ekosistemimizin başlıca örnekleridir.',
          worldExample: 'Almanya Ruhr Havzası’nın ağır kömür-çelik sanayisinden temiz teknoloji ve lojistiğe dönüşümü mekânsal sürdürülebilirliğe modeldir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 5.1 — Ekonomik Faaliyetler ve Ders Kitabı Vakaları Eşleştirme',
        matchingDesc: 'Kavram veya tesisi doğru karşılığıyla eşleştirin.',
        matching: [
          { left: 'İstanbul Komşuköy uygulaması', right: 'Agrivoltaik (Güneş Paneli + Tarım)' },
          { left: 'Kanada Montreal çatı seraları', right: 'Hidroponik (Topraksız) Kent Tarımı' },
          { left: 'Türkiye’nin dünya rezervinin %74’üne sahip olduğu maden', right: 'Bor Mineralleri' },
          { left: 'Eskişehir–Beylikova (694 milyon ton, dünyada 2.)', right: 'Nadir Toprak Elementleri (NTE)' },
          { left: '1975 kuruluşlu, 80+ ülkeye savunma elektroniği ihracatı', right: 'ASELSAN' },
          { left: 'Ortak arıtma ve GES’li planlı sanayi dönüşümü', right: 'Gaziantep Yeşil OSB (GAOSB)' }
        ],
        tfTitle: 'Etkinlik 5.2 — Ekonomik Faaliyetler Doğru / Yanlış',
        trueFalse: [
          { statement: 'Türkiye dünya bor rezervlerinin yaklaşık %74’üne sahiptir.', answer: true, explanation: 'Doğru. Kırka, Emet, Bigadiç ve Kestelek başlıca bor havzalarımızdır.' },
          { statement: 'Gıda güvencesinin dört boyutu bulunabilirlik, ulaşılabilirlik, kalite ve gıda güvenliğidir.', answer: true, explanation: 'Doğru. Tüm boyutlar birlikte sağlandığında gerçek gıda güvencesi oluşur.' },
          { statement: 'İstanbul Komşuköy’deki agrivoltaik sistem, geleneksel ayrı kullanıma göre çok daha fazla tarım arazisi harcar.', answer: false, explanation: 'Yanlış. Güneş paneli ve tarım aynı alanda yapıldığından %33–%230 daha az arazi gerektirir.' },
          { statement: 'Gaziantep OSB (GAOSB) ve ASELSAN Türkiye’de Yeşil OSB ile yüksek teknoloji savunma sanayisinin öncülerindendir.', answer: true, explanation: 'Doğru. ASELSAN 1975’ten beri gelişerek 80+ ülkeye ihracat yapmaktadır.' },
          { statement: '2024–2030 II. Ulusal Enerji Verimliliği Eylem Planı enerji tüketimini %16 azaltmayı hedeflemektedir.', answer: true, explanation: 'Doğru. 7 sektörde 65 eylemle yılda 25 mn ton sera gazı salımının önlenmesi hedeflenir.' }
        ],
        structuredGrid: {
          title: 'Yapılandırılmış Grid — Ekonomik Faaliyetler ve Sürdürülebilirlik (12 Kutucuk, s. 166–175)',
          description: '12 kutucuktaki kavram ve vakaları inceleyerek her soruya uyan tüm numaraları seçip “Kontrol Et”e tıklayınız.',
          cells: [
            { num: 1, label: 'Bor Mineralleri (%74 TR)' },
            { num: 2, label: 'NTE (Beylikova 694 mn t)' },
            { num: 3, label: 'Komşuköy Agrivoltaik' },
            { num: 4, label: 'Montreal Hidroponik Çatı' },
            { num: 5, label: 'TANAP / TAP Boru Hattı' },
            { num: 6, label: 'BTC Ham Petrol Hattı' },
            { num: 7, label: 'Gaziantep Yeşil OSB' },
            { num: 8, label: 'ASELSAN (1975)' },
            { num: 9, label: 'İzmir-Dikili TDİOSB' },
            { num: 10, label: 'Karabük Demir-Çelik' },
            { num: 11, label: 'Enerji Verimliliği II. Plan' },
            { num: 12, label: 'Brundtland (1987) İlkesi' }
          ],
          questions: [
            { prompt: 'A) Hangi kutucuklar Tarım 4.0 veya sürdürülebilir tarım/gıda üretim uygulamalarıdır?', answers: [3, 4, 9], explanation: 'Komşuköy Agrivoltaik (3), Montreal Hidroponik Çatı Serası (4) ve İzmir-Dikili jeotermal TDİOSB (9) yenilikçi tarım örnekleridir.' },
            { prompt: 'B) Hangi kutucuklar Türkiye’nin yüksek teknolojili stratejik veya kritik maden varlığını gösterir?', answers: [1, 2], explanation: 'Bor (%74 rezerv, 1) ve Beylikova NTE (694 mn ton, 2) stratejik/kritik madenlerdir.' },
            { prompt: 'C) Hangi kutucuklar Türkiye’nin enerji koridoru veya enerji verimliliği politikalarıyla doğrudan ilgilidir?', answers: [5, 6, 11], explanation: 'TANAP/TAP (5) ve BTC (6) nakil hatlarıdır; II. Plan (11) 2024–2030 verimlilik yol haritasıdır.' },
            { prompt: 'D) Hangi kutucuklar sanayi kuruluşları, Yeşil OSB veya savunma sanayisi örnekleridir?', answers: [7, 8, 10], explanation: 'GAOSB (7), ASELSAN (8) ve Karabük Demir-Çelik (10) sanayi örnekleridir; Brundtland (12) sürdürülebilirliğin kavramsal raporudur.' }
          ]
        },
        openQuestions: [
          {
            question: 'İstanbul Komşuköy Agrivoltaik ve Montreal Hidroponik Çatı Serası uygulamalarının gıda güvencesi ve arazi kullanımına katkılarını açıklayınız.',
            modelAnswer: 'Komşuköy agrivoltaik aynı arazide hem güneş enerjisi hem tarım üreterek %33–%230 daha az arazi kullanır. Montreal hidroponik çatı seraları kent içi binalarda yarı enerjiyle 300 kata kadar ürün vererek lojistik kaybını ve arazi baskısını azaltır.'
          },
          {
            question: 'Türkiye’nin Bor (%74) ve Beylikova NTE (694 mn ton) rezervlerini ham cevher yerine uç ürüne dönüştürmesi neden stratejiktir?',
            modelAnswer: 'Katma değeri onlarca kat artırır, cari açığı ve savunma/yeşil teknolojide dışa bağımlılığı azaltır, nitelikli mühendislik istihdamı oluşturur.'
          },
          {
            question: 'Türkiye Enerji Verimliliği Yol Haritası’nın 2017–2023 I. Plan çıktıları ile 2024–2030 II. Plan hedeflerini yazınız.',
            modelAnswer: 'I. Plan (2017–2023): 24,6 mn TEP tasarruf ve 10,9 milyar $ katkı. II. Plan (2024–2030): 7 sektörde 65 eylem, tüketimde %16 azalma ve yılda 25 mn ton sera gazı emisyonu önleme (2053 Net Sıfır hedefiyle uyumlu).'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 5.1 — Ekonomide Sürdürülebilirlik ve GZFT Özeti (s. 112–113, 166)',
          description: 'Tarım, maden/enerji ve sanayi alanlarında Türkiye’nin güçlü/geliştirilebilir yönlerini not ediniz.',
          fields: [
            { id: 'u5-ws-tarim', label: '1. Gıda Güvencesi, İsraf (93 kg/kişi) ve Tarım 4.0 Çözümlerim', placeholder: 'Komşuköy agrivoltaik, İyi Tarım (71 il), soğuk zincir...' },
            { id: 'u5-ws-maden', label: '2. Bor (%74), Beylikova NTE ve 12 Enerji Hattının Stratejik Önemi', placeholder: 'Uç ürün işleme, TANAP/TAP/BTC, 2024–2030 II. Plan...' },
            { id: 'u5-ws-sanayi', label: '3. GAOSB Yeşil OSB ve ASELSAN Örneğinden Çıkardığım Ders', placeholder: 'Ar-Ge, düşük karbonlu üretim, ihracat ve stratejik özerklik...' }
          ]
        },
        performanceTask: {
          title: '5. Ünite Performans Görevi — Gıda Güvencesinin Geleceği Bilgi Görseli (s. 163–165)',
          description: '2050’de 9,7 milyar nüfus, iklim değişikliği ve gıda israfı verilerini kullanarak sürdürülebilir çözümler sunan veri odaklı bilgi görseli (infografik) hazırlayınız (s. 164–165 analitik rubrik: 5 ölçüt × 20 = 100 puan).',
          rubric: [
            { criterion: 'Veri ve Kaynak Güvenilirliği (20 Puan)', excellent: '20p — FAO, UNEP ve TÜİK 2024 verileri doğru kaynaklandırılmış.', good: '15p — Temel veriler doğru.', needsWork: '5–10p — Veri/kaynak eksik.' },
            { criterion: 'İklim–Nüfus–Gıda Bağlantısı (20 Puan)', excellent: '20p — Neden-sonuç zinciri grafiklerle eksiksiz kurulmuş.', good: '15p — Ana ilişki mevcut.', needsWork: '5–10p — Yüzeysel.' },
            { criterion: 'Çözüm Önerilerinin Özgünlüğü (20 Puan)', excellent: '20p — Agrivoltaik, hidroponik ve israf önleme adımları somut.', good: '15p — Genel geçer çözümler.', needsWork: '5–10p — Öneri zayıf.' },
            { criterion: 'Bilgi Görseli Tasarımı (20 Puan)', excellent: '20p — Net hiyerarşi, ikon, sade ve okunaklı düzen.', good: '15p — Düzenli.', needsWork: '5–10p — Karışık/metin yığını.' },
            { criterion: 'Sunum ve Farkındalık (20 Puan)', excellent: '20p — Etkili anlatım ve somut çağrı.', good: '15p — Anlaşılır.', needsWork: '5–10p — Eksik.' }
          ]
        },
        selfEval: {
          title: 'Öz ve Akran Değerlendirme Formu — 5. Ünite (s. 165)',
          items: [
            'Gıda güvencesinin 4 boyutunu ve Türkiye’nin yeterlilik oranlarını açıklayabiliyorum.',
            'Bor (%74), Beylikova NTE ve 9 hem stratejik hem kritik madeni ayırt edebiliyorum.',
            'Türkiye’nin 12 enerji hattını ve 2007–2053 verimlilik yol haritasını yorumlayabiliyorum.',
            '4 Endüstri Devrimi, GAOSB Yeşil OSB ve ASELSAN vakalarını değerlendirebiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Gıda Güvencesi', def: 'Bulunabilirlik, ulaşılabilirlik, kalite ve gıda güvenliği boyutlarıyla tüm insanların sürekli yeterli gıdaya erişimi.' },
        { term: 'Tarım 4.0', def: 'Sensör, dron, uydu, yapay zekâ, agrivoltaik ve hidroponik sistemleri birleştiren akıllı sürdürülebilir tarım.' },
        { term: 'Stratejik / Kritik Maden', def: 'Ulusal güvenlik ve yüksek teknoloji için hayati, tedarik riski yüksek madenler (Bor, NTE, Kobalt, Niyobyum).' },
        { term: 'Tenör', def: 'Maden cevheri içinde bulunan saf değerli metal veya mineralin yüzde oranı.' },
        { term: 'Organize Sanayi Bölgesi (OSB)', def: 'Ortak altyapı ve arıtmaya sahip planlı üretim alanı; çevre dostu modern hâli Yeşil OSB’dir.' },
        { term: 'Endüstri 4.0', def: '2011 sonrası Siber Fiziksel Sistemler, otomasyon, büyük veri ve yapay zekâ odaklı üretim devrimi.' }
      ]
    }
  );
})();
