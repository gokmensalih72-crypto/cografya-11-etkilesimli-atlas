(function () {
  window.COG11 = window.COG11 || {};
  window.COG11.UNITS = window.COG11.UNITS || [];

  window.COG11.UNITS.push(
    {
      id: 'unite-6',
      number: 6,
      title: 'Afetler ve Sürdürülebilir Çevre',
      shortTitle: 'Afetler ve Sürdürülebilir Çevre',
      color: '#267652',
      image: './images/unit6.jpg',
      pages: 'Sayfa 176–225',
      hours4: 22,
      hours2: 8,
      labId: 'lab-6',
      labTitle: '9 Gezegen Sınırı Radar Analizi & Canlı Su Ayak İzi Hesaplayıcısı',
      summary:
        'Gezegen sınırlarını ve yapılandırılmış grid etkinliğini, küresel iklim değişikliğine karşı azaltım-uyum stratejilerini, Falkenmark su stresi indeksini, TÜİK 2024 su çekimi verilerini, su ayak izi hesaplamayı ve duvar gazetesi/grup değerlendirmesini kapsar.',
      keywords: ['Gezegen sınırı', 'Biyoçeşitlilik', 'Azaltım ve uyum', 'Su stresi', 'Falkenmark', 'TÜİK 2024 su çekimi', 'Su ayak izi', 'Yeşil beceriler'],
      values: ['D5. Duyarlılık', 'D17. Tasarruf', 'D18. Temizlik', 'D19. Vatanseverlik'],
      skills: ['KB2.20 Sentezleme', 'KB2.18 Tartışma', 'SBAB8 Coğrafi Sorgulama', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      topics: [
        {
          id: 'u6-t1',
          code: 'COĞ.11.6.1',
          title: 'Gezegen Sınırı ve Çevre Sorunları',
          in2Hour: true,
          pages: 's. 179–187',
          outcome: 'Gezegen sınırının zorlanması sonucu oluşan çevre sorunlarına yönelik içerik oluşturabilme.',
          processSteps: [
            'Gezegenin sınırını oluşturan 9 bileşeni ve beşerî etkileri belirler.',
            'Gezegen sınırlarının aşılmasıyla çevre sorunlarının nasıl afetlere dönüştüğünü ilişkilendirip farkındalık içeriği üretir.'
          ],
          homeworkTask: 'Aşılmış 6 gezegen sınırından birini (ör. iklim, azot-fosfor, plastik kirliliği) seçerek tek sayfalık dijital veya çizim farkındalık afişi tasarlayınız.',
          sections: [
            {
              heading: '1. Gezegen Sınırı (Planetary Boundaries) Kavramı (s. 179–184)',
              paragraphs: [
                'İnsanlığın Dünya üzerinde güvenli bir biçimde varlığını sürdürebilmesi için aşılmaması gereken ekolojik eşiklere <strong>Gezegen Sınırları</strong> denir. 9 temel süreçten günümüzde 6’sı aşılmıştır; sınırlar zorlandığında çevre sorunları büyük ölçekli <strong>afetlere</strong> dönüşür.'
              ],
              table: {
                headers: ['Gezegen Sınırı Bileşeni', 'Güncel Durum', 'Temel Beşerî Etki'],
                rows: [
                  ['1. İklim Değişikliği', 'Aşıldı (Yüksek Risk)', 'Fosil yakıtlar, atmosferdeki CO₂’nin 420 ppm’i aşması'],
                  ['2. Biyosfer Bütünlüğü (Biyoçeşitlilik)', 'Aşıldı (Kritik)', 'Habitat tahribatı ve hızlanan tür yok oluşu'],
                  ['3. Arazi Sistemi Değişimi', 'Aşıldı', 'Ormanların kesilmesi, tarım ve kentleşme baskısı'],
                  ['4. Tatlı Su Değişimi', 'Aşıldı', 'Aşırı yer altı suyu çekimi, nehir akışı ve nem bozulması'],
                  ['5. Biyojeokimyasal Akışlar (Azot–Fosfor)', 'Aşıldı (Kritik)', 'Aşırı kimyasal gübre → ötrofikasyon ve müsilaj'],
                  ['6. Yeni Oluşumlar (Kimyasal & Plastikler)', 'Aşıldı', 'Mikroplastikler, sentetik kimyasallar, e-atıklar'],
                  ['7. Okyanus Asitlenmesi', 'Sınıra Yakın / Riskli', 'Fazla CO₂ emilimi → mercan ve kabuklu tehdidi'],
                  ['8. Atmosferik Aerosol Yüklemesi', 'Bölgesel Risk', 'Sanayi dumanı (PM2.5) ve muson dengesi'],
                  ['9. Stratosferik Ozon İncelmesi', 'Güvenli Alanda (İyileşiyor)', 'Montreal Protokolü sayesinde CFC’lerin yasaklanması']
                ]
              }
            },
            {
              heading: '2. Yeşil Beceriler ve Önlem Kültürü (s. 185–187)',
              paragraphs: [
                'Sürdürülebilir bir toplum için gereken bilgi, tutum ve teknik yeterliliklere <strong>yeşil beceriler</strong> denir (sıfır atık, döngüsel ekonomi, enerji/su verimliliği). Ozon tabakasının toparlanması, küresel iş birliğinin sonuç verdiğini gösterir.'
              ]
            }
          ],
          examTip: 'Montreal Protokolü ile güvenli alana dönen tek gezegen sınırı: Stratosferik Ozon Tabakası! 9 sınırın 6’sı aşılmıştır.',
          turkeyExample: 'Marmara Denizi’ndeki 2021 müsilaj (deniz salyası) olayı; biyojeokimyasal akışlar (azot-fosfor) ve deniz suyu ısınmasının yerel aşım örneğidir.',
          worldExample: 'Amazon ormanlarının daralması arazi sistemi değişimi, biyoçeşitlilik ve iklim sınırlarını aynı anda zorlamaktadır.'
        },
        {
          id: 'u6-t2',
          code: 'COĞ.11.6.2',
          title: 'Küresel İklim Değişikliği: Azaltım ve Uyum',
          in2Hour: false,
          pages: 's. 188–196',
          outcome: 'Küresel iklim değişikliğinin etkilerini azaltma ve iklim değişikliğine uyum sağlamaya yönelik stratejileri tartışabilme.',
          processSteps: [
            'Azaltım (mitigation) ve uyum (adaptation) stratejilerini kanıtlarla temellendirir.',
            'Uluslararası iklim anlaşmalarını ve ülke tutumlarını eleştirel biçimde tartışır.'
          ],
          homeworkTask: 'Okulunuzda uygulanabilecek 2 azaltım ve 2 uyum önlemi yazarak uygulama maliyetleri ve etkileri açısından kısaca karşılaştırınız.',
          sections: [
            {
              heading: '1. Azaltım (Mitigation) ve Uyum (Adaptation) Farkı (s. 188–192)',
              table: {
                headers: ['Boyut', 'Azaltım (Mitigation)', 'Uyum (Adaptation)'],
                rows: [
                  ['Temel Amaç', 'Sera gazı salımını kaynağında azaltmak (nedene müdahale)', 'Kaçınılmaz iklim etkilerinin zararlarını azaltmak (sonuca hazırlık)'],
                  ['Örnekler', 'Güneş/rüzgâr enerjisi, elektrikli ulaşım, enerji verimliliği, ağaçlandırma', 'Kuraklığa dayanıklı tohum, sünger şehir, erken uyarı, yağmur suyu hasadı']
                ]
              }
            },
            {
              heading: '2. Uluslararası İklim Anlaşmaları ve İklim Adaleti (s. 193–196)',
              bullets: [
                '<strong>BMİDÇS (1992) & Kyoto Protokolü (1997):</strong> İlk küresel çerçeve ve bağlayıcı hedefler.',
                '<strong>Paris İklim Anlaşması (2015):</strong> Küresel sıcaklık artışını 2°C’nin oldukça altında, mümkünse 1,5°C ile sınırlamak. Türkiye 2021’de onayladı ve <strong>2053 Net Sıfır Emisyon</strong> hedefini açıkladı.',
                '<strong>AB Yeşil Mutabakatı & Sınırda Karbon Düzenlemesi:</strong> Karbon yoğun ihracata mali yükümlülük getirerek yeşil dönüşümü hızlandırır.',
                '<strong>İklim Adaleti Tartışması:</strong> Tarihsel emisyon sorumluluğu ile gelişmekte olan ülkelerin kalkınma ihtiyacı arasındaki dengesizlik.'
              ]
            }
          ],
          examTip: 'Azaltım = Sera gazını düşürmek; Uyum = Kuraklık, sel ve sıcağa hazırlanmak. Bu ayrım yazılılarda kesinlikle çıkar!',
          turkeyExample: 'Akdeniz Havzası iklim sıcak noktalarındandır; Türkiye 2053 Net Sıfır ve İklim Kanunu çalışmalarını yürütmektedir.',
          worldExample: 'Kopenhag’ın Sünger Şehir parkları uyuma, elektrikli ulaşımın yaygınlaştırılması azaltıma örnektir.'
        },
        {
          id: 'u6-t3',
          code: 'COĞ.11.6.3',
          title: 'Türkiye’de Suyun Sürdürülebilir Kullanımı ve Su Ayak İzi',
          in2Hour: false,
          pages: 's. 197–215',
          outcome: 'Türkiye’de bulunan su kaynaklarının sürdürülebilir kullanımını sorgulayabilme.',
          processSteps: [
            'Su ayak izi, Falkenmark su stresi indeksi ve TÜİK 2024 su çekimi verilerini analiz eder.',
            'Duvar gazetesi ve grup çalışmasıyla ailevi/ulusal su verimliliği eylem planı geliştirir.'
          ],
          homeworkTask: 'Bu uygulamadaki Canlı Su Ayak İzi Hesaplayıcısı ile kendi günlük sonucunuzu ölçünüz; 3 tasarruf adımı sonrası yeni tahmini değerinizi ve tasarruf yüzdesini hesaplayıp getiriniz.',
          sections: [
            {
              heading: '1. Falkenmark Su Stresi İndeksi (s. 197–202)',
              paragraphs: [
                'Türkiye yıllık 112 milyar m³ tüketilebilir su potansiyeli ve kişi başı ~1.300 m³ kullanılabilir su ile su zengini değil, <strong>"Su Stresi Yaşayan Ülke"</strong> sınıfındadır.'
              ],
              table: {
                headers: ['Falkenmark Sınıfı', 'Kişi Başı Yıllık Su (m³)', 'Örnek Ülkeler'],
                rows: [
                  ['Su Zengini', '> 1.700 m³', 'Kanada, Brezilya, Rusya (Dünya ort. ~5.500 m³)'],
                  ['Su Stresi', '1.000 – 1.700 m³', 'TÜRKİYE (~1.300 m³), Polonya, Güney Afrika'],
                  ['Su Kıtlığı', '500 – 1.000 m³', 'Ürdün, Tunus, Cezayir'],
                  ['Mutlak Su Kıtlığı', '< 500 m³', 'Kuveyt, Katar, Suudi Arabistan, Libya']
                ]
              }
            },
            {
              heading: '2. TÜİK 2024 Su Çekimi Göstergeleri ve Su Ayak İzi (s. 203–215)',
              paragraphs: [
                'TÜİK’in 2024 su istatistikleri bülteninde Türkiye’de tarımsal sulama, belediye şebekeleri, sanayi ve termik santrallerin toplam su çekimi eğilimleri incelenir. Tüketilen tatlı suyun yaklaşık <strong>%77’si tarımda</strong>, <strong>%13’ü evsel içme-kullanmada</strong>, <strong>%10’u sanayide</strong> kullanılmaktadır (sanayi ve termik santral soğutma suları ayrıca deniz suyu çekimini de kapsar).'
              ],
              table: {
                headers: ['Su Çekimi / Ayak İzi Alanı', 'Yaklaşık Pay / Tanım', 'Sürdürülebilirlik Önceliği'],
                rows: [
                  ['Tarımsal Sulama (Tüketim)', '~%77 (en büyük tüketici)', 'Salma sulamadan damla/yağmurlama sisteme geçiş ve uygun ürün deseni'],
                  ['Belediyeler / İçme-Kullanma', '~%13 tüketim (yüksek kayıp-kaçak riski)', 'Şebeke kayıp-kaçaklarının %25 altına çekilmesi, yağmur suyu hasadı'],
                  ['Sanayi ve Enerji (İmalat/Termik)', '~%10 tatlı su tüketimi (+ soğutma suları)', 'Kapalı devre soğutma, arıtılmış gri su geri dönüşümü'],
                  ['Mavi / Yeşil / Gri Su Ayak İzi', 'Mavi: yüzey/yer altı · Yeşil: yağmur · Gri: kirlilik seyreltme', 'Sanal su tüketimini azaltma, gıda israfını önleme ve arıtma']
                ]
              }
            }
          ],
          examTip: 'Türkiye’de tatlı su tüketiminin %77’si tarımdadır; bu nedenle en büyük tasarruf damla sulama ve iklime uygun ürün deseniyle sağlanır. Gri su ayak izi ise kirleticileri seyreltmek için gereken temiz sudur.',
          turkeyExample: 'Konya Kapalı Havzası’nda aşırı yer altı suyu çekimi obruk oluşumunu hızlandırmış; Su Verimliliği Seferberliği kapsamında binalarda yağmur suyu hasadı yaygınlaştırılmaktadır.',
          worldExample: 'Orta Asya’daki Aral Gölü’nün salma sulama yüzünden %90 oranında kuruması sürdürülemez su kullanımının en çarpıcı küresel dersidir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 6.1 — Gezegen Sınırı, İklim ve Su Kavramları Eşleştirme',
        matchingDesc: 'Kavramı doğru tanımı veya örneğiyle eşleştirin.',
        matching: [
          { left: 'Kişi başı yıllık suyun 1.000–1.700 m³ arası olması (Türkiye)', right: 'Su Stresi' },
          { left: 'Kişi başı yıllık suyun 500 m³’ün altına düşmesi', right: 'Mutlak Su Kıtlığı' },
          { left: 'Kirleticileri seyreltmek için gereken temiz su miktarı', right: 'Gri Su Ayak İzi' },
          { left: 'Fosil yakıttan güneş ve rüzgâr enerjisine geçiş', right: 'İklim Değişikliği Azaltım Stratejisi' },
          { left: 'Kuraklığa dayanıklı tohum ve sünger şehir tasarımı', right: 'İklim Değişikliğine Uyum Stratejisi' },
          { left: 'Montreal Protokolü ile güvenli alana dönen gezegen sınırı', right: 'Stratosferik Ozon Tabakası' }
        ],
        tfTitle: 'Etkinlik 6.2 — Afetler ve Sürdürülebilir Çevre Doğru / Yanlış',
        trueFalse: [
          { statement: 'Türkiye kişi başına düşen yıllık tatlı su miktarına göre "su zengini" ülkeler arasındadır.', answer: false, explanation: 'Yanlış. Türkiye ~1.300 m³/kişi ile "su stresi" yaşayan ülkeler grubundadır.' },
          { statement: 'Türkiye’de tüketilen tatlı suyun en büyük oranı (~%77) tarımsal sulamada kullanılır.', answer: true, explanation: 'Doğru. Tarımda damla sulama en büyük tasarrufu sağlar.' },
          { statement: 'Türkiye Paris İklim Anlaşması kapsamında 2053 Net Sıfır Emisyon hedefini açıklamıştır.', answer: true, explanation: 'Doğru. 2053 Net Sıfır hedefi yeşil kalkınma yol haritasının temelidir.' },
          { statement: 'Yeşil su ayak izi yalnızca sanayide kullanılan yer altı sularını ifade eder.', answer: false, explanation: 'Yanlış. Yeşil su ayak izi tarım ve bitkilerin doğrudan kullandığı yağmur suyudur.' },
          { statement: 'Aşılmış gezegen sınırlarına önlem alınmazsa çevre sorunları büyük ölçekli afetlere dönüşür.', answer: true, explanation: 'Doğru. Aşırı sıcaklık, kuraklık ve sel bu sürecin sonucudur.' }
        ],
        structuredGrid: {
          title: 'Yapılandırılmış Grid — Gezegen Sınırları, İklim ve Su (s. 185–187)',
          description: 'Aşağıdaki 9 kutucuğa bakarak sorulan ifadeye uyan tüm kutucuk numaralarını seçiniz ve "Kontrol Et" düğmesine tıklayınız.',
          cells: [
            { num: 1, label: 'Stratosferik Ozon Tabakası' },
            { num: 2, label: 'Biyosfer Bütünlüğü (Biyoçeşitlilik)' },
            { num: 3, label: 'Güneş ve Rüzgâr Enerjisi' },
            { num: 4, label: 'Sünger Şehir Tasarımı' },
            { num: 5, label: 'Gri Su Ayak İzi' },
            { num: 6, label: 'Marmara Müsilaj Olayı' },
            { num: 7, label: 'Damla Sulama Dönüşümü' },
            { num: 8, label: 'Kuraklığa Dayanıklı Tohum' },
            { num: 9, label: 'İklim Değişikliği (CO₂ > 420 ppm)' }
          ],
          questions: [
            { prompt: 'A) Hangi kutucuklar iklim değişikliğine UYUM (adaptation) stratejilerine örnektir?', answers: [4, 8], explanation: 'Sünger şehir (4) ve kuraklığa dayanıklı tohum (8) iklim etkilerine hazırlanmayı sağlayan uyum stratejileridir; güneş/rüzgâr (3) azaltımdır.' },
            { prompt: 'B) Hangi kutucuklar günümüzde AŞILMIŞ olan gezegen sınırlarını veya yerel aşım sonucunu gösterir?', answers: [2, 6, 9], explanation: 'Biyoçeşitlilik (2) ve iklim değişikliği (9) aşılan sınırlar; Marmara müsilajı (6) azot-fosfor aşımının yerel sonucudur. Ozon (1) iyileşmektedir.' },
            { prompt: 'C) Hangi kutucuklar doğrudan SU SÜRDÜRÜLEBİLİRLİĞİ ve tasarruf/kirlilik ölçümüyle ilgilidir?', answers: [5, 7], explanation: 'Gri su ayak izi (5) kirlilik seyreltme ölçütü, damla sulama (7) Türkiye’de en etkili su tasarruf yöntemidir.' }
          ]
        },
        openQuestions: [
          {
            question: 'İklim değişikliğine karşı "azaltım" ve "uyum" stratejileri arasındaki farkı ikişer örnekle açıklayınız.',
            modelAnswer: 'Azaltım sera gazı salımını kaynağında düşürür (güneş/rüzgâr, elektrikli ulaşım). Uyum ise mevcut ve kaçınılmaz sonuçlara karşı dirençlilik oluşturur (sünger şehir parkları, kuraklığa dayanıklı tohum).'
          },
          {
            question: 'Türkiye’nin Falkenmark İndeksi’ne göre su durumunu belirtip en etkili 3 tasarruf önlemini yazınız.',
            modelAnswer: 'Türkiye kişi başı ~1.300 m³ su ile "su stresi" sınıfındadır. Önlemler: 1) Tarımda (%77 pay) damla sulama, 2) İklime uygun ürün deseni, 3) Şebeke kayıp-kaçaklarının önlenmesi ve yağmur suyu hasadı.'
          },
          {
            question: 'Marmara Denizi müsilaj olayı hangi gezegen sınırı bileşeninin yerel aşımına örnektir?',
            modelAnswer: 'Biyojeokimyasal akışlar (aşırı azot-fosfor yükü) ile iklim değişikliğine bağlı deniz suyu sıcaklık artışının ortak sonucudur.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 6.1 — Duvar Gazetesi ve Su Eylem Planı (s. 210–215)',
          description: 'Grup duvar gazetesi çalışmanızın başlık ve içerik özetini kaydediniz.',
          fields: [
            { id: 'u6-ws-baslik', label: '1. Duvar Gazetesi Başlığı ve Ana Slogan', placeholder: 'Örn. Her Damla Gelecektir: Su Stresinden Su Bilincine' },
            { id: 'u6-ws-veri', label: '2. Kullanacağımız TÜİK / Falkenmark Verisi', placeholder: 'Kişi başı ~1.300 m³, %77 tarımsal sulama...' },
            { id: 'u6-ws-eylem', label: '3. Ev ve Okul İçin 3 Somut Tasarruf Adımı', placeholder: 'Perlatör musluk, yağmur suyu depolama, et/gıda israfını azaltma...' }
          ]
        },
        performanceTask: {
          title: '6. Ünite Performans Görevi — İklim Uyum Duvar Gazetesi & Aile Su Tasarrufu Planı (s. 212–215)',
          description: 'Gruplar hâlinde iklim uyum stratejileri ve Türkiye’nin su geleceğini ele alan bir duvar gazetesi hazırlayınız; bireysel olarak aile su ayak izinizi karşılaştıran eylem planı sununuz.',
          rubric: [
            { criterion: 'Gezegen Sınırı & İklim Analizi', excellent: 'Azaltım-uyum ayrımı ve uluslararası anlaşmalar kanıtlarla tartışılmış.', good: 'Temel kavramlar doğru açıklanmış.', needsWork: 'Kavram karmaşası var.' },
            { criterion: 'Su Ayak İzi Ölçümü', excellent: 'Önce–sonra gerçekçi sayısal karşılaştırma ve tasarruf yüzdesi hesaplanmış.', good: 'Tek seferlik ölçüm yapılmış.', needsWork: 'Sayısal veri yok.' },
            { criterion: 'Uygulanabilir Eylem Planı', excellent: 'Ev, okul ve ilçe düzeyinde somut adımlar belirlenmiş.', good: 'Genel tasarruf maddeleri yazılmış.', needsWork: 'Öneriler eksik.' },
            { criterion: 'İş Birliği ve Raporlama', excellent: 'Grup içi görev dağılımı dengeli, duvar gazetesi görsellerle zenginleştirilmiş.', good: 'Düzenli rapor hazırlanmış.', needsWork: 'Eksik teslim.' }
          ]
        },
        selfEval: {
          title: 'Grup Değerlendirme Formu — Duvar Gazetesi (s. 215)',
          items: [
            'Gruptaki herkes araştırma, görsel tasarım veya sunum görevini zamanında tamamladı.',
            'Duvar gazetemde en az bir güvenilir istatistik (TÜİK, Falkenmark vb.) kullandık.',
            'Azaltım ve uyum stratejilerini doğru örneklerle birbirinden ayırdık.',
            'Somut ve ölçülebilir su tasarrufu önerileri ürettik.'
          ]
        }
      },
      glossary: [
        { term: 'Gezegen Sınırı', def: 'İnsanlığın Dünya’da güvenle yaşayabilmesi için aşılmaması gereken 9 temel ekolojik sistem eşiği.' },
        { term: 'Su Stresi / Su Kıtlığı', def: 'Falkenmark indeksinde 1.000–1.700 m³ su stresi, 500–1.000 m³ su kıtlığı, <500 m³ mutlak su kıtlığıdır.' },
        { term: 'Su Ayak İzi', def: 'Bir bireyin veya ürünün doğrudan ve dolaylı tükettiği toplam tatlı su hacmi (Mavi, Yeşil, Gri).' },
        { term: 'Azaltım / Uyum', def: 'Azaltım sera gazı salımını düşürmeyi, uyum ise iklim etkilerinin zararlarına hazırlanmayı ifade eder.' },
        { term: 'Yeşil Beceriler', def: 'Sürdürülebilir ve düşük karbonlu bir ekonomi için gereken bilgi, tutum ve teknik yeterlilikler.' }
      ]
    },

    {
      id: 'unite-7',
      number: 7,
      title: 'Bölgeler, Ülkeler ve Küresel Bağlantılar',
      shortTitle: 'Bölgeler, Ülkeler ve Küresel Bağlantılar',
      color: '#6e4786',
      image: './images/unit7.jpg',
      pages: 'Sayfa 226–265',
      hours4: 36,
      hours2: 12,
      labId: 'lab-7',
      labTitle: 'Türkiye’nin Kültürel Hinterlandı & Örnek Ülkeler Karşılaştırma Atlası',
      summary:
        'Türkiye’nin köklü kültürel hinterlandını (TİKA, Yunus Emre Enstitüsü, TÜRKSOY, YTB) ve örnek ülke analizlerini — Hollanda tarımı, Almanya ve Mısır sanayileşmesi, Avustralya madenciliği, Rusya ve Suudi Arabistan enerji kaynakları — karşılaştırır.',
      keywords: ['Kültürel hinterland', 'TİKA', 'TÜRKSOY', 'Yunus Emre Enstitüsü', 'YTB', 'Hollanda tarımı', 'Almanya', 'Mısır', 'Avustralya', 'Rusya', 'Suudi Arabistan'],
      values: ['D19. Vatanseverlik', 'D14. Saygı', 'OB5 Kültür Okuryazarlığı'],
      skills: ['SBAB7.4 Mekânları Karşılaştırma', 'KB2.3 Özetleme', 'SBAB11 Tablo-Grafik Hazırlama'],
      topics: [
        {
          id: 'u7-t1',
          code: 'COĞ.11.7.1',
          title: 'Türkiye’nin Kültürel Hinterlandı',
          in2Hour: true,
          pages: 's. 230–232',
          outcome: 'Türkiye ile Türkiye’nin kültürel açıdan güçlü ve köklü bağlara sahip olduğu yerler arasındaki etkileşimi sorgulayabilme.',
          processSteps: [
            'Balkanlar, Kafkaslar, Türkistan, KKTC, Orta Doğu ve Afrika ile kurulan tarihî ve kültürel bağları araştırır.',
            'TİKA, TÜRKSOY, Yunus Emre Enstitüsü ve YTB’nin kültürel etkileşimdeki rolünü çözümler.'
          ],
          homeworkTask: 'TİKA, Yunus Emre Enstitüsü, TÜRKSOY veya YTB kurumlarından birinin son yıllarda yürüttüğü gerçek bir projeyi araştırıp 5N1K kurallarıyla özetleyiniz.',
          sections: [
            {
              heading: '1. Kültürel Hinterland ve Coğrafi Etkileşim Sahaları (s. 230–231)',
              paragraphs: [
                'Bir ülkenin siyasi sınırlarının ötesinde tarih, dil, inanç, mimari, edebiyat ve gönül bağlarıyla karşılıklı etkileşim içinde olduğu coğrafi alana <strong>kültürel hinterland (gönül coğrafyası)</strong> denir.'
              ],
              bullets: [
                '<strong>Balkanlar:</strong> Bosna-Hersek (Mostar Köprüsü), Kuzey Makedonya (Üsküp Taşköprü), Kosova (Prizren), Arnavutluk, Bulgaristan.',
                '<strong>Kafkaslar:</strong> Azerbaycan (Şuşa/Bakü), Gürcistan (Ahıska/Batum) — ortak dil ve enerji/ulaşım köprüsü.',
                '<strong>Türkistan (Orta Asya):</strong> Kazakistan (Hoca Ahmet Yesevi Türbesi), Özbekistan (Semerkant, Buhara), Kırgızistan, Türkmenistan.',
                '<strong>KKTC:</strong> Doğu Akdeniz’de tarihî, kültürel ve stratejik kardeş coğrafya.',
                '<strong>Orta Doğu ve Afrika:</strong> Kudüs, Şam, Bağdat, Kahire’den Kuzey ve Doğu Afrika’ya (Libya, Somali, Sudan, Tunus) uzanan ortak miras.'
              ]
            },
            {
              heading: '2. Kültürel Bağları Güçlendiren Kurumlar (s. 231–232)',
              table: {
                headers: ['Kurum', 'Temel Görev ve Faaliyet Alanı'],
                rows: [
                  ['TİKA', 'Tarihî eser restorasyonu, eğitim, sağlık, tarım ve kalkınma projeleri.'],
                  ['TÜRKSOY', 'Türk Dünyası Kültür Başkenti seçimi, ortak sanat, dil ve kültürel miras.'],
                  ['Yunus Emre Enstitüsü (YEE)', 'Yurt dışında kültür merkezleriyle Türkçe öğretimi ve kültür diplomasisi.'],
                  ['YTB', 'Soydaş/akraba topluluklar, yurt dışındaki vatandaşlar ve Türkiye Bursları.']
                ]
              }
            }
          ],
          examTip: 'Restorasyon/kalkınma → TİKA; Türk dünyası sanat/kültür → TÜRKSOY; Türkçe öğretimi → Yunus Emre Enstitüsü; Türkiye Bursları → YTB!',
          turkeyExample: 'TİKA’nın Kazakistan, Bosna-Hersek ve Sudan Sevakin Adası’ndaki restorasyonları somut kültürel miras iş birliğidir.',
          worldExample: 'Türk Devletleri Teşkilatı (TDT) bünyesinde ortak kültür, eğitim ve Orta Koridor ticareti güçlenmektedir.'
        },
        {
          id: 'u7-t2',
          code: 'COĞ.11.7.2',
          title: 'Hollanda Tarımı ve Entansif Üretim Modeli',
          in2Hour: false,
          pages: 's. 233–237',
          outcome: 'Örnek bir ülkenin tarımsal üretim özelliklerini coğrafi açıdan özetleyebilme.',
          processSteps: [
            'Hollanda’nın iklim, toprak, polder ve teknolojik koşulları ile tarım üretimi ilişkisini çözümler.',
            'Tarımsal yeterlilik, kooperatifçilik ve ekonomiye katkıyı yorumlar.'
          ],
          homeworkTask: 'Hollanda’nın entansif akıllı seracılık modelinden Türkiye’deki hangi bölgenin (ör. Antalya, Ege, Şanlıurfa) hangi yönlerde yararlanabileceğini maddeler hâlinde yazınız.',
          sections: [
            {
              heading: '1. Küçük Alanda Küresel Tarım Devi: Hollanda (s. 233–237)',
              paragraphs: [
                'Yüz ölçümü yaklaşık Konya ili kadar (~41.500 km²) olan <strong>Hollanda</strong>, ABD’nin ardından <strong>dünyanın en büyük 2. tarım ürünleri ihracatçısıdır</strong> (~120+ milyar dolar). Başarısı tamamen entansif (yoğun/modern) tarım, bilim ve örgütlenmeye dayanır.'
              ],
              bullets: [
                '<strong>Doğal Koşullar:</strong> Ren–Maas–Scheldt deltalarının verimli toprakları, ılıman okyanusal iklim ve denizden kazanılan düz polder arazileri.',
                '<strong>Teknoloji ve Ar-Ge:</strong> Wageningen Üniversitesi öncülüğünde kapalı devre cam seralar (daha az suyla 5–10 kat fazla verim), topraksız tarım ve yapay zekâ iklimlendirme.',
                '<strong>Kooperatifçilik ve Lojistik:</strong> Güçlü üretici kooperatifleri, lale/tohum/süt ürünlerinde markalaşma ve Rotterdam Limanı üzerinden hızlı soğuk zincir ihracatı.'
              ]
            }
          ],
          examTip: 'Hollanda örneği tarımda yüksek gelir için geniş araziden çok bilim, teknoloji, kooperatifçilik ve lojistiğin belirleyici olduğunu kanıtlar!',
          turkeyExample: 'Türkiye 19 kat büyük yüz ölçümü ve güneşlenme avantajıyla jeotermal akıllı seracılıkta Avrupa’nın en güçlü üretim üssü olabilir.',
          worldExample: 'Hollanda dünya süs bitkileri ve kesme çiçek ihracatının %40’ından fazlasını yönetmektedir.'
        },
        {
          id: 'u7-t3',
          code: 'COĞ.11.7.3',
          title: 'Almanya ve Mısır Sanayileşme Karşılaştırması',
          in2Hour: false,
          pages: 's. 238–245',
          outcome: 'Örnek ülkelerin sanayileşme süreçlerini coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Almanya ve Mısır’ın sanayileşme süreçlerindeki doğal kaynak, konum, ulaşım ve iş gücü faktörlerini tanımlar.',
            'Benzerlik ve farklılıklarını sistematik tablo (T Diyagramı) ile karşılaştırır.'
          ],
          homeworkTask: 'Mısır’ın Süveyş Kanalı Ekonomik Bölgesi ile Almanya’nın Ruhr–Ren hattını ulaşım, ham madde ve hedef pazar açısından 5 maddede karşılaştırınız.',
          sections: [
            {
              heading: '1. Almanya vs. Mısır Sanayileşme Süreci (s. 238–245)',
              table: {
                headers: ['Karşılaştırma Ölçütü', 'Almanya (Yüksek Teknoloji / Kıta Avrupası)', 'Mısır (Gelişmekte Olan / Kuzey Afrika–Orta Doğu)'],
                rows: [
                  ['Tarihsel Başlangıç & Enerji', '19. yy ortasında Ruhr ve Saar taş kömürü yataklarıyla ağır kömür-çelik sanayisi kuruldu.', '19. yy pamuklu dokuma adımları; 20. yy ortasından itibaren Asvan Barajı enerjisi, petrol ve doğal gazla sanayileşme hızlandı.'],
                  ['Coğrafi Konum & Ulaşım', 'Avrupa’nın merkezinde; Ren–Elbe nehirleri, yoğun demir yolu/otoban ağı ve büyük AB pazarı.', 'Asya–Afrika kavşağında; Süveyş Kanalı (küresel deniz ticaretinin ~%12’si), Akdeniz/Kızıldeniz limanları ve Nil Vadisi.'],
                  ['Sanayi Dağılışı', 'Ruhr (Kuzey Ren-Vestfalya), Münih, Stuttgart, Frankfurt, Hamburg.', 'Nil Deltası, Kahire–İskenderiye kuşağı ve Süveyş Kanalı Ekonomik Bölgesi (SCZone).'],
                  ['Öne Çıkan Sektörler', 'Otomotiv, makine mühendisliği, kimya-ilaç, Endüstri 4.0, yenilenebilir enerji ekipmanları.', 'Tekstil ve hazır giyim (uzun lifli pamuk), gıda işleme, petrokimya, çimento/inşaat malzemeleri, gübre ve montaj sanayisi.'],
                  ['İş Gücü & Eğitim Yapısı', 'Yaşlanan nüfus; buna karşın ikili mesleki eğitim (Ausbildung) ve yüksek Ar-Ge yatırımıyla nitelikli mühendis kadrosu.', 'Çok genç ve hızla büyüyen nüfus; görece düşük işçilik maliyeti ile imalat sanayisinde istihdam avantajı.'],
                  ['Başlıca Zorluk / Dönüşüm', 'Enerji geçişi (Energiewende), yüksek enerji maliyetleri ve yaşlanan iş gücü.', 'Su/tarım arazisi kısıtlılığı, teknoloji/Ar-Ge açığı ve yüksek katma değerli ürüne geçiş ihtiyacı.']
                ]
              }
            },
            {
              heading: '2. Ortak Yönler ve Stratejik Çıkarımlar (s. 244–245)',
              paragraphs: [
                'İki ülke farklı gelişmişlik düzeylerinde olsalar da stratejik <strong>su ve ulaşım koridorları</strong> (Ren Nehri / Süveyş Kanalı), geniş bölgesel pazarlara yakınlık (AB / Orta Doğu–Afrika) ve sanayi üretimini modernleştirme hedefleri bakımından benzerlik taşır. Almanya yüksek katma değerli teknoloji liderliğini sürdürürken Mısır, Süveyş Kanalı Ekonomik Bölgesi ve yabancı yatırımlarla tekstil-petrokimya ötesine geçmeye çalışmaktadır.'
              ]
            }
          ],
          examTip: 'Almanya = Ruhr taş kömürü, ikili mesleki eğitim, otomotiv/Endüstri 4.0. Mısır = Nil Deltası/Kahire-İskenderiye, Süveyş Kanalı Ekonomik Bölgesi, genç nüfus, pamuklu tekstil ve petrokimya!',
          turkeyExample: 'Türkiye, Avrupa sanayi tedarik zincirinde Almanya’nın güçlü ticaret ortağıdır; aynı zamanda Mısır’daki tekstil ve organize sanayi yatırımlarıyla bölgesel üretim ağı kurmaktadır.',
          worldExample: 'Süveyş Kanalı’nın 2021’de bir konteyner gemisiyle geçici tıkanması, Mısır’ın küresel lojistik ve sanayi tedarik zincirindeki kritik konumunu tüm dünyaya göstermiştir.'
        },
        {
          id: 'u7-t4',
          code: 'COĞ.11.7.4',
          title: 'Avustralya Madenciliği',
          in2Hour: false,
          pages: 's. 246–249',
          outcome: 'Örnek bir ülkede yürütülen madencilik faaliyetleriyle ilgili tablo, grafik, şekil ve/veya diyagram hazırlayabilme.',
          processSteps: [
            'Avustralya madencilik verilerini toplar, tasnif eder ve tablo/grafikle görselleştirir.',
            'Madenciliğin ülke ekonomisi ve küresel tedarik zincirindeki yerini yorumlar.'
          ],
          homeworkTask: 'Aşağıdaki Avustralya maden tablosundaki 4 madeni kullanarak defterinize basit bir sütun grafiği çiziniz ve en büyük ihracat ortaklarını yazınız.',
          sections: [
            {
              heading: '1. Örnek Ülke: Avustralya — Küresel Madencilik Süper Gücü (s. 246–249)',
              paragraphs: [
                'Çok yaşlı bir kıta çekirdeğine (Prekambriyen kalkanı) sahip <strong>Avustralya</strong>; demir cevheri, lityum, boksit, altın, kömür ve uranyumda dünyanın önde gelen üreticisi ve ihracatçısıdır. Pilbara (Batı Avustralya) bölgesinde sürücüsüz kamyonlarla otonom açık ocak madenciliği yürütülür.'
              ],
              table: {
                headers: ['Maden', 'Dünya Sıralaması (Yaklaşık)', 'Ekonomik ve Stratejik Rol'],
                rows: [
                  ['Demir Cevheri', '1. Sıra (~%37 küresel pay)', 'Asya-Pasifik çelik sanayisinin ana ham maddesi'],
                  ['Lityum', '1. Sıra (~%45+ küresel pay)', 'Elektrikli araç batarya zincirinin lider kaynağı'],
                  ['Boksit (Alüminyum)', '1. Sıra', 'Havacılık ve hafif metal endüstrisi'],
                  ['Altın, Uranyum & Kömür', 'İlk 3 içinde', 'Finansal rezerv, nükleer yakıt ve enerji ihracatı']
                ]
              }
            }
          ],
          examTip: 'Yaşlı jeolojik kalkan arazileri (Avustralya, Güney Afrika, Kanada) metalik madenler (demir, altın, uranyum, lityum) açısından son derece zengindir.',
          turkeyExample: 'Modern madencilikte iş güvenliği, otonom teknolojiler ve maden sonrası doğa rehabilitasyonu Türkiye için de önceliklidir.',
          worldExample: 'Şili dünya bakır üretiminin ~%24’ü ve lityum rezervleriyle Güney Amerika’da öne çıkar.'
        },
        {
          id: 'u7-t5',
          code: 'COĞ.11.7.5',
          title: 'Rusya ve Suudi Arabistan Enerji Kaynakları',
          in2Hour: false,
          pages: 's. 250–256',
          outcome: 'Örnek ülkelerin enerji kaynaklarını coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Rusya ve Suudi Arabistan’ın coğrafi özelliklerini ve enerji kaynaklarını tanımlar.',
            'Benzerlik ve farklılıklarını karşılaştırıp küresel enerji arz güvenliğine etkileri hakkında çıkarım yapar.'
          ],
          homeworkTask: 'Rusya ve Suudi Arabistan’ın enerji kaynaklarını fosil-yenilenebilir çeşitliliği ve ulaşım hatları açısından 2 benzerlik, 2 farklılık şeklinde özetleyiniz.',
          sections: [
            {
              heading: '1. Rusya vs. Suudi Arabistan Enerji Karşılaştırması (s. 250–256)',
              table: {
                headers: ['Karşılaştırma Ölçütü', 'Rusya (Çeşitlendirilmiş Avrasya Enerji Gücü)', 'Suudi Arabistan (Petrol Devi + Güneş Dönüşümü)'],
                rows: [
                  ['Coğrafi Özellikler', 'Dünyanın en geniş yüz ölçümü; Sibirya ve Yamal tortul havzaları, geniş kara/orman/nehir sistemi ve soğuk iklim.', 'Geniş kurak çöl platoları, çok yüksek güneşlenme süresi, Basra Körfezi ve Kızıldeniz kıyıları.'],
                  ['Ana Enerji Kaynakları', 'Doğal gaz (dünya rezerv lideri), ham petrol, taş kömürü/linyit, nükleer enerji ve büyük Sibirya hidroelektrik santralleri.', 'Ham petrol (dünyanın en büyüklerinden, Gavar sahası), doğal gaz ve hızla büyüyen güneş/yenilenebilir projeleri.'],
                  ['Ulaşım & İhracat Yolları', 'Kıta içi dev boru hatları (TürkAkım, Sibirya’nın Gücü vb.), Kuzey Buz Denizi LNG terminalleri ve demir yolu.', 'Tanker deniz taşımacılığı (Hürmüz Boğazı, Babülmendep, Kızıldeniz/Süveyş) ve kıyı boru hatları (Petroline).'],
                  ['Ekonomik Rol & Strateji', 'Avrasya ve küresel doğal gaz/petrol piyasasının ana aktörlerinden; nükleer teknoloji ihracatçısı.', 'OPEC’in lider ülkesi; ekonomiyi petrolden çeşitlendirmek için Vizyon 2030 ile güneş ve turizme yatırım.'],
                  ['Ortak Özellik', 'Her iki ülke de dev hidrokarbon rezervleri ve ihracat güçleriyle küresel enerji fiyatlarını ve arz güvenliğini belirler.', 'Her iki ülke de dev hidrokarbon rezervleri ve ihracat güçleriyle küresel enerji fiyatlarını ve arz güvenliğini belirler.']
                ]
              }
            }
          ],
          examTip: 'Rusya = Sibirya/Yamal doğal gazı + boru hatları + nükleer/HES çeşitliliği. Suudi Arabistan = Gavar petrol sahası + OPEC liderliği + Hürmüz Boğazı tanker taşımacılığı + Vizyon 2030 güneş dönüşümü!',
          turkeyExample: 'Türkiye, Rusya’dan boru hatlarıyla (TürkAkım/Mavi Akım) doğal gaz temin ederken enerji bağımsızlığını artırmak için Sakarya gazı, Akkuyu NGS ve yenilenebilir kaynaklarını geliştirmektedir.',
          worldExample: 'Hürmüz Boğazı’ndan küresel deniz yolu petrol ticaretinin yaklaşık beşte biri geçer; bu da Suudi Arabistan ve Körfez ülkelerinin küresel önemini artırır.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 7.1 — Kurumlar ve Örnek Ülkeler Eşleştirme',
        matchingDesc: 'Sol sütundaki kurum veya ülkeyi öne çıkan coğrafi özelliğiyle eşleştirin.',
        matching: [
          { left: 'TİKA', right: 'Kültürel hinterlandda tarihî eser restorasyonu ve kalkınma projeleri' },
          { left: 'TÜRKSOY', right: 'Türk dünyası ortak kültür, sanat ve kültür başkentleri teşkilatı' },
          { left: 'Hollanda', right: 'Küçük yüz ölçümüne rağmen akıllı seracılıkla dünyanın 2. tarım ihracatçısı' },
          { left: 'Mısır', right: 'Süveyş Kanalı Ekonomik Bölgesi, genç iş gücü, tekstil ve petrokimya sanayisi' },
          { left: 'Avustralya', right: 'Demir cevheri, lityum ve boksitte dünya lideri madencilik ülkesi' },
          { left: 'Rusya', right: 'Sibirya/Yamal doğal gazı, boru hatları ve nükleer/HES enerji çeşitliliği' }
        ],
        tfTitle: 'Etkinlik 7.2 — Bölgeler, Ülkeler ve Küresel Bağlantılar Doğru / Yanlış',
        trueFalse: [
          { statement: 'Yunus Emre Enstitüsü yurt dışında Türkçe öğretimi ve Türk kültürünün tanıtımı amacıyla faaliyet gösterir.', answer: true, explanation: 'Doğru. Kültür merkezleriyle Türkçe ve kültür diplomasisi yürütür.' },
          { statement: 'Hollanda’nın tarım ihracatında dünya 2.’si olmasının temel sebebi çok geniş yüz ölçümüne sahip olmasıdır.', answer: false, explanation: 'Yanlış. Küçük yüz ölçümüne rağmen entansif seracılık, Ar-Ge ve kooperatifçilik sayesinde liderdir.' },
          { statement: 'Almanya’nın sanayileşmesinde Ruhr Havzası’ndaki taş kömürü yatakları ve mesleki eğitim önemli rol oynamıştır.', answer: true, explanation: 'Doğru. Ruhr taş kömürü ağır sanayinin temelini atmıştır.' },
          { statement: 'Mısır’da sanayileşme yalnızca çöl içlerindeki yüksek dağ kuşaklarında yoğunlaşmıştır.', answer: false, explanation: 'Yanlış. Sanayi Nil Deltası, Kahire–İskenderiye hattı ve Süveyş Kanalı çevresinde toplanmıştır.' },
          { statement: 'Rusya ve Suudi Arabistan’ın ikisi de küresel hidrokarbon ihracatı ve enerji arz güvenliğinde belirleyici ülkelerdir.', answer: true, explanation: 'Doğru. İkisi de dünyanın en büyük petrol/gaz aktörlerindendir.' }
        ],
        openQuestions: [
          {
            question: 'Almanya ve Mısır’ın sanayileşme süreçlerini doğal kaynak, konum, iş gücü ve sektörler açısından karşılaştırınız.',
            modelAnswer: 'Almanya Ruhr taş kömürü, Ren–Elbe nehir/demir yolu ağı ve ikili mesleki eğitimle otomotiv, makine ve Endüstri 4.0’da öne çıkar. Mısır ise Süveyş Kanalı lojistik konumu, Nil Deltası pazarı ve genç iş gücüyle tekstil, gıda ve petrokimyada büyümektedir.'
          },
          {
            question: 'Rusya ve Suudi Arabistan’ın enerji kaynaklarını ihraç etme biçimleri ve çeşitlilikleri arasındaki temel farkları yazınız.',
            modelAnswer: 'Rusya doğal gaz, petrol, kömür, nükleer ve HES açısından çeşitlenmiş bir yapıya sahip olup ihracatta kıta içi uzun boru hatlarına dayanır. Suudi Arabistan ise ağırlıkla ham petrole odaklanır, tankerlerle Hürmüz Boğazı/Kızıldeniz üzerinden ihracat yapar ve Vizyon 2030 ile güneş enerjisine yönelmektedir.'
          },
          {
            question: 'Türkiye’nin kültürel hinterlandı hangi bölgeleri kapsar ve hangi resmî kurumlar bu bağları canlı tutar?',
            modelAnswer: 'Balkanlar, Kafkaslar, Türkistan, KKTC, Orta Doğu ve Afrika. Kurumlar: TİKA (restorasyon/kalkınma), TÜRKSOY (Türk dünyası kültür), Yunus Emre Enstitüsü (Türkçe öğretimi) ve YTB (Türkiye Bursları/soydaşlar).'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 7.1 — Rusya ve Suudi Arabistan Enerji Tablosu (s. 255–256)',
          description: 'İki ülkenin enerji profilini karşılaştırıp Türkiye için çıkardığınız dersi yazınız.',
          fields: [
            { id: 'u7-ws-rusya', label: '1. Rusya’nın Öne Çıkan Enerji Gücü ve Ulaşım Hatları', placeholder: 'Sibirya/Yamal gazı, TürkAkım, nükleer/HES...' },
            { id: 'u7-ws-suudi', label: '2. Suudi Arabistan’ın Petrol Konumu ve Dönüşüm Hedefi', placeholder: 'Gavar sahası, OPEC, Hürmüz Boğazı, Vizyon 2030 güneş...' },
            { id: 'u7-ws-ders', label: '3. Türkiye İçin Enerji Çeşitlendirmesi Çıkarımım', placeholder: 'Kaynak çeşitliliği, yenilenebilir payını artırma, enerji merkezi olma...' }
          ]
        },
        performanceTask: {
          title: '7. Ünite Performans Görevi — TİKA Kültürel Hinterland Haber Metni (s. 257–259)',
          description: 'TİKA’nın Balkanlar, Türkistan, Kafkaslar veya Afrika’da yürüttüğü bir tarihî eser restorasyonu veya kalkınma projesini araştırarak 5N1K kurallarına uygun bir haber metni/basın bülteni hazırlayınız.',
          rubric: [
            { criterion: 'Proje ve Bölge Araştırması', excellent: 'Gerçek TİKA projesi tarihî-coğrafi bağlamıyla eksiksiz araştırılmış.', good: 'Temel proje bilgileri doğru.', needsWork: 'Bilgiler yüzeysel veya belirsiz.' },
            { criterion: 'Kültürel Etkileşim Çözümlemesi', excellent: 'Projenin bölge halkı ve Türkiye ile bağlara etkisi derinlemesine analiz edilmiş.', good: 'Genel etki belirtilmiş.', needsWork: 'Analiz yapılmamış.' },
            { criterion: 'Haber Dili ve Görselleştirme', excellent: '5N1K kurallarına uygun akıcı haber dili ve konumsal harita eklenmiş.', good: 'Haber formatına uygun.', needsWork: 'Haber formatı ve harita eksik.' },
            { criterion: 'Sunum (Basın Toplantısı)', excellent: 'Etkileyici sunum ve soru-cevapta hâkimiyet.', good: 'Anlaşılır sunum.', needsWork: 'Yetersiz sunum.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme Kontrol Listesi — 7. Ünite (s. 259)',
          items: [
            'TİKA, TÜRKSOY, Yunus Emre Enstitüsü ve YTB’nin görevlerini doğru ayırt edebiliyorum.',
            'Hollanda’nın tarımsal başarısındaki teknoloji ve lojistik faktörlerini açıklayabiliyorum.',
            'Almanya ile Mısır’ın sanayileşme süreçlerini karşılaştırabiliyorum.',
            'Rusya ve Suudi Arabistan’ın enerji kaynaklarını ve Avustralya’nın madenciliğini yorumlayabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Kültürel Hinterland', def: 'Bir ülkenin siyasi sınırları ötesinde tarih, dil, inanç ve kültür bağlarıyla etkileşim hâlinde bulunduğu coğrafi alan.' },
        { term: 'TİKA', def: 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı; dost ve kardeş coğrafyalarda restorasyon ve kalkınma projeleri yürütür.' },
        { term: 'TÜRKSOY', def: 'Uluslararası Türk Kültürü Teşkilatı; Türk dünyası ortak kültür ve sanat birliğini güçlendirir.' },
        { term: 'Entansif (Yoğun) Tarım', def: 'Birim alandan modern teknoloji, sulama, sera ve bilimle maksimum verim alınan tarım yöntemi (ör. Hollanda).' },
        { term: 'Süveyş Kanalı Ekonomik Bölgesi', def: 'Mısır’da küresel deniz ticareti koridoru üzerinde kurulu sanayi ve lojistik yatırım bölgesi.' },
        { term: 'Vizyon 2030', def: 'Suudi Arabistan’ın ekonomisini petrolden çeşitlendirip güneş enerjisi ve hizmet sektörlerini büyütme stratejisi.' }
      ]
    }
  );
})();
