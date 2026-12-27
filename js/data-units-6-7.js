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
      pages: 'Sayfa 176–215',
      hours4: 22,
      hours2: 8,
      labId: 'lab-6',
      labTitle: '9 Gezegen Sınırı Radar Analizi & Canlı Su Ayak İzi Hesaplayıcısı',
      summary:
        'Gezegen sınırı modelini ve aşılan çevresel eşikleri, küresel iklim değişikliğine karşı azaltım-uyum stratejileri ile uluslararası anlaşmaları ve Türkiye’de suyun sürdürülebilir kullanımını (su stresi, su ayak izi) inceler.',
      keywords: ['Gezegen sınırı', 'Biyoçeşitlilik', 'Ekosistem', 'Küresel iklim değişikliği', 'Azaltım ve uyum', 'Su stresi', 'Su kıtlığı', 'Mutlak su kıtlığı', 'Su ayak izi', 'Su dengesi', 'Yeşil beceriler'],
      values: ['D5. Duyarlılık', 'D17. Tasarruf', 'D18. Temizlik', 'D19. Vatanseverlik'],
      skills: ['KB2.20 Sentezleme', 'KB2.18 Tartışma', 'SBAB8 Coğrafi Sorgulama', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      topics: [
        {
          id: 'u6-t1',
          code: 'COĞ.11.6.1',
          title: 'Gezegen Sınırı ve Çevre Sorunları',
          in2Hour: true,
          pages: 's. 178–187',
          outcome: 'Gezegen sınırının zorlanması sonucu oluşan çevre sorunlarına yönelik içerik oluşturabilme.',
          processSteps: [
            'Gezegenin sınırını oluşturan 9 bileşeni ve bunlar üzerindeki beşerî etkileri belirler.',
            'Gezegen sınırlarının aşılmasıyla çevre sorunlarının nasıl afetlere dönüştüğünü ilişkilendirip özgün farkındalık içeriği üretir.'
          ],
          sections: [
            {
              heading: '1. Gezegen Sınırı (Planetary Boundaries) Kavramı',
              paragraphs: [
                'İnsanlığın Dünya üzerinde güvenli bir biçimde varlığını sürdürebilmesi için aşılmaması gereken ekolojik eşiklere <strong>Gezegen Sınırları</strong> denir (Stockholm Dayanıklılık Merkezi tarafından tanımlanan 9 temel süreç). Bu sınırlar aşıldığında doğanın kendi kendini yenileme dengesi bozulur ve çevre sorunları geri dönüşü zor küresel <strong>afetlere</strong> dönüşür.'
              ],
              table: {
                headers: ['Gezegen Sınırı Bileşeni', 'Güncel Durum', 'Temel Beşerî Etki'],
                rows: [
                  ['1. İklim Değişikliği', 'Aşıldı (Yüksek Risk)', 'Fosil yakıt tüketimi, atmosferdeki CO₂’nin 420 ppm’i aşması'],
                  ['2. Biyosfer Bütünlüğü (Biyoçeşitlilik)', 'Aşıldı (Kritik)', 'Habitat tahribatı, türlerin yok oluş hızının doğal oranın yüzlerce katına çıkması'],
                  ['3. Arazi Sistemi Değişimi', 'Aşıldı', 'Tropikal ormanların kesilmesi, tarım ve kentleşme baskısı'],
                  ['4. Tatlı Su Değişimi', 'Aşıldı', 'Aşırı yer altı suyu çekimi, nehir akışlarının ve toprak neminin bozulması'],
                  ['5. Biyojeokimyasal Akışlar (Azot–Fosfor)', 'Aşıldı (Kritik)', 'Aşırı kimyasal tarım gübresinin göl ve denizlerde ötrofikasyona/müsilaja yol açması'],
                  ['6. Yeni Oluşumlar (Kimyasal & Plastikler)', 'Aşıldı', 'Mikroplastikler, sentetik kimyasallar, elektronik atıklar'],
                  ['7. Okyanus Asitlenmesi', 'Sınıra Yakın / Riskli', 'Okyanusların atmosferdeki fazla CO₂’yi emerek mercan ve deniz yaşamını tehdit etmesi'],
                  ['8. Atmosferik Aerosol Yüklemesi', 'Bölgesel Risk', 'Sanayi dumanı, ince partiküller (PM2.5) ve muson dengesinin etkilenmesi'],
                  ['9. Stratosferik Ozon İncelmesi', 'Güvenli Alanda (İyileşiyor)', 'Montreal Protokolü sayesinde CFC gazlarının yasaklanmasıyla başarılı küresel toparlanma']
                ]
              }
            },
            {
              heading: '2. Yeşil Beceriler ve Önlem Kültürünün Önemi',
              paragraphs: [
                'Sürdürülebilir bir toplum oluşturmak için bireylerin sahip olması gereken bilgi, tutum ve teknik yetkinliklere <strong>yeşil beceriler</strong> denir (sıfır atık, döngüsel ekonomi, enerji/su verimliliği, karbon ayak izini azaltma, yeşil meslekler). Ozon tabakasının iyileşmesi, insanlığın küresel iş birliğiyle gezegen sınırlarına geri dönebileceğinin en somut kanıtıdır.'
              ]
            }
          ],
          examTip: '9 Gezegen Sınırından hangisi küresel iş birliği (Montreal Protokolü) sayesinde güvenli alana dönmüştür? → Stratosferik Ozon Tabakası! Günümüzde 9 sınırın 6’sı aşılmıştır.',
          turkeyExample: 'Marmara Denizi’nde 2021’de yaşanan müsilaj (deniz salyası) olayı; biyojeokimyasal akışların (azot-fosfor yükü) ve deniz suyu ısınmasının yerel bir gezegen sınırı aşımı örneğidir.',
          worldExample: 'Amazon Yağmur Ormanları’nın tarım ve madencilik nedeniyle daralması hem "Arazi Sistemi Değişimi" hem "Biyoçeşitlilik" hem de "İklim Değişikliği" sınırlarını aynı anda zorlamaktadır.'
        },
        {
          id: 'u6-t2',
          code: 'COĞ.11.6.2',
          title: 'Küresel İklim Değişikliği: Azaltım ve Uyum Stratejileri',
          in2Hour: false,
          pages: 's. 188–199',
          outcome: 'Küresel iklim değişikliğinin etkilerini azaltma ve iklim değişikliğine uyum sağlamaya yönelik stratejileri tartışabilme.',
          processSteps: [
            'Azaltım (mitigation) ve uyum (adaptation) stratejilerini mantıksal kanıtlarla temellendirir.',
            'Uluslararası iklim anlaşmalarındaki çelişkileri ve gelişmiş–gelişmekte olan ülke tutumlarını eleştirel biçimde tartışır.'
          ],
          sections: [
            {
              heading: '1. Azaltım (Mitigation) ve Uyum (Adaptation) Farkı',
              table: {
                headers: ['Boyut', 'Azaltım (Mitigation) Stratejileri', 'Uyum (Adaptation) Stratejileri'],
                rows: [
                  ['Temel Amaç', 'İklim değişikliğinin NEDENİNİ (sera gazı salımını) kaynağında azaltmak', 'Kaçınılmaz hâle gelen iklim etkilerinin ZARARLARINI en aza indirmek'],
                  ['Somut Uygulamalar', 'Fosil yakıttan yenilenebilir enerjiye geçiş, elektrikli ulaşım, enerji verimliliği, ağaçlandırma (karbon yutağı), yeşil hidrojen', 'Kuraklığa dayanıklı tohum geliştirme, sünger şehirler, erken uyarı sistemleri, kıyı taşkın bariyerleri, yağmur suyu hasadı']
                ]
              }
            },
            {
              heading: '2. Uluslararası İklim Anlaşmaları ve Politika Tutarsızlıkları',
              bullets: [
                '<strong>BMİDÇS (1992) & Kyoto Protokolü (1997):</strong> Sera gazı emisyonlarını azaltmaya yönelik ilk bağlayıcı küresel çerçeve.',
                '<strong>Paris İklim Anlaşması (2015):</strong> Küresel sıcaklık artışını sanayi öncesi döneme göre <strong>2°C’nin oldukça altında</strong>, mümkünse <strong>1,5°C</strong> ile sınırlandırmayı hedefler. Türkiye 2021’de onaylamış ve <strong>2053 Net Sıfır Emisyon</strong> hedefini ilan etmiştir.',
                '<strong>AB Yeşil Mutabakatı & Sınırda Karbon Düzenlemesi:</strong> Karbon yoğun sanayi ihracatına ek mali yükümlülük getirerek yeşil dönüşümü hızlandırmaktadır.',
                '<strong>Ülkeler Arası Tutarsızlıklar (Münazara Konusu):</strong> Tarihsel emisyonun büyük kısmından sorumlu bazı gelişmiş ülkelerin anlaşmalardan çekilmesi veya karbon yoğun üretimlerini gelişmekte olan ülkelere kaydırması "iklim adaleti" tartışmalarını doğurmaktadır.'
              ]
            }
          ],
          examTip: 'Azaltım = Sera gazını düşürmek (sebebe müdahale). Uyum = Kuraklığa, sele, sıcağa hazırlanmak (sonuca adaptasyon). Bu ikisini ayırt etmek çok önemlidir.',
          turkeyExample: 'Akdeniz Havzası küresel iklim değişikliğinden en hızlı etkilenen sıcak noktalardan biridir. Türkiye’de artan orman yangınları, aşırı sağanak seller ve tarımsal kuraklık nedeniyle 2053 Net Sıfır ve İklim Kanunu çalışmaları yürütülmektedir.',
          worldExample: 'Kopenhag’ın şiddetli yağışları park ve yer altı tünellerinde depolayan "Sünger Şehir" tasarımı uyum stratejisine; Norveç’in yeni araç satışlarında elektrikli araç payını %85’in üzerine çıkarması azaltım stratejisine örnektir.'
        },
        {
          id: 'u6-t3',
          code: 'COĞ.11.6.3',
          title: 'Türkiye’de Suyun Sürdürülebilir Kullanımı',
          in2Hour: false,
          pages: 's. 200–215',
          outcome: 'Türkiye’de bulunan su kaynaklarının sürdürülebilir kullanımını sorgulayabilme.',
          processSteps: [
            'Su ayak izi ve Falkenmark su stresi göstergelerini Türkiye ve dünya örnekleriyle karşılaştırır.',
            'Türkiye’deki su sorunlarının neden-sonuçlarını çözümleyip bireysel, ailevi ve ulusal su verimliliği eylem planı geliştirir.'
          ],
          sections: [
            {
              heading: '1. Falkenmark İndeksi ve Türkiye’nin Su Durumu',
              paragraphs: [
                'Türkiye sanılanın aksine su zengini bir ülke değildir! Yıllık tüketilebilir su potansiyelimiz 112 milyar m³’tür. Kişi başına düşen yıllık kullanılabilir su miktarı ~1.300 m³ civarına gerilediği için Türkiye <strong>"Su Stresi Yaşayan Ülke"</strong> sınıfındadır ve gerekli önlemler alınmazsa 2030–2040 döneminde <strong>su kıtlığı</strong> eşiğine (1.000 m³ altı) inme riski taşımaktadır.'
              ],
              table: {
                headers: ['Falkenmark Sınıfı', 'Kişi Başı Yıllık Su (m³)', 'Örnek Ülkeler / Durum'],
                rows: [
                  ['Su Zengini', '> 1.700 m³', 'Kanada, Norveç, Brezilya, Rusya (Dünya ortalaması ~5.500 m³)'],
                  ['Su Stresi', '1.000 – 1.700 m³', 'TÜRKİYE (~1.300 m³), Güney Afrika, Polonya'],
                  ['Su Kıtlığı', '500 – 1.000 m³', 'Ürdün, Tunus, Cezayir, İsrail'],
                  ['Mutlak Su Kıtlığı', '< 500 m³', 'Kuveyt, Katar, BAE, Suudi Arabistan, Yemen, Libya']
                ]
              }
            },
            {
              heading: '2. Su Ayak İzi ve Türkiye’de Sektörel Su Kullanımı',
              bullets: [
                '<strong>Mavi Su Ayak İzi:</strong> Bir ürün veya hizmet için kullanılan yüzey ve yer altı tatlı su miktarı.',
                '<strong>Yeşil Su Ayak İzi:</strong> Üretimde doğrudan kullanılan yağmur suyu miktarı (özellikle tarım ve ormancılık).',
                '<strong>Gri Su Ayak İzi:</strong> Üretim sonucu oluşan kirleticileri zararsız düzeye seyreltmek için gereken temiz su miktarı.',
                '<strong>Türkiye’de Sektörel Dağılım:</strong> Tüketilen suyun yaklaşık <strong>%77’si tarımda</strong>, <strong>%13’ü içme-kullanmada</strong>, <strong>%10’u sanayide</strong> kullanılır. Konya Kapalı Havzası’nda aşırı yer altı suyu çekimi obruk oluşumunu hızlandırmış; Tuz, Burdur, Akşehir ve Eber gölleri ciddi ölçüde küçülmüştür.'
              ]
            }
          ],
          examTip: 'Türkiye’nin su tüketiminde en büyük pay %77 ile TARIMDIR! Bu nedenle Türkiye’de su tasarrufunda en büyük etkiyi yaratacak hamle, tarımda kapalı sistem basınçlı (damla/yağmurlama) sulamaya geçiş ve havzaya uygun ürün desenidir.',
          turkeyExample: 'Konya Havzası’nda su tüketimi çok yüksek mısır ve yonca yerine kuraklığa dayanıklı tahıl/baklagil ekimi ve "Su Verimliliği Seferberliği" (binalarda yağmur suyu hasadı, gri su arıtımı, şebeke kayıp-kaçak oranının %25’in altına çekilmesi) hayati adımlardır.',
          worldExample: 'Orta Asya’daki Aral Gölü’nün pamuk tarlalarını salma sulamak için Seyhun ve Ceyhun nehirlerinin yönünün değiştirilmesiyle %90 oranında kuruması, sürdürülemez su kullanımının en çarpıcı küresel dersidir.'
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
          { statement: 'Türkiye’de tüketilen tatlı suyun en büyük oranı (~%77) tarımsal sulamada kullanılır.', answer: true, explanation: 'Doğru. Tarımda damla sulama dönüşümü en büyük su tasarrufunu sağlar.' },
          { statement: 'Türkiye Paris İklim Anlaşması kapsamında 2053 Net Sıfır Emisyon hedefini açıklamıştır.', answer: true, explanation: 'Doğru. 2053 Net Sıfır hedefi Türkiye’nin yeşil kalkınma yol haritasının temelidir.' },
          { statement: 'Yeşil su ayak izi yalnızca sanayide kullanılan yer altı sularını ifade eder.', answer: false, explanation: 'Yanlış. Yeşil su ayak izi bitkilerin ve tarımın doğrudan kullandığı yağmur suyudur.' },
          { statement: 'Aşılmış gezegen sınırlarına önlem alınmazsa çevre sorunları büyük ölçekli doğal/beşerî afetlere dönüşür.', answer: true, explanation: 'Doğru. Aşırı sıcaklık, kuraklık, sel ve gıda krizi gezegen sınırlarının zorlanmasının sonucudur.' }
        ],
        openQuestions: [
          {
            question: 'İklim değişikliğine karşı "azaltım" ve "uyum" stratejileri arasındaki temel farkı ikişer somut örnekle açıklayınız.',
            modelAnswer: 'Azaltım (mitigation) sera gazı salımını düşürerek ısınmanın nedenini sınırlar (ör. güneş/rüzgâr enerjisi kurulumu, elektrikli toplu taşıma). Uyum (adaptation) ise iklim değişikliğinin mevcut ve kaçınılmaz sonuçlarına karşı toplumun dayanıklılığını artırır (ör. şehirlerde yağmur suyu depolayan sünger parklar, kuraklığa dayanıklı tarım türleri).'
          },
          {
            question: 'Konya Kapalı Havzası’nda son yıllarda obruk sayısının hızla artması ile suyun sürdürülebilir kullanımı arasında nasıl bir ilişki vardır?',
            modelAnswer: 'Bölgede yarı kurak iklime rağmen çok su isteyen ürünlerin yetiştirilmesi ve kontrolsüz yer altı suyu çekimi, yer altı su tablasının onlarca metre düşmesine yol açmaktadır. Su basıncının azalmasıyla kireçtaşı tabakalarındaki yer altı boşluklarının tavanı çökmekte ve obruklar oluşmaktadır.'
          }
        ],
        performanceTask: {
          title: '6. Ünite Performans Görevi — İklim Uyum Stratejisi & Aile Su Tasarrufu Eylem Planı',
          description: 'Küçük gruplar hâlinde iklim değişikliğine uyum stratejileri hakkında ortak bir değerlendirme raporu hazırlayınız; bireysel olarak da bu uygulamadaki "Canlı Su Ayak İzi Hesaplayıcısı" ile ailenizin mevcut ve 1 haftalık tasarruf sonrası su tüketimini karşılaştıran bir eylem planı sununuz.',
          rubric: [
            { criterion: 'Gezegen Sınırı & İklim Analizi', excellent: 'Azaltım-uyum ayrımı ve uluslararası anlaşmalar kanıtlarla tartışılmış.', good: 'Temel kavramlar doğru açıklanmış.', needsWork: 'Kavram karmaşası var.' },
            { criterion: 'Su Ayak İzi Ölçümü', excellent: 'Önce–sonra gerçekçi sayısal karşılaştırma ve tasarruf yüzdesi hesaplanmış.', good: 'Tek seferlik ölçüm yapılmış.', needsWork: 'Sayısal veri yok.' },
            { criterion: 'Uygulanabilir Eylem Planı', excellent: 'Ev, okul ve ilçe düzeyinde somut adımlar belirlenmiş.', good: 'Genel tasarruf maddeleri yazılmış.', needsWork: 'Öneriler eksik.' },
            { criterion: 'İş Birliği ve Raporlama', excellent: 'Grup içi görev dağılımı dengeli, rapor görsellerle zenginleştirilmiş.', good: 'Düzenli rapor hazırlanmış.', needsWork: 'Eksik teslim.' }
          ]
        }
      },
      glossary: [
        { term: 'Gezegen Sınırı', def: 'İnsanlığın Dünya’da güvenle yaşayabilmesi için aşılmaması gereken 9 temel ekolojik sistem eşiği.' },
        { term: 'Su Stresi / Su Kıtlığı', def: 'Kişi başı yıllık kullanılabilir suyun 1.700 m³ altına düşmesi su stresi, 1.000 m³ altı su kıtlığı, 500 m³ altı mutlak su kıtlığıdır.' },
        { term: 'Su Ayak İzi', def: 'Bir bireyin, toplumun veya ürünün doğrudan ve dolaylı olarak tükettiği toplam tatlı su hacmi (Mavi, Yeşil, Gri).' },
        { term: 'Yeşil Beceriler', def: 'Sürdürülebilir ve düşük karbonlu bir çevre/ekonomi için gereken bilgi, değer ve teknik yeterlilikler.' }
      ]
    },

    {
      id: 'unite-7',
      number: 7,
      title: 'Bölgeler, Ülkeler ve Küresel Bağlantılar',
      shortTitle: 'Bölgeler, Ülkeler ve Küresel Bağlantılar',
      color: '#6e4786',
      image: './images/unit7.jpg',
      pages: 'Sayfa 216–284',
      hours4: 36,
      hours2: 12,
      labId: 'lab-7',
      labTitle: 'Türkiye’nin Kültürel Hinterlandı & Örnek Ülkeler Karşılaştırma Atlası',
      summary:
        'Türkiye’nin köklü kültürel hinterlandını (Balkanlar, Kafkaslar, Türkistan, KKTC, Orta Doğu, Afrika ve TİKA/TÜRKSOY/YEE/YTB) sorgular; örnek ülkeler üzerinden tarım, sanayileşme, madencilik ve enerji kaynaklarını karşılaştırır.',
      keywords: ['Kültürel hinterland', 'TİKA', 'TÜRKSOY', 'Yunus Emre Enstitüsü', 'YTB', 'Tarımsal üretim', 'Sanayileşme süreci', 'Madencilik', 'Enerji arz güvenliği'],
      values: ['D19. Vatanseverlik', 'D14. Saygı', 'OB5 Kültür Okuryazarlığı'],
      skills: ['SBAB7.4 Mekânları Karşılaştırma', 'KB2.3 Özetleme', 'SBAB11 Tablo-Grafik Hazırlama'],
      topics: [
        {
          id: 'u7-t1',
          code: 'COĞ.11.7.1',
          title: 'Türkiye’nin Kültürel Hinterlandı',
          in2Hour: true,
          pages: 's. 218–232',
          outcome: 'Türkiye ile Türkiye’nin kültürel açıdan güçlü ve köklü bağlara sahip olduğu yerler arasındaki etkileşimi sorgulayabilme.',
          processSteps: [
            'Balkanlar, Kafkaslar, Türkistan, KKTC, Orta Doğu ve Afrika ile kurulan tarihî, maddi ve manevi kültürel bağları araştırır.',
            'TİKA, TÜRKSOY, Yunus Emre Enstitüsü ve YTB’nin kültürel etkileşimdeki rolünü çözümleyerek çıkarımlarını paylaşır.'
          ],
          sections: [
            {
              heading: '1. Kültürel Hinterland ve Coğrafi Etkileşim Sahaları',
              paragraphs: [
                'Bir ülkenin siyasi sınırlarının ötesinde tarih, dil, inanç, mimari, edebiyat, gastronomi ve gönül bağlarıyla karşılıklı etkileşim içinde olduğu coğrafi alana <strong>kültürel hinterland (gönül coğrafyası)</strong> denir. Türkiye, Asya–Avrupa–Afrika kavşağındaki merkezî konumuyla çok geniş bir kültürel hinterlanda sahiptir:'
              ],
              bullets: [
                '<strong>Balkanlar:</strong> Bosna-Hersek (Mostar Köprüsü, Gazi Hüsrev Bey Camii), Kuzey Makedonya (Üsküp Taşköprü), Kosova (Prizren), Arnavutluk, Bulgaristan ve Yunanistan (Batı Trakya) — ortak Osmanlı mimarisi, vakıf geleneği ve Türkçe izleri.',
                '<strong>Kafkaslar:</strong> Azerbaycan ("Tek millet, iki devlet", Şuşa/Bakü), Gürcistan (Batum/Ahıska) — ortak dil, müzik, tarih ve enerji/ulaşım köprüleri.',
                '<strong>Türkistan (Orta Asya):</strong> Kazakistan (Hoca Ahmet Yesevi Türbesi), Özbekistan (Semerkant, Buhara, Hive), Kırgızistan, Türkmenistan — Türk kültürünün ana ocağı ve Türk Devletleri Teşkilatı (TDT).',
                '<strong>Kuzey Kıbrıs Türk Cumhuriyeti (KKTC):</strong> Tarihî, stratejik, kültürel ve ekonomik açıdan ayrılmaz kardeş coğrafya (Selimiye Camii, Girne Kalesi, Su Temin Projesi).',
                '<strong>Orta Doğu ve Afrika:</strong> Kudüs, Şam, Bağdat, Kahire’den Kuzey ve Doğu Afrika’ya (Libya, Somali, Sudan, Etiyopya, Tunus) uzanan köklü İslam medeniyeti mirası, insani kalkınma ve eğitim iş birliği.'
              ]
            },
            {
              heading: '2. Kültürel Bağları Güçlendiren Resmî Kurumlar',
              table: {
                headers: ['Kurum', 'Temel Görev ve Faaliyet Alanı'],
                rows: [
                  ['TİKA (Türk İşbirliği ve Koordinasyon Ajansı)', 'Balkanlar’dan Afrika ve Türkistan’a tarihî eser restorasyonu, tarım, sağlık, okul ve kalkınma projeleri yürütür.'],
                  ['TÜRKSOY (Uluslararası Türk Kültürü Teşkilatı)', 'Türk dünyasının UNESCO’su; Türk Dünyası Kültür Başkenti seçimi, ortak sanat, dil ve kültürel miras etkinlikleri.'],
                  ['Yunus Emre Enstitüsü (YEE)', 'Yurt dışındaki kültür merkezleriyle Türkçe öğretimi, Türk kültür ve sanatının dünyaya tanıtımı.'],
                  ['YTB (Yurtdışı Türkler ve Akraba Topluluklar Bşk.)', 'Yurt dışındaki vatandaşlar, soydaş/akraba topluluklar ve Türkiye Bursları ile uluslararası öğrenci köprüsü kurar.'],
                  ['Türkiye Maarif Vakfı', 'Yurt dışında okul öncesi eğitimden liseye kadar uluslararası eğitim kurumları işletir.']
                ]
              }
            }
          ],
          examTip: 'Kurum eşleştirmesi sık sorulur: Restorasyon ve kalkınma yardımı → TİKA; Türk dünyası ortak kültür/sanat → TÜRKSOY; Yurt dışında Türkçe ve kültür merkezleri → Yunus Emre Enstitüsü; Türkiye Bursları ve soydaş topluluklar → YTB!',
          turkeyExample: 'TİKA’nın Kazakistan’daki Hoca Ahmet Yesevi Türbesi çevresi, Bosna’daki Sokullu Mehmet Paşa Köprüsü ve Sudan Sevakin Adası’ndaki Osmanlı eserlerini restore etmesi maddi mirasın korunmasına örnektir.',
          worldExample: 'Türk Devletleri Teşkilatı (TDT) bünyesinde ortak alfabe, eğitim, turizm ve Orta Koridor ticaret entegrasyonu her yıl güçlenmektedir.'
        },
        {
          id: 'u7-t2',
          code: 'COĞ.11.7.2',
          title: 'Tarımsal Üretim: Örnek Ülke Analizi (Hollanda & ABD)',
          in2Hour: false,
          pages: 's. 233–244',
          outcome: 'Örnek bir ülkenin tarımsal üretim özelliklerini coğrafi açıdan özetleyebilme.',
          processSteps: [
            'Örnek ülkenin iklim, yer şekli, toprak ve beşerî/teknolojik koşulları ile tarımsal üretimi arasındaki ilişkiyi çözümler.',
            'Tarımsal yeterlilik, gelişmişlik ve ekonomiye katkıyı sınıflandırıp (Balık Kılçığı tekniğiyle) yorumlar.'
          ],
          sections: [
            {
              heading: '1. Örnek Ülke: Hollanda — Küçük Alanda Küresel Tarım Devi',
              paragraphs: [
                'Yüz ölçümü Türkiye’nin yaklaşık 1/19’u (Konya ili kadar: ~41.500 km²) olmasına rağmen <strong>Hollanda</strong>, ABD’nin ardından <strong>dünyanın en büyük 2. tarım ürünleri ihracatçısıdır</strong> (~120+ milyar dolar yıllık tarım ihracatı). Bu mucize tamamen entansif (yoğun/modern) tarım ve bilimsel organizasyona dayanır.'
              ],
              bullets: [
                '<strong>Doğal Koşullar:</strong> Ren–Maas–Scheldt deltalarının verimli alüvyal toprakları, ılıman okyanusal iklim ve denizden kazanılan düz polder arazileri.',
                '<strong>Teknoloji ve Ar-Ge:</strong> Wageningen Üniversitesi öncülüğünde kapalı devre yüksek teknolojili cam seralar (dışarıya göre 10 kat daha az su ile 5–10 kat fazla verim), yapay zekâ destekli iklimlendirme, topraksız üretim.',
                '<strong>Örgütlenme ve Lojistik:</strong> Güçlü üretici kooperatifleri, yüksek katma değerli tohum/çiçek (lale) ve süt ürünleri (peynir) üretimi, Avrupa’nın en büyük limanı Rotterdam ile hızlı soğuk zincir ihracatı.'
              ]
            },
            {
              heading: '2. Karşılaştırmalı Bakış: ABD ve Fransa',
              paragraphs: [
                '<strong>ABD</strong> ise geniş verimli ovaları (Orta Batı / Great Plains), farklı iklim kuşakları ve yüksek makineleşmeyle mısır, soya, buğday ve hayvancılıkta dünyanın 1. büyük tarım ihracatçısıdır. Hollanda "birim alandan maksimum verim" modelini, ABD ise "geniş ölçekli mekanize üretim" modelini temsil eder.'
              ]
            }
          ],
          examTip: 'Hollanda örneği bize şunu kanıtlar: Tarımsal üretimde yüksek gelir elde etmek için yalnızca geniş arazi değil; bilim, teknoloji, kooperatifçilik ve markalaşma belirleyicidir!',
          turkeyExample: 'Türkiye, Hollanda’nın 19 katı yüz ölçümü ve çok daha zengin güneşlenme/iklim çeşitliliğiyle akıllı seracılık ve kooperatifleşmeyi büyüttüğünde Avrupa’nın en güçlü tarım üssü olma potansiyeline sahiptir.',
          worldExample: 'Hollanda dünya süs bitkileri/kesme çiçek ticaretinin %40’ından fazlasını tek başına yönetmektedir.'
        },
        {
          id: 'u7-t3',
          code: 'COĞ.11.7.3',
          title: 'Sanayileşme Süreci: Örnek Ülkeler (Almanya & Japonya)',
          in2Hour: false,
          pages: 's. 245–258',
          outcome: 'Örnek ülkelerin sanayileşme süreçlerini coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Farklı coğrafi koşullara sahip örnek ülkelerin sanayileşme süreçlerindeki coğrafi faktörleri tanımlar.',
            'Benzerlik ve farklılıklarını sistematik olarak (T Diyagramı ile) karşılaştırır.'
          ],
          sections: [
            {
              heading: '1. Almanya vs. Japonya Sanayileşme Karşılaştırması (T-Diyagramı)',
              table: {
                headers: ['Karşılaştırma Ölçütü', 'Almanya (Kıta Avrupası / Kaynak + Teknoloji)', 'Japonya (Ada Ülkesi / İnsan Kaynağı + Kıyı Sanayisi)'],
                rows: [
                  ['Yer Altı Kaynağı & Ham Madde', 'Zengin taş kömürü (Ruhr–Saar Havzası) ve demir başlangıçta ağır sanayiyi ateşledi.', 'Yer altı kaynağı ve enerji açısından çok fakir; ham maddenin neredeyse tamamını ithal eder.'],
                  ['Coğrafi Konum & Ulaşım', 'Avrupa’nın merkezinde; Ren–Elbe nehirleri, yoğun demir yolu/otoban ağı ve geniş AB pazarı.', 'Pasifik Okyanusu’nda dağlık ada ülkesi; derin doğal limanlarla dış ticarete açık kıyı sanayi kuşağı (Tokyo–Osaka).'],
                  ['Sanayileşme Başlangıcı', '19. yüzyıl ortası (kömür-çelik, kimya, makine, otomotiv).', '1868 Meiji Restorasyonu ile devlet öncülüğünde hızlı eğitim ve sanayi atılımı; 1945 sonrası yüksek teknoloji sıçraması.'],
                  ['Öne Çıkan Sektörler', 'Otomotiv, makine mühendisliği, kimya-ilaç, Endüstri 4.0, yenilenebilir enerji teknolojileri.', 'Elektronik, robotik, otomotiv, gemi yapımı, hızlı tren (Shinkansen), hassas optik.'],
                  ['Ortak Benzerlikler', 'Güçlü mesleki eğitim, yüksek Ar-Ge yatırımı, disiplinli iş kültürü, ihracata dayalı yüksek katma değerli üretim.', 'Güçlü mesleki eğitim, yüksek Ar-Ge yatırımı, disiplinli iş kültürü, ihracata dayalı yüksek katma değerli üretim.']
                ]
              }
            }
          ],
          examTip: 'Japonya ve Güney Kore, doğal kaynak bakımından fakir olmalarına rağmen NİTELİKLİ İNSAN KAYNAĞI, EĞİTİM ve TEKNOLOJİ yatırımıyla dünyanın en büyük sanayi devleri hâline gelmişlerdir.',
          turkeyExample: 'Türkiye, Almanya’nın Avrupa pazarına entegrasyon modeli ile Japonya/Güney Kore’nin teknoloji odaklı sanayi dönüşümünden dersler çıkararak millî teknoloji hamlesini yürütmektedir.',
          worldExample: 'Güney Kore de 1960’larda düşük gelirli bir tarım ülkesiyken eğitim, gemi yapımı, yarı iletken ve elektronik yatırımlarıyla 50 yılda dünyanın önde gelen yüksek teknoloji ekonomisine dönüşmüştür.'
        },
        {
          id: 'u7-t4',
          code: 'COĞ.11.7.4',
          title: 'Madencilik Faaliyetleri: Örnek Ülke Analizi (Avustralya)',
          in2Hour: false,
          pages: 's. 259–270',
          outcome: 'Örnek bir ülkede yürütülen madencilik faaliyetleriyle ilgili tablo, grafik, şekil ve/veya diyagram hazırlayabilme.',
          processSteps: [
            'Madencilikte öne çıkan örnek ülkenin verilerini toplar, tasnif eder ve uygun tablo/grafik/diyagramla görselleştirir.',
            'Madenciliğin ülke ekonomisindeki ve küresel tedarik zincirindeki yerini yorumlar.'
          ],
          sections: [
            {
              heading: '1. Örnek Ülke: Avustralya — Küresel Madencilik Süper Gücü',
              paragraphs: [
                'Jeolojik açıdan dünyanın en yaşlı kıta çekirdeklerinden (Prekambriyen kalkanı) biri üzerine kurulu olan <strong>Avustralya</strong>; demir cevheri, lityum, kömür, altın, boksit, uranyum, çinko ve nadir toprak elementlerinde dünyanın lider üreticileri ve ihracatçıları arasındadır.',
                'Madencilik sektörü Avustralya’nın toplam mal ihracatının yarısından fazlasını ve GSYH’sinin yaklaşık %12–14’ünü oluşturur. Pilbara (Batı Avustralya) bölgesinde sürücüsüz dev kamyonlar, otomatik trenler ve yüksek güvenlikli modern açık ocak madenciliği uygulanır.'
              ],
              table: {
                headers: ['Maden', 'Dünya Üretim Sıralaması (Yaklaşık)', 'Ekonomik ve Stratejik Rol'],
                rows: [
                  ['Demir Cevheri', '1. Sıra (~%37 küresel pay)', 'Çin, Japonya ve Güney Kore çelik sanayisinin ana tedarikçisi'],
                  ['Lityum', '1. Sıra (~%45+ küresel pay)', 'Küresel elektrikli araç batarya zincirinin bir numaralı ham madde kaynağı'],
                  ['Boksit (Alüminyum)', '1. Sıra', 'Havacılık ve hafif metal endüstrisi'],
                  ['Altın & Uranyum', 'İlk 3 içinde', 'Finansal rezerv ve nükleer enerji ihracatı'],
                  ['Kömür & LNG', 'Dünyanın en büyük ihracatçılarından', 'Asya-Pasifik enerji ticareti']
                ]
              }
            }
          ],
          examTip: 'Jeolojik yaş ile maden zenginliği ilişkisi: Avustralya ve Güney Afrika gibi çok yaşlı (1. zaman öncesi/kalkan) kıta çekirdekleri metalik madenler (demir, altın, elmas, uranyum) bakımından olağanüstü zengindir.',
          turkeyExample: 'Avustralya’da olduğu gibi Türkiye’de de otonom/güvenli modern madencilik, iş güvenliği standartları ve maden sahalarının işletme sonrası yeniden ağaçlandırılması (rehabilitasyon) kritik önemdedir.',
          worldExample: 'Şili dünya bakır üretiminin ~%24’ü ve yüksek lityum rezervleriyle Güney Amerika’nın en büyük madencilik ekonomisidir.'
        },
        {
          id: 'u7-t5',
          code: 'COĞ.11.7.5',
          title: 'Enerji Kaynakları: Örnek Ülkeler Karşılaştırması (Norveç & Suudi Arabistan)',
          in2Hour: false,
          pages: 's. 271–284',
          outcome: 'Örnek ülkelerin enerji kaynaklarını coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Enerji arz ve güvenliğinde öne çıkan örnek ülkelerin coğrafi özelliklerini ve enerji kaynaklarını tanımlar.',
            'Benzerlik ve farklılıkları sistematik karşılaştırıp enerji kaynaklarının ülkelere etkileri hakkında çıkarım yapar.'
          ],
          sections: [
            {
              heading: '1. Norveç vs. Suudi Arabistan Enerji Karşılaştırması',
              table: {
                headers: ['Karşılaştırma Ölçütü', 'Norveç (Yenilenebilir + Kuzey Denizi Hidrokarbon)', 'Suudi Arabistan (Fosil Dev + Güneş Dönüşümü)'],
                rows: [
                  ['Coğrafi Özellikler', 'Dağlık, fiyortlu, yüksek yağışlı ve dik eğimli akarsular + zengin Kuzey Denizi kıta sahanlığı.', 'Geniş kurak çöl platoları, çok yüksek güneşlenme süresi + dünyanın en büyük tortul petrol havzaları.'],
                  ['İç Elektrik Üretimi', 'Elektriğinin ~%90’ından fazlasını HİDROELEKTRİKTEN ve rüzgârdan (temiz/yenilenebilir) üretir.', 'Elektriğinin büyük çoğunluğu doğal gaz ve petrolden üretilir; son yıllarda dev güneş enerjisi projeleri başlatılmıştır.'],
                  ['Enerji İhracatı & Ekonomi', 'Kuzey Denizi petrol ve doğal gaz gelirini gelecek nesiller için dünyanın en büyük Devlet Varlık Fonu’nda biriktirir.', 'Dünyanın en büyük ham petrol ihracatçılarından (OPEC lideri); gelirleri çeşitlendirmek için Vizyon 2030 yürütmektedir.'],
                  ['Ortak Nokta', 'Her iki ülke de yüksek enerji ihracat geliriyle güçlü küresel enerji arz güvenliği aktörleridir.', 'Her iki ülke de yüksek enerji ihracat geliriyle güçlü küresel enerji arz güvenliği aktörleridir.']
                ]
              }
            }
          ],
          examTip: 'Norveç’i benzersiz kılan coğrafi çifte avantaj: Kendi elektriğini dağlık/yağışlı yapısı sayesinde neredeyse tamamen HİDROELEKTRİKTEN üretirken, Kuzey Denizi’nden çıkardığı petrol ve doğal gazı Avrupa’ya ihraç edip Varlık Fonu’nda değerlendirir!',
          turkeyExample: 'Türkiye, enerji ithalatçısı konumundan çıkmak için bir yandan yenilenebilir güneş-rüzgâr-jeotermal yatırımlarını, diğer yandan Karadeniz gazı, Gabar petrolü ve Akkuyu NGS’yi eş zamanlı devreye almaktadır.',
          worldExample: 'Almanya kömür ve nükleerden çıkıp rüzgâr ve güneşe (Energiewende) ağırlık verirken, Rusya geniş doğal gaz/petrol rezervleriyle Avrasya enerji piyasasının büyük aktörlerindendir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 7.1 — Kurumlar ve Örnek Ülkeler Eşleştirme',
        matchingDesc: 'Sol sütundaki kurum veya ülkeyi öne çıkan coğrafi özelliğiyle eşleştirin.',
        matching: [
          { left: 'TİKA', right: 'Kültürel hinterlandda tarihî eser restorasyonu ve kalkınma projeleri' },
          { left: 'TÜRKSOY', right: 'Türk dünyası ortak kültür, sanat ve kültür başkentleri teşkilatı' },
          { left: 'Hollanda', right: 'Küçük yüz ölçümüne rağmen yüksek teknolojiyle dünyanın 2. tarım ihracatçısı' },
          { left: 'Japonya', right: 'Ham madde fakirliğine rağmen insan kaynağı ve kıyı sanayisiyle teknoloji devi' },
          { left: 'Avustralya', right: 'Demir cevheri, lityum ve boksitte dünya lideri madencilik ülkesi' },
          { left: 'Norveç', right: 'Elektriğin %90+’ı hidroelektrik + Kuzey Denizi petrol/gaz Devlet Varlık Fonu' }
        ],
        tfTitle: 'Etkinlik 7.2 — Bölgeler, Ülkeler ve Küresel Bağlantılar Doğru / Yanlış',
        trueFalse: [
          { statement: 'Yunus Emre Enstitüsü yurt dışında Türkçe öğretimi ve Türk kültürünün tanıtımı amacıyla faaliyet gösterir.', answer: true, explanation: 'Doğru. YEE dünyanın pek çok ülkesinde kültür merkezleriyle Türkçe ve kültür diplomasisi yürütür.' },
          { statement: 'Hollanda’nın tarım ihracatında dünya 2.’si olmasının temel sebebi çok geniş yüz ölçümüne sahip olmasıdır.', answer: false, explanation: 'Yanlış. Hollanda yüz ölçümü çok küçük olmasına rağmen akıllı seracılık, Ar-Ge ve kooperatifçilik sayesinde bu başarıya ulaşmıştır.' },
          { statement: 'Almanya’nın sanayileşmesinde Ruhr Havzası’ndaki taş kömürü yatakları tarihsel olarak büyük rol oynamıştır.', answer: true, explanation: 'Doğru. Ruhr Havzası Almanya ağır sanayisinin temelini oluşturmuştur.' },
          { statement: 'Japonya zengin petrol ve demir rezervlerine sahip olduğu için hızlı sanayileşmiştir.', answer: false, explanation: 'Yanlış. Japonya yer altı kaynakları bakımından çok fakirdir; ham madde ithal edip nitelikli iş gücü ve teknolojiyle yüksek katma değerli ürün ihraç eder.' },
          { statement: 'Norveç hem temiz hidroelektrik üretiminde hem de petrol-doğal gaz ihracatında dünyanın önde gelen ülkelerindendir.', answer: true, explanation: 'Doğru. Coğrafi yapısı her iki avantajı birden sunar.' }
        ],
        openQuestions: [
          {
            question: 'Türkiye’nin kültürel hinterlandı hangi ana bölgeleri kapsar ve bu bağları canlı tutan resmî kurumların görevleri nelerdir?',
            modelAnswer: 'Türkiye’nin kültürel hinterlandı Balkanlar, Kafkaslar, Türkistan (Orta Asya), KKTC, Orta Doğu ve Afrika’yı kapsar. TİKA restorasyon ve kalkınma projeleri, TÜRKSOY Türk dünyası ortak sanat/kültür faaliyetleri, Yunus Emre Enstitüsü Türkçe öğretimi ve kültür merkezleri, YTB ise soydaş topluluklar ve Türkiye Bursları ile bu köprüleri güçlendirir.'
          },
          {
            question: 'Almanya ve Japonya’nın sanayileşme süreçlerini bir benzerlik ve iki farklılık açısından karşılaştırınız.',
            modelAnswer: 'Benzerlik: Her iki ülke de nitelikli mesleki eğitim, güçlü Ar-Ge ve ihracata dayalı yüksek teknoloji üretimine odaklanır. Farklılık 1: Almanya sanayileşmenin başında zengin taş kömürüne (Ruhr) dayanırken Japonya ham madde fakiri olduğu için ithalata dayanır. Farklılık 2: Almanya kara/nehir bağlantılı kıta içi sanayi yoğunlaşmasına sahipken Japonya derin limanlı kıyı sanayisi geliştirmiştir.'
          }
        ],
        performanceTask: {
          title: '7. Ünite Performans Görevi — TİKA Kültürel Hinterland Haber Bülteni',
          description: 'TİKA’nın Balkanlar, Türkistan, Kafkaslar veya Afrika’da gerçekleştirdiği bir tarihî eser restorasyonu veya kalkınma projesini araştırarak harita, fotoğraf/çizim ve etki analizi içeren bir haber metni/basın bülteni hazırlayıp sınıfta sununuz.',
          rubric: [
            { criterion: 'Proje ve Bölge Araştırması', excellent: 'Gerçek TİKA projesi tarihî-coğrafi bağlamıyla eksiksiz araştırılmış.', good: 'Temel proje bilgileri doğru.', needsWork: 'Bilgiler yüzeysel veya belirsiz.' },
            { criterion: 'Kültürel Etkileşim Çözümlemesi', excellent: 'Projenin bölge halkı ve Türkiye ile bağlara etkisi derinlemesine analiz edilmiş.', good: 'Genel etki belirtilmiş.', needsWork: 'Analiz yapılmamış.' },
            { criterion: 'Haber Dili ve Görselleştirme', excellent: '5N1K kurallarına uygun akıcı haber dili ve konumsal harita eklenmiş.', good: 'Haber formatına uygun.', needsWork: 'Haber formatı ve harita eksik.' },
            { criterion: 'Sunum (Basın Toplantısı)', excellent: 'Etkileyici sunum ve soru-cevapta hâkimiyet.', good: 'Anlaşılır sunum.', needsWork: 'Yetersiz sunum.' }
          ]
        }
      },
      glossary: [
        { term: 'Kültürel Hinterland', def: 'Bir ülkenin siyasi sınırları ötesinde tarih, dil, inanç ve kültür bağlarıyla etkileşim hâlinde bulunduğu coğrafi alan.' },
        { term: 'TİKA', def: 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı; dost ve kardeş coğrafyalarda restorasyon ve kalkınma projeleri yürütür.' },
        { term: 'TÜRKSOY', def: 'Uluslararası Türk Kültürü Teşkilatı; Türk dünyası ortak kültür ve sanat birliğini güçlendirir.' },
        { term: 'Entansif (Yoğun) Tarım', def: 'Birim alandan modern teknoloji, sulama, sera ve bilimle maksimum verim alınan tarım yöntemi (ör. Hollanda).' },
        { term: 'Devlet Varlık Fonu', def: 'Doğal kaynak (petrol/doğal gaz) gelirlerinin gelecek nesiller için biriktirilip değerlendirildiği ulusal yatırım fonu (ör. Norveç).' }
      ]
    }
  );
})();
