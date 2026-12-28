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
      labTitle: '2025 Gezegen Sınırları Radarı (7/9 Aşıldı) & Canlı Su Ayak İzi',
      summary:
        'Akşehir Gölü kuruma vakası, 2025 Gezegen Sınırları değerlendirmesi (9 sınırın 7’si aşıldı!), Dünya Limit Aşım Günü (24 Temmuz 2025), Akdeniz plastik kirliliği, 2025 İklim Kanunu & 2053 Net Sıfır, Türkiye su ayak izi (140 milyar m³), 25 hidrolojik havza ve TÜİK 2024 su çekimi verilerini inceler.',
      keywords: ['Biyoçeşitlilik', 'Çevre sorunları', 'Ekosistem', 'Gezegen sınırı', 'Mutlak su kıtlığı', 'Su ayak izi', 'Su dengesi', 'Su güvenliği', 'Su kıtlığı', 'Su stresi', 'Su tasarrufu', 'Sürdürülebilirlik', 'Yeşil beceriler'],
      values: ['D5. Duyarlılık', 'D17. Tasarruf', 'D18. Temizlik', 'D19. Vatanseverlik'],
      skills: ['KB2.20 Sentezleme', 'KB2.18 Tartışma', 'SBAB8 Coğrafi Sorgulama', 'OB8 Sürdürülebilirlik Okuryazarlığı'],
      topics: [
        {
          id: 'u6-t1',
          code: 'COĞ.11.6.1',
          title: 'Gezegen Sınırı',
          in2Hour: true,
          pages: 's. 179–187',
          outcome: 'Gezegen sınırının zorlanması sonucu oluşan çevre sorunlarına yönelik içerik oluşturabilme.',
          processSteps: [
            'Holosen’den Antroposen’e geçişi, Akşehir Gölü vakasını ve 2025 yılı 9 Gezegen Sınırı değerlendirmesini (7 aşıldı, 2 güvenli) çözümler.',
            'Dünya Limit Aşım Günü ve Akdeniz plastik kirliliği verilerinden hareketle farkındalık içeriği oluşturur.'
          ],
          homeworkTask: '2025’te aşılmış 7 gezegen sınırından birini (ör. Okyanusların Asitlenmesi, Kimyasal Kirlilik veya İklim Değişikliği) seçerek tek sayfalık bilgilendirici afiş tasarlayınız.',
          sections: [
            {
              heading: '1. Akşehir Gölü Vakası ve Holosen → Antroposen (s. 179)',
              paragraphs: [
                '<strong>Konuya Başlarken — “Akşehir Gölü Akşehir Çölü mü Oluyor?”:</strong> Akarçay Havzası güneydoğusunda Eber Kanalı ve Sultan Dağı dereleriyle beslenen Akşehir Gölü’nün <strong>1984, 2004, 2014 ve 2026</strong> uydu görüntüleri, su seviyesinin hızla düşüp <strong>2014’te tamamen kuruduğunu</strong> ve tuzlu göl tabanının açığa çıktığını gösterir. Nedenleri bilinçsiz tarımsal sulama, kuyular, sanayi/termal/evsel kullanımdır; <strong>2026</strong> kuraklıkla mücadele eylem planı hazırlanmıştır.',
                'Son buzul çağından beri ~<strong>11.000 yıl</strong> süren dengeli <strong>Holosen</strong> döneminin Sanayi Devrimi’yle insan etkisinin baskın olduğu <strong>Antroposen</strong> devresine geçtiği öne sürülmektedir.'
              ]
            },
            {
              heading: '2. 2025 Gezegen Sınırları Değerlendirmesi: 9 Sınırın 7’si Aşıldı! (s. 180–181)',
              paragraphs: [
                'İlk kez <strong>2009</strong>’da ortaya konan 9 gezegen sınırının <strong>2025 kapsamlı değerlendirmesine göre 7’sinde güvenli sınır aşılmış</strong>, yalnızca <strong>2 sınır güvenli bölgede</strong> kalmıştır:'
              ],
              table: {
                headers: ['Gezegen Sınırı Süreci (s. 180–181)', '2025 Durumu', 'Başlıca Gösterge / Etki'],
                rows: [
                  ['1. İklim Değişikliği', 'Aşıldı (Artan Risk)', 'CO₂ konsantrasyonu ve radyatif zorlama'],
                  ['2. Atmosferdeki Ozon İncelmesi', 'Güvenli Bölgede', 'UV süzen ozon tabakası Montreal Protokolü’yle korunuyor'],
                  ['3. Atmosferik Aerosol Yükünün Değişimi', 'Güvenli Bölgede', 'Küresel ölçekte güvenli sınırda (bölgesel riskler var)'],
                  ['4. Okyanusların Asitlenmesi', 'Aşıldı (2025 Yeni Aşım!)', 'Fazla CO₂ emilimi → deniz pH düşüşü ve resif tehdidi'],
                  ['5. Biyojeokimyasal Döngü', 'Aşıldı (Artan Risk)', 'Azot ve fosfor döngüleri (gübre → ötrofikasyon, müsilaj)'],
                  ['6. Tatlı Sulardaki Değişiklik', 'Aşıldı (Artan Risk)', 'Tarımsal (yeşil su) ve temiz (mavi su) döngü bozulması'],
                  ['7. Biyosfer Bütünlüğündeki Değişiklik', 'Aşıldı (Artan Risk)', 'Genetik çeşitlilik ve işlevsel tür yok oluş limiti'],
                  ['8. Kimyasal Kirlilik', 'Aşıldı (Artan Risk)', 'Sentetik kimyasallar, mikroplastikler ve e-atıklar'],
                  ['9. Arazi Kullanımındaki Değişim', 'Aşıldı (Artan Risk)', 'Orman/meranın kent, sanayi ve turizme dönüşümü']
                ]
              }
            },
            {
              heading: '3. Okuma Parçası &amp; Uygulama: Limit Aşım Günü ve Akdeniz Plastikleri (s. 184–185)',
              bullets: [
                '<strong>Dünya Limit Aşım Günü (s. 184 — GFN):</strong> İnsanlığın yıllık tüketimi <strong>1970</strong>’ten beri biyolojik kapasiteyi aşarak <em>ekolojik açık</em> üretmektedir. Limit aşım günü <strong>2024’te 25 Temmuz</strong>, <strong>2025’te 24 Temmuz</strong> olarak gerçekleşmiştir.',
                '<strong>Akdeniz, Plastik Deniz mi Oluyor? (s. 185 — UNEP):</strong> Günde ~<strong>730 ton</strong> plastik atık; yüzen çöplerin <strong>%95–%100</strong>’ü, taban çöplerinin <strong>%50+</strong>’sı ve sahil çöplerinin <strong>%60+</strong>’sı plastiktir. Türkiye Akdeniz kıyılarında günlük km başına <strong>30–40 kg</strong> plastik (İskenderun Körfezi 1,5 mn, Mersin Körfezi 10 mn parça/km) ölçülmüş; önlem alınmazsa 10 yılda kirlilik 3 katına çıkabilir.'
              ]
            }
          ],
          examTip: 'ÇOK ÖNEMLİ 2025 GÜNCELLEMESİ: 9 gezegen sınırının 6’sı değil, 2025 değerlendirmesine göre 7’Sİ AŞILMIŞTIR (Okyanusların Asitlenmesi artık aşılanlar arasındadır!). Güvenli bölgede kalan 2 sınır: Ozon İncelmesi ve Atmosferik Aerosol Yükü!',
          turkeyExample: 'Akşehir Gölü’nün 2014’te kuruması ve Mersin/İskenderun körfezlerindeki yüksek mikroplastik yoğunluğu ulusal aşım sinyalleridir.',
          worldExample: '2025 Dünya Limit Aşım Günü’nün 24 Temmuz’a gerilemesi ekolojik açığın büyüdüğünü ortaya koymaktadır.'
        },
        {
          id: 'u6-t2',
          code: 'COĞ.11.6.2',
          title: 'Küresel İklim Değişikliği',
          in2Hour: false,
          pages: 's. 188–196',
          outcome: 'Küresel iklim değişikliğinin etkilerini azaltma ve uyum sağlamaya yönelik stratejileri tartışabilme.',
          processSteps: [
            'Azaltım (9 başlık) ve uyum (12 sektör) stratejilerini Türkiye’nin 2030 %41, 2053 Net Sıfır ve 2025 İklim Kanunu hedefleriyle tartışır.',
            'Uluslararası anlaşmaları, IPCC 2023 emisyon paylarını ve “Kirlilik Sığınağı” olgusunu eleştirel değerlendirir.'
          ],
          homeworkTask: 'Okulunuzda uygulanabilecek 2 azaltım ve 2 uyum önlemini belirleyip “Kirleten Öder” ilkesiyle kısa bir değerlendirme yazınız.',
          sections: [
            {
              heading: '1. Sıcaklık Projeksiyonları ve Uluslararası Kronoloji (s. 188–189)',
              paragraphs: [
                'Küresel ortalama sıcaklık sanayi öncesi döneme göre ~<strong>1,5 °C</strong> artmıştır (~<strong>%95</strong> insan kaynaklı). Önlem alınmazsa küresel artışın <strong>2050’de 2,5–3 °C</strong>, <strong>2100’de 6 °C</strong> olacağı; <strong>Türkiye’de</strong> uzun vadede <strong>5–6 °C artış</strong> ve yağışlarda <strong>%40’a varan azalma</strong> görülebileceği öngörülmektedir.'
              ],
              bullets: [
                '<strong>Kronoloji:</strong> <strong>1988</strong> IPCC → <strong>1992</strong> BMİDÇS (Rio) → <strong>1997</strong> Kyoto Protokolü → <strong>2015</strong> Paris İklim Anlaşması (hedef 2 °C altı / mümkünse 1,5 °C).',
                '<strong>Türkiye’nin Yol Haritası:</strong> 2021’de Paris onayı · <strong>2030’da %41 emisyon azaltımı</strong> · <strong>2053 Net Sıfır Emisyon</strong> · <strong>2024–2030 Ulusal İklim Değişikliği Stratejisi ve Eylem Planı</strong> · <strong>2025 İklim Kanunu</strong>.'
              ]
            },
            {
              heading: '2. Azaltım (9 Başlık), Uyum (12 Sektör) ve Uluslararası Tartışmalar (s. 190–196)',
              table: {
                headers: ['Boyut', 'Kapsanan Başlıklar (Ders Kitabı İnfografikleri)'],
                rows: [
                  ['Azaltım Stratejisi — 9 Başlık (s. 190–191)', 'Sanayi, Enerji, Atık (Sıfır Atık), Ulaştırma, Binalar (YES-TR & BIM), Karbon Fiyatlandırma (ETS — Emisyon Ticaret Sistemi), Arazi/Orman (AKAKDO), Tarım ve Adil Geçiş.'],
                  ['Uyum Stratejisi — 12 Sektör (s. 192–193)', 'Biyoçeşitlilik/Ekosistem, Enerji, Ulaşım-İletişim, Su Yönetimi, Halk Sağlığı, Kent, Sosyal Kalkınma, Tarım ve Gıda Güvencesi, Turizm/Kültürel Miras, Sanayi, Afet Risk Azaltma ve Yatay Kesen Eylemler.']
                ]
              },
              bullets: [
                '<strong>Kirlilik Sığınağı (s. 195 Okuma Parçası):</strong> Sıkı çevre kurallarından ve vergilerden kaçan firmaların üretimi esnek kurallı ülkelere kaydırmasıyla küresel emisyonun yalnızca yer değiştirmesi.',
                '<strong>IPCC 2023 &amp; Ülke Tutumları (s. 196):</strong> <strong>Çin, ABD, Hindistan, Rusya, Brezilya ve AB</strong> küresel fosil tüketiminin <strong>%64,2</strong>’sini ve sera gazının <strong>%62,7</strong>’sini üretir (“Kirleten öder” ilkesi). ABD 2025’te anlaşmadan tekrar çekildi; İran, Irak, Libya, Yemen ve Eritre Paris’i onaylamamıştır.'
              ]
            }
          ],
          examTip: 'Türkiye’nin 2030 %41 azaltım, 2053 Net Sıfır ve 2025 İklim Kanunu hedeflerini; azaltım araçlarından YES-TR, BIM, ETS ve AKAKDO kısaltmalarını ve “Kirlilik Sığınağı” kavramını kesinlikle bilin!',
          turkeyExample: 'Türkiye 2024–2030 Strateji ve Eylem Planı ile 2025 İklim Kanunu’nu devreye alarak Emisyon Ticaret Sistemi (ETS) hazırlıklarını hızlandırmıştır.',
          worldExample: '6 büyük emisyon bloğu (Çin, ABD, Hindistan, Rusya, Brezilya, AB) küresel sera gazı salımının %62,7’sinden sorumludur.'
        },
        {
          id: 'u6-t3',
          code: 'COĞ.11.6.3',
          title: 'Türkiye’de Suyun Sürdürülebilir Kullanımı',
          in2Hour: false,
          pages: 's. 197–215',
          outcome: 'Türkiye’de bulunan su kaynaklarının sürdürülebilir kullanımını sorgulayabilme.',
          processSteps: [
            'Su ayak izi (Arjen Hoekstra 2002), 25 hidrolojik havza, Falkenmark indeksi ve 1927–2053 projeksiyonlarını analiz eder.',
            'TÜİK 2024 su çekimi/deşarj verileri ve duvar gazetesi çalışmasıyla sürdürülebilir su eylem planı geliştirir.'
          ],
          homeworkTask: 'Canlı Su Ayak İzi Hesaplayıcısı ile günlük sonucunuzu ölçün ve suverimliligi.gov.tr referanslarıyla 1 haftalık aile tasarruf tablosu hazırlayın.',
          sections: [
            {
              heading: '1. Su Ayak İzi ve Türkiye İnfografikleri (s. 198–201)',
              paragraphs: [
                'Su ayak izi kavramını ilk kez <strong>Arjen Hoekstra (2002)</strong> geliştirmiştir. <code>suverimliligi.gov.tr</code> verilerine göre günlük doğrudan kullanım (diş fırçalama <strong>23 L</strong>, el yıkama <strong>23 L</strong>, sifon <strong>24 L</strong>) yanında dolaylı sanal su tüketimi çok yüksektir: <strong>1 kg şeker 1.500 L</strong>, <strong>1 hamburger 2.400 L</strong>, <strong>100 g çikolata 2.400 L</strong>, <strong>1 pamuklu tişört 2.500 L</strong>, <strong>1 kg et 15.000 L</strong>.',
                '<strong>Türkiye Toplam Su Ayak İzi (WWF + 2024 85,6 mn nüfus):</strong> Toplam <strong>~140 milyar m³/yıl</strong> (<strong>%64 Yeşil, %19 Mavi, %17 Gri</strong>). Kişi başı yıllık su ayak izi <strong>1.635 m³</strong>’tür (Dünya ortalaması <strong>1.243 m³</strong>). Sektörel su ayak izi dağılımı: <strong>%89 Tarımsal</strong> (tahıllar %38, yem bitkileri %32), <strong>%7 Evsel</strong>, <strong>%4 Endüstriyel</strong>.'
              ]
            },
            {
              heading: '2. Türkiye Su Bütçesi, 25 Hidrolojik Havza ve Falkenmark (s. 203–206)',
              table: {
                headers: ['Gösterge / Yıl', 'Kesin Veri (Ders Kitabı)', 'Falkenmark / Anlamı'],
                rows: [
                  ['Yağış → Brüt → Akış/Yer Altı', '574 mm → 450 milyar m³ → 186 milyar m³', '25 hidrolojik havza (en zengin: Fırat-Dicle ~54 km³/yıl)'],
                  ['Kullanılabilir &amp; Fiilî Tüketim', '112 milyar m³ (94 yüzey + 18 yer altı) · Kullanılan: 58,4 milyar m³', 'Tarım: 45 milyar m³ (%77) · İçme-Kullanma 7 + Sanayi 6,4 = 13,4 (%23)'],
                  ['1927 Kişi Başı Su', '8.206 m³/yıl', 'Su baskısı olmayan / Su zengini (>1.700 m³)'],
                  ['2024 Kişi Başı Su', '1.307 m³/yıl', 'Su stresi (1.000–1.700 m³)'],
                  ['2053 Projeksiyonu (94 mn nüfus)', '1.192 m³/yıl', 'Su kıtlığı eşiğine (<1.000 m³) tehlikeli yaklaşma']
                ]
              },
              bullets: [
                '<strong>Kesin Su Kıtlığı Yaşayan 5 Havza (Harita 6.1):</strong> Marmara, Küçük Menderes, Burdur Göller, Akarçay ve Asi.'
              ]
            },
            {
              heading: '3. Su Kalitesi ve TÜİK 2024 Su Çekimi / Atık Su Verileri (s. 208–211)',
              bullets: [
                '<strong>ÇŞİDB Su Kalitesi (331 nokta):</strong> I. Sınıf (en iyi) <strong>%20</strong> · II. Sınıf (az kirlenmiş) <strong>%41</strong> · III. Sınıf (kirlenmiş) <strong>%39</strong>. Başlıca kirleticiler: evsel atık su, zirai ilaç/gübre, hayvancılık ve evsel katı atık.',
                '<strong>TÜİK 2024 Belediye Su &amp; Atık Su:</strong> <strong>20,3 milyar m³</strong> su çekildi; <strong>17,2 milyar m³</strong> atık su alıcı ortamlara deşarj edildi (Yusufeli Barajı hacminin <strong>9 katından fazla</strong>!). Dağılım: <strong>Deniz %75,9</strong>, <strong>Akarsu %19,5</strong>, diğerleri %4,6.',
                '<strong>Kişi Başı ve Kayıp-Kaçak:</strong> Günlük ortalama <strong>255 L çekim / 210 L deşarj</strong>; büyükşehir şebeke <strong>kayıp-kaçak ortalaması %42</strong>; turizm etkisiyle <strong>Muğla 383 L/gün</strong> ile 1. sıradadır.'
              ]
            }
          ],
          examTip: 'Sık karıştırılan iki oranı ayırın: Türkiye’de fiilî tatlı su tüketiminde tarım %77’dir (45 / 58,4 milyar m³); toplam su ayak izinde ise (yağmur suyu dâhil) tarım %89’dur! Kişi başı su: 1927 (8.206 m³) → 2024 (1.307 m³) → 2053 (1.192 m³).',
          turkeyExample: 'TÜİK 2024’e göre Muğla günlük 383 L/kişi tüketimle ilk sırada, büyükşehir şebeke kayıp-kaçak ortalaması %42 düzeyindedir.',
          worldExample: 'Türkiye’nin kişi başı su ayak izi (1.635 m³/yıl) dünya ortalamasının (1.243 m³/yıl) üzerindedir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 6.1 — Gezegen Sınırı, İklim ve Su Kavramları Eşleştirme',
        matchingDesc: 'Kavramı doğru tanımı veya istatistiğiyle eşleştirin.',
        matching: [
          { left: 'Kişi başı yıllık suyun 1.000–1.700 m³ olması (2024 TR: 1.307 m³)', right: 'Su Stresi' },
          { left: '2025’te yeni aşılan ve deniz pH düşüşünü ifade eden sınır', right: 'Okyanusların Asitlenmesi' },
          { left: '2025 yılında 24 Temmuz’da gerçekleşen ekolojik eşik', right: 'Dünya Limit Aşım Günü' },
          { left: 'Sıkı çevre kurallarından kaçan üretimin başka ülkeye taşınması', right: 'Kirlilik Sığınağı' },
          { left: 'Kirli suyun standartlara uyacak biçimde temizlenmesi için gereken su', right: 'Gri Su Ayak İzi' },
          { left: '2024’te %75,9’u denizlere, %19,5’i akarsulara verilen deşarj', right: 'TÜİK 2024 Atık Su (17,2 milyar m³)' }
        ],
        tfTitle: 'Etkinlik 6.2 — Afetler ve Sürdürülebilir Çevre Doğru / Yanlış',
        trueFalse: [
          { statement: '2025 değerlendirmesine göre 9 gezegen sınırının 7’sinde güvenli sınır aşılmıştır; Ozon ve Aerosol güvenli bölgededir.', answer: true, explanation: 'Doğru. Okyanusların asitlenmesi dâhil 7 sınır aşılmış durumdadır.' },
          { statement: 'Türkiye’de kişi başına düşen kullanılabilir su 1927’den 2024’e 8.206 m³’ten 1.307 m³’e gerilemiştir.', answer: true, explanation: 'Doğru. 2053 projeksiyonunda 94 mn nüfusla 1.192 m³’e düşme riski vardır.' },
          { statement: 'Türkiye 2030 için %41 emisyon azaltımı, 2053 için net sıfır hedefi açıklamış ve 2025’te İklim Kanunu’nu kabul etmiştir.', answer: true, explanation: 'Doğru. YES-TR, BIM ve ETS bu dönüşümün temel araçlarıdır.' },
          { statement: '1 kg etin dolaylı su ayak izi yaklaşık 150 litredir.', answer: false, explanation: 'Yanlış. suverimliligi.gov.tr verilerine göre 1 kg et ~15.000 litre sanal su gerektirir.' },
          { statement: 'Marmara, Küçük Menderes, Burdur Göller, Akarçay ve Asi havzaları kesin su kıtlığı yaşayan 5 havza arasındadır.', answer: true, explanation: 'Doğru. En yüksek yüzeysel akış ise Fırat-Dicle havzasındadır.' }
        ],
        structuredGrid: {
          title: 'Yapılandırılmış Grid — 9 Gezegen Sınırı (s. 183, 2025 Değerlendirmesi)',
          description: 'Resmî ders kitabı s. 183’teki 9 kutucuğa bakarak sorulan sorulara uyan tüm numaraları seçip “Kontrol Et”e tıklayınız.',
          cells: [
            { num: 1, label: 'İklim Değişikliği' },
            { num: 2, label: 'Atmosferdeki Ozon İncelmesi' },
            { num: 3, label: 'Atmosferik Aerosol Yükünün Değişimi' },
            { num: 4, label: 'Okyanusların Asitlenmesi' },
            { num: 5, label: 'Biyojeokimyasal Döngü' },
            { num: 6, label: 'Tatlı Sulardaki Değişim' },
            { num: 7, label: 'Biyosfer Bütünlüğündeki Değişiklik' },
            { num: 8, label: 'Kimyasal Kirlilik' },
            { num: 9, label: 'Arazi Kullanımındaki Değişiklik' }
          ],
          questions: [
            { prompt: 'A) 2025 değerlendirmesine göre güvenli bölgede KALAN 2 gezegen sınırı hangileridir?', answers: [2, 3], explanation: 'Atmosferdeki Ozon İncelmesi (2) ve Atmosferik Aerosol Yükünün Değişimi (3) güvenli bölgede kalmıştır.' },
            { prompt: 'B) 2025 değerlendirmesine göre güvenli sınırı AŞILMIŞ 7 süreç hangileridir?', answers: [1, 4, 5, 6, 7, 8, 9], explanation: 'İklim (1), Okyanus Asitlenmesi (4), Azot-Fosfor (5), Tatlı Su (6), Biyosfer (7), Kimyasal Kirlilik (8) ve Arazi Kullanımı (9) aşılmıştır.' },
            { prompt: 'C) CO₂/sera gazı ve azot-fosfor madde döngülerini doğrudan gösteren kutucuklar hangileridir?', answers: [1, 5], explanation: 'Sera gazları İklim Değişikliği (1), azot ve fosfor Biyojeokimyasal Döngü (5) kapsamındadır.' },
            { prompt: 'D) UV süzen tabaka ile orman/meranın kent ve sanayiye dönüşümü hangi kutucuklardır?', answers: [2, 9], explanation: 'UV filtresi Ozon İncelmesi (2), arazi dönüşümü Arazi Kullanımındaki Değişiklik (9) kutucuğudur.' }
          ]
        },
        openQuestions: [
          {
            question: '2025 Gezegen Sınırları değerlendirmesinde 2009’a göre nasıl bir değişim yaşanmıştır? Hangi 2 sınır güvenli bölgede kalmıştır?',
            modelAnswer: '2009’da 3 sınır aşılmışken 2025’te Okyanusların Asitlenmesi de dâhil 9 sınırın 7’si aşılmıştır. Güvenli bölgede kalan 2 sınır: Atmosferdeki Ozon İncelmesi ve Atmosferik Aerosol Yükünün Değişimi.'
          },
          {
            question: 'TÜİK 2024 su çekimi ve atık su deşarjı verilerini (20,3 / 17,2 milyar m³) değerlendirerek 2 tasarruf önlemi öneriniz.',
            modelAnswer: 'Çekilen 20,3 milyar m³ suyun 17,2 milyar m³’ü (%75,9 deniz, %19,5 akarsu) atık su olarak deşarj edilmektedir; şebeke kayıp-kaçak ortalaması %42’dir. Önlemler: kayıp-kaçakların azaltılması, ileri arıtma ve gri su geri kazanımı, yağmur suyu hasadı.'
          },
          {
            question: '“Kirlilik Sığınağı” ve “Dünya Limit Aşım Günü (24 Temmuz 2025)” kavramlarının iklim mücadelesindeki önemini açıklayınız.',
            modelAnswer: 'Kirlilik sığınağı, firmaların sıkı çevre kurallarından kaçıp esnek kurallı ülkelere taşınmasıyla küresel emisyonun azalmayıp yer değiştirmesidir. Limit Aşım Günü’nün 24 Temmuz’a kadar erkene çekilmesi ise yıllık ekolojik kaynağın 7. ayda tükendiğini kanıtlar.'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 6.1 — Duvar Gazetesi ve Aile Su Eylem Planı (s. 202–203, 212)',
          description: 'Su ayak izi ve iklim değişikliğine uyum grup çalışmanızın özetini kaydediniz.',
          fields: [
            { id: 'u6-ws-baslik', label: '1. Duvar Gazetesi Başlığı ve Ana Slogan', placeholder: 'Örn. 1.307 m³’ten Tasarrufa: Her Damla Geleceğimiz' },
            { id: 'u6-ws-veri', label: '2. Seçtiğim TÜİK 2024 / WWF / UNEP İstatistiği', placeholder: '140 milyar m³, 1.635 m³/kişi, %42 kayıp-kaçak, 7/9 aşıldı...' },
            { id: 'u6-ws-eylem', label: '3. Evde ve Okulda 1 Haftalık Tasarruf Eylem Adımlarım', placeholder: 'Duş kısaltma, perlatör, kırmızı et/israf dengesi...' }
          ]
        },
        performanceTask: {
          title: '6. Ünite Performans Görevi — İklim Stratejilerinin Su Kaynaklarına Etkisi Raporu (s. 213–215)',
          description: '4 grup hâlinde (İklim Koruyucuları, Dirençli Yaşam, Mavi Gezegen, İklim Elçileri) azaltım ve uyum stratejilerinin su kaynaklarına etkisini raporlaştırınız (s. 214 analitik rubrik: 4 ölçüt × 25 = 100 puan).',
          rubric: [
            { criterion: 'Bilgi Toplama (25 Puan)', excellent: '25p — TÜİK 2024, DSİ, ÇŞİDB ve IPCC verileri eksiksiz.', good: '20p — Temel veriler doğru.', needsWork: '5–15p — Veri eksik.' },
            { criterion: 'Bilgileri Düzenleme (25 Puan)', excellent: '25p — Azaltım, uyum ve su bütçesi sistemli kurgulanmış.', good: '20p — Düzen yeterli.', needsWork: '5–15p — Dağınık.' },
            { criterion: 'Çıkarım Yapma (25 Puan)', excellent: '25p — Havza riskleri ve 2053 projeksiyonu doğru yorumlanmış.', good: '20p — Ana çıkarımlar doğru.', needsWork: '5–15p — Yüzeysel.' },
            { criterion: 'Rapor Hazırlama (25 Puan)', excellent: '25p — Kaynakça, grafik ve eylem planı eksiksiz.', good: '20p — Düzenli rapor.', needsWork: '5–15p — Eksik teslim.' }
          ]
        },
        selfEval: {
          title: 'Grup Değerlendirme Formu — 7 Ölçüt (s. 215)',
          items: [
            'Yardımlaşma, dinleme ve saygı kurallarına uygun iş birliği yaptım.',
            'Araştırma ve raporlamaya etkin katıldım; zamanı verimli kullandım.',
            '2025’te 9 gezegen sınırının 7’sinin aşıldığını doğru açıklayabiliyorum.',
            'Türkiye su ayak izi (140 milyar m³) ve 2024 kişi başı su (1.307 m³) verilerini yorumlayabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Gezegen Sınırı', def: 'Holosen koşullarını korumak ve geri dönülmez ekolojik krizleri önlemek için tanımlanan 9 eşik (2025’te 7’si aşıldı).' },
        { term: 'Su Stresi / Su Kıtlığı', def: 'Falkenmark: >1.700 m³ zengini, 1.000–1.700 m³ stres (2024 TR: 1.307), 500–1.000 m³ kıtlık, <500 m³ mutlak kıtlık.' },
        { term: 'Su Ayak İzi', def: 'Arjen Hoekstra (2002) tarafından geliştirilen doğrudan ve dolaylı tatlı su kullanım ölçütü (Mavi, Yeşil, Gri).' },
        { term: 'Dünya Limit Aşım Günü', def: 'Yıllık insan tüketiminin doğanın bir yılda yenileyebildiği biyolojik kapasiteye ulaştığı tarih (2025: 24 Temmuz).' },
        { term: 'Kirlilik Sığınağı', def: 'Sıkı çevre düzenlemelerinden kaçan firmaların üretimi esnek kurallı ülkelere kaydırması.' },
        { term: 'Yeşil Beceriler', def: 'Sürdürülebilir ve düşük karbonlu toplum için gereken teknik, çevresel ve girişimcilik yeterlilikleri.' }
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
        '8 kültür bölgesi ve TİKA’nın 7 restorasyon eseriyle Türkiye’nin kültürel hinterlandını; Hollanda tarımı (129 milyar €), Almanya–Mısır sanayileşmesi (%84 vs %52 ihracat), Avustralya madenciliği (Demir %37,7 · Lityum %40,8) ve Rusya–Suudi Arabistan enerji kaynaklarını karşılaştırır.',
      keywords: ['Enerji kaynakları', 'Kültürel hinterland', 'Madencilik', 'Sanayi', 'Tarım'],
      values: ['D19. Vatanseverlik', 'D14. Saygı', 'OB5 Kültür Okuryazarlığı'],
      skills: ['SBAB7.4 Mekânları Karşılaştırma', 'KB2.3 Özetleme', 'SBAB11 Tablo-Grafik Hazırlama'],
      topics: [
        {
          id: 'u7-t1',
          code: 'COĞ.11.7.1',
          title: 'Türkiye’nin Kültürel Hinterlandı',
          in2Hour: true,
          pages: 's. 230–232',
          outcome: 'Türkiye ile kültürel açıdan güçlü ve köklü bağlara sahip olduğu yerler arasındaki etkileşimi sorgulayabilme.',
          processSteps: [
            '8 dünya büyük kültür bölgesini ve TİKA’nın 7 restorasyon eseri üzerinden gönül coğrafyasını analiz eder.',
            'TÜRKSOY, YEE, YTB ve TİKA’nın 2013–2024 dış ticaret ve turizm etkileşimindeki rolünü değerlendirir.'
          ],
          homeworkTask: 'TİKA’nın 7 restorasyon eserinden birini seçerek 5N1K kuralına uygun kısa bir haber metni yazınız.',
          sections: [
            {
              heading: '1. Dünya Kültür Bölgeleri ve TİKA’nın 7 Restorasyon Eseri (s. 228–230)',
              paragraphs: [
                'Başlarken (s. 228), Dünya’yı <strong>8 büyük kültür bölgesine</strong> ayırır (<em>Avrupa, Latin Amerika, Slav-Rus, Afrika, İslam, Çin-Doğu, Hindistan-Doğu, Pasifik</em>). Türkiye’nin kültürel hinterlandı <strong>Balkanlar, Kafkasya, Türkistan, Orta Doğu, Kuzey Afrika ve Kıbrıs (KKTC)</strong> bölgelerini kapsar.'
              ],
              bullets: [
                '<strong>TİKA’nın 7 Tarihî Eser Örneği (s. 229):</strong> <em>Gül Baba Türbesi</em> (Macaristan), <em>Sokullu Mehmet Paşa Köprüsü</em> (Bosna Hersek), <em>Merdakan Kalesi</em> (Azerbaycan), <em>Hoca Ahmet Yesevi Türbesi</em> (Kazakistan), <em>İmam-ı Azam Ebu Hanife Külliyesi</em> (Irak), <em>Ethem Bey Camisi</em> (Arnavutluk) ve <em>Keçiova Camisi</em> (Cezayir).',
                '<strong>4 Resmî Kurum (s. 232):</strong> <strong>TÜRKSOY</strong> (Türk dünyası kültür/sanat), <strong>Yunus Emre Enstitüsü</strong> (Türkçe ve kültür diplomasisi), <strong>YTB</strong> (soydaşlar ve Türkiye Bursları) ve <strong>TİKA</strong> (restorasyon ve kalkınma iş birliği).'
              ]
            },
            {
              heading: '2. 2013–2024 Dış Ticaret ve Turist Artışı (Ölçme s. 260–261)',
              table: {
                headers: ['Ülke (Bölge)', 'Dış Ticaret 2013 → 2024 (bin $)', 'Turist Sayısı 2013 → 2024'],
                rows: [
                  ['Cezayir (Afrika)', '2,83 mn → 4,35 mn', '118 bin → 324 bin'],
                  ['Bulgaristan (Balkanlar)', '4,95 mn → 7,79 mn', '1,58 mn → 2,92 mn'],
                  ['Irak (Orta Doğu)', '13,11 mn → 14,83 mn', '731 bin → 969 bin'],
                  ['Azerbaycan (Kafkasya)', '3,79 mn → 4,90 mn', '631 bin → 956 bin'],
                  ['Özbekistan (Türkistan)', '1,48 mn → 3,36 mn', '129 bin → 570 bin']
                ]
              }
            }
          ],
          examTip: 'TİKA’nın 7 restorasyon eserini ve Başçarşı (Saraybosna) örneğini kültür diplomasisi sorularında mutlaka kullanın; 5 ülkede 2013–2024 arası hem ticaret hem turist sayısı istikrarlı biçimde artmıştır.',
          turkeyExample: 'TİKA, TÜRKSOY, YEE ve YTB gönül coğrafyamızla karşılıklı kültürel, ticari ve turizm bağlarını derinleştirir.',
          worldExample: 'Saraybosna Başçarşı’daki Osmanlı mimari dokusu Balkanlar’daki ortak tarihî hafızanın yaşayan örneğidir.'
        },
        {
          id: 'u7-t2',
          code: 'COĞ.11.7.2',
          title: 'Tarımsal Üretim: Hollanda',
          in2Hour: false,
          pages: 's. 233–237',
          outcome: 'Örnek bir ülkenin tarımsal üretim özelliklerini coğrafi açıdan özetleyebilme.',
          processSteps: [
            'Hollanda’nın fiziki özelliklerini (41.543 km², polder %20, iklim) ve 4 yenilikçi tarım teknolojisini özetler.',
            '129 milyar € ihracat (%19,3 mal ihracat payı) verisini balık kılçığı diyagramıyla yorumlar.'
          ],
          homeworkTask: 'Hollanda’nın 4 yenilikçi tarım teknolojisinden ikisini seçerek Türkiye’deki uygulama potansiyelini 6–8 cümlede değerlendiriniz.',
          sections: [
            {
              heading: '1. Hollanda’nın Fiziki Yapısı ve 4 Yenilikçi Teknoloji (s. 233–236)',
              paragraphs: [
                'Yüz ölçümü <strong>41.543 km²</strong> (33.893 km² kara; rakım <strong>-6,7 m ile 321 m</strong> arası) olan Hollanda’da denizden kazanılan <strong>polder</strong> alanları ülkenin ~<strong>%20</strong>’sini oluşturur. Ilıman okyanusal iklimde yıllık ortalama sıcaklık ~11 °C, yağış ~850 mm’dir; 2025 nüfusu ~<strong>18 milyon</strong> (~530 kişi/km²).'
              ],
              bullets: [
                '<strong>4 Yenilikçi Teknoloji (s. 233):</strong> (1) <em>Akıllı Sensörler–Otomasyon</em> (robotik sağım dâhil), (2) <em>Biyoteknoloji Çalışmaları</em>, (3) <em>Topraksız (Hidroponik) Tarım</em> ve (4) <em>Dikey Tarım</em>.',
                '<strong>2024 Ekonomik Verileri (s. 235–237):</strong> ABD’den sonra dünya <strong>2.’si</strong> · Tarımsal ihracat <strong>129 milyar €</strong> / toplam mal ihracatı <strong>667 milyar €</strong> (pay <strong>%19,3</strong>) · GSYİH payı <strong>%1,7</strong> · İstihdam payı <strong>%2</strong>.',
                '<strong>Öne Çıkan Ürünler:</strong> Yılda ~<strong>14 milyar kg süt</strong>, <strong>&gt;10 milyar €</strong> et/ürünleri ihracatı, küresel çiçek ihracatının ~<strong>%40</strong>’ı; <strong>Wageningen Üniversitesi</strong> Ar-Ge ve <strong>Rotterdam/Amsterdam</strong> liman lojistiği.'
              ]
            },
            {
              heading: '2. Ölçme Karşılaştırması: Kosta Rika Tarımı (s. 261–262)',
              paragraphs: [
                'Doğal koşullara bağımlı tropikal üretim örneği olarak <strong>Kosta Rika</strong> incelenir: Kıyı ovalarında tropikal iklim ve laterit topraklarda <em>muz, ananas, şeker kamışı</em> (monokültür plantasyon); iç yüksek alanlarda ılıman iklim ve mineralce zengin volkanik topraklarda <em>kahve ve sebze</em> yetişir.'
              ]
            }
          ],
          examTip: 'Hollanda 2024 verisi: 129 milyar € tarım ihracatı (toplam mal ihracatının %19,3’ü), yalnızca %1,7 GSYİH ve %2 istihdam payıyla dev katma değer!',
          turkeyExample: 'Türkiye geniş güneşlenme ve jeotermal potansiyeliyle akıllı seracılıkta Hollanda modelini verimli biçimde uyarlayabilir.',
          worldExample: 'Kosta Rika’da kıyı plantasyonlarıyla iç yüksek volkanik kahve alanlarının farkı doğal koşullara bağımlılığı gösterir.'
        },
        {
          id: 'u7-t3',
          code: 'COĞ.11.7.3',
          title: 'Sanayileşme Süreci: Almanya ve Mısır',
          in2Hour: false,
          pages: 's. 238–245',
          outcome: 'Örnek ülkelerin sanayileşme süreçlerini coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Almanya ve Mısır’ın fiziki, demografik, ulaşım kanalları ve sanayi paylarını (Grafik 7.3–7.4) karşılaştırır.',
            '10 ortak faktör üzerinden benzerlik ve farklılıklarını tablo hâlinde sentezler.'
          ],
          homeworkTask: 'Almanya’daki Kiel / Ren–Main–Tuna kanalları ile Mısır’daki Süveyş Kanalı’nın sanayi lojistiğine etkilerini 5 maddede karşılaştırınız.',
          sections: [
            {
              heading: '1. Almanya vs. Mısır Sanayileşme Verileri (s. 238–245)',
              table: {
                headers: ['Karşılaştırma Ölçütü', 'Almanya (Yüksek Teknoloji)', 'Mısır (Gelişmekte Olan)'],
                rows: [
                  ['Alan &amp; Nüfus (2025)', '~357 bin km² · ~84 mn (AB 1.’si) · Kentleşme %78 · Yaşlı nüfus', '~1 mn km² (Sina Asya’da) · &gt;108–110 mn · Kentleşme %44 · Genç nüfus &amp; beyin göçü'],
                  ['İklim &amp; Su Yolları', '8–10 °C, 700–800 mm · Kiel Kanalı, Ren–Main–Tuna Kanalı, Hamburg Limanı', 'Kuzey 100–200 mm / güney &lt;20 mm çöl · Nil, İskenderiye, Port Said, Süveyş Kanalı (~20 bin gemi/yıl)'],
                  ['Tarihsel Süreç', '1870’ler birlik/demir yolu &amp; Ruhr kömürü · 1960 işçi göçü · 1990+ yapay zekâ/otomasyon', '19. yy pamuk · 1952 devlet yatırımları · 1970 açılım · 1990 serbest piyasa reformları'],
                  ['Sanayi Payları (Grafik 7.3–7.4)', 'GSYİH %18 · İhracat %84 · İstihdam %27', 'GSYİH %14 · İhracat %52 · İstihdam %29'],
                  ['Sektörler &amp; Eğitim', 'Otomotiv, makine, kimya, elektronik · Güçlü mesleki eğitim ve Ar-Ge', 'Tekstil, gıda, inşaat malzemeleri, kimya · Ar-Ge ve mesleki eğitim geliştirilmeli']
                ]
              }
            }
          ],
          examTip: 'Sayısal grafik karşılaştırmasını unutmayın: Sanayi ihracat payı Almanya’da %84 iken Mısır’da %52’dir! Ulaşım anahtarları: Almanya = Kiel Kanalı & Ren–Main–Tuna; Mısır = Süveyş Kanalı (~20 bin gemi/yıl).',
          turkeyExample: 'Türkiye Avrupa tedarik zincirinde Almanya’yla güçlü iş birliği yürütürken Mısır’da da tekstil ve OSB yatırımlarıyla öne çıkar.',
          worldExample: 'İç su yolları ve stratejik kanallar sanayi üretim maliyetlerini ve küresel pazara erişimi doğrudan belirler.'
        },
        {
          id: 'u7-t4',
          code: 'COĞ.11.7.4',
          title: 'Madencilik Faaliyetleri: Avustralya',
          in2Hour: false,
          pages: 's. 246–249',
          outcome: 'Örnek bir ülkede yürütülen madencilik faaliyetleriyle ilgili tablo, grafik, şekil ve/veya diyagram hazırlayabilme.',
          processSteps: [
            'Avustralya’nın 13 maden dağılışı, tarihsel süreci (kömür→altın→otonom) ve kesin 2024 üretim/ihracat grafiklerini inceler.',
            'Pasta/sütun grafik ve Kanada 2015–2024 maden dış ticaret tablosu üzerinden yorum yapar.'
          ],
          homeworkTask: 'Aşağıdaki kesin Demir (%37,7) ve Lityum (%40,8) yüzdelerini kullanarak defterinize bir sütun grafiği çizip yorumlayınız.',
          sections: [
            {
              heading: '1. Avustralya: Fiziki Yapı, Tarihçe ve 2024 Ekonomik Veriler (s. 246–249)',
              paragraphs: [
                'Yüz ölçümü ~<strong>7,7 milyon km²</strong> (dünyada 6.) ve 2025 nüfusu ~<strong>27,5 milyon</strong> (~3,5 kişi/km²) olan Avustralya, 18. yy sonunda Yeni Güney Galler kömürüyle, 19. yy ortasında altın göçleriyle (nüfusun ~2 katına çıkması) madencilikte büyümüştür. Bugün açık ocak, uzaktan kumanda, otonom araçlar, yapay zekâ ve rehabilitasyon teknikleri uygulanır.',
                '<strong>2024 Ekonomi Verileri:</strong> Madencilik GSYİH payı ~<strong>%14</strong>, doğrudan istihdam ~<strong>%2</strong>; maden+enerji ihracat geliri <strong>&gt;600 milyar AUD</strong> (enerji dışı maden <strong>&gt;230 milyar AUD</strong>).'
              ],
              table: {
                headers: ['Maden (Grafik 7.5 &amp; 7.6)', 'Küresel Üretim Yüzdeleri (Kesin Kitap Verileri)'],
                rows: [
                  ['Demir Cevheri (Dünya 1.’si)', 'Avustralya %37,7 · Brezilya %17,5 · Çin %12,2 · Hindistan %10,9 · Rusya %3,4 · Diğer %18,3'],
                  ['Lityum (Dünya 1.’si)', 'Avustralya %40,8 · Şili %22,6 · Çin %21,3 · Zimbabve %6,8 · Arjantin %3,7 · Diğer %4,8']
                ]
              },
              bullets: [
                '<strong>Ölçme Örneği — Kanada Maden Ticareti (s. 265):</strong> 2015→2024 arası maden ihracatı <strong>91,9 → 153,3 milyar $</strong>, ithalatı <strong>83,2 → 125,7 milyar $</strong>, toplam ihracat <strong>481,4 → 721,1 milyar $</strong>.'
              ]
            }
          ],
          examTip: 'Kesin yüzdeleri kaydedin: Avustralya LİTYUM %40,8 (Şili %22,6, Çin %21,3) ve DEMİR %37,7 (Brezilya %17,5, Çin %12,2)!',
          turkeyExample: 'Otonom güvenli madencilik ve maden sonrası doğa rehabilitasyonu Türkiye madencilik politikaları için de önceliklidir.',
          worldExample: 'Kanada’nın 2015–2024 maden ihracat fazlası gelişmiş ülkelerde madenciliğin sürdürülebilir ekonomik ağırlığını gösterir.'
        },
        {
          id: 'u7-t5',
          code: 'COĞ.11.7.5',
          title: 'Enerji Kaynakları: Rusya ve Suudi Arabistan',
          in2Hour: false,
          pages: 's. 250–256, 264',
          outcome: 'Örnek ülkelerin enerji kaynaklarını coğrafi açıdan karşılaştırabilme.',
          processSteps: [
            'Rusya ve Suudi Arabistan’ın coğrafi özelliklerini, 2024 rezerv/üretim değerlerini ve elektrik dağılımlarını (s. 264) karşılaştırır.',
            '4 boyutta (ekonomik, sosyal, jeopolitik, çevresel) etkilerini tablo üzerinde sentezler.'
          ],
          homeworkTask: 'Rusya (%62 fosil / %19 yenilenebilir / %19 nükleer) ve Suudi Arabistan (%99 fosil / %1 yenilenebilir) elektrik üretim grafiklerini çizerek karşılaştırınız.',
          sections: [
            {
              heading: '1. Rusya vs. Suudi Arabistan 2024 Enerji Karşılaştırması (s. 250–256, 264)',
              table: {
                headers: ['Ölçüt', 'Rusya (~17 mn km² · ~146 mn)', 'Suudi Arabistan (~2,15 mn km² · ~35 mn)'],
                rows: [
                  ['Coğrafya &amp; Ulaşım', '%23 Avrupa/%77 Asya, Tayga (%20 dünya ormanı), Baykal (%20 sıvı tatlı su), Trans Sibirya (~9.289 km), Volga–Don', 'Çöl iklimi (&lt;200 mm), sürekli akarsu yok, deniz suyu arıtma, %45 yabancı nüfus, Riyad–Cidde–Dammam demir yolu'],
                  ['Petrol (2024)', 'İlk 3’te · ~526 mn ton', 'Rezervde ~%17 (2.), üretimde 2., ihracatta 1. · ~542 mn ton (%75 Asya’ya, doğu-batı boru hattı)'],
                  ['Doğal Gaz (2024)', 'Rezervde %22 ile dünya 1.’si · ~640 milyar m³', 'Rezervde 6. · ~120 milyar m³ (kendi kendine yeterli)'],
                  ['Kömür &amp; Nükleer', 'Kömür rezervde 2. (~427 mn ton) · Nükleerde 4. üretici', 'Kömür ve nükleer santral yok'],
                  ['Elektrik Üretimi (s. 264)', 'DG %46 · Nükleer %19 · HES %18 · Kömür %15 · Petrol %1 · Diğer Yen. %1 (Fosil %62)', 'DG %62 · Petrol %37 · Yenilenebilir %1 (Fosil %99 · Vizyon 2030 hedefi %50 yenilenebilir)'],
                  ['Ekonomik Etki (s. 255)', 'GSYİH ~%20 · İhracat ~%60 · İstihdam ~1,5 mn (%2)', 'GSYİH ~%22 · İhracat ~%80 · İstihdam ~240 bin (%2,3)']
                ]
              }
            }
          ],
          examTip: 'Her iki ülkede de elektrik üretiminde DOĞAL GAZ 1. sıradadır (Rusya %46, S. Arabistan %62)! Ancak Rusya’nın fosil payı %62 iken (Nükleer %19, HES %18), Suudi Arabistan’ın %99’dur (Vizyon 2030 hedefi: %50 yenilenebilir).',
          turkeyExample: 'Türkiye Rusya’dan doğal gaz boru hatlarıyla yararlanırken Akkuyu NGS ve yerli yenilenebilir hamlelerle kaynak çeşitliliğini artırmaktadır.',
          worldExample: 'Suudi Arabistan doğu–batı boru hattıyla Hürmüz Boğazı bağımlılığını azaltırken ham petrol ihracatının %75’ini Asya’ya yöneltmektedir.'
        }
      ],
      activities: {
        matchingTitle: 'Etkinlik 7.1 — TİKA, Kurumlar ve Örnek Ülkeler Eşleştirme',
        matchingDesc: 'Sol sütundaki kurum veya ülkeyi doğru verisiyle eşleştirin.',
        matching: [
          { left: 'Gül Baba Türbesi, Keçiova Camisi, Hoca Ahmet Yesevi', right: 'TİKA’nın 7 restorasyon eseri örnekleri' },
          { left: 'Hollanda (2024 tarım ihracatı)', right: '129 milyar € (%19,3 mal ihracat payı)' },
          { left: 'Almanya vs Mısır (sanayi ihracat payları)', right: 'Almanya %84 · Mısır %52' },
          { left: 'Avustralya (lityum ve demir üretim payları)', right: 'Lityum %40,8 · Demir %37,7' },
          { left: 'Rusya (doğal gaz rezervi ve elektrik)', right: '%22 dünya 1.’si · %46 DG / %19 nükleer / %18 HES' },
          { left: 'Suudi Arabistan (Vizyon 2030 hedefi)', right: 'Elektrikte %1’den %50 yenilenebilire çıkış' }
        ],
        tfTitle: 'Etkinlik 7.2 — Bölgeler, Ülkeler ve Küresel Bağlantılar Doğru / Yanlış',
        trueFalse: [
          { statement: 'Hollanda 2024 yılında 129 milyar € tarım ihracatıyla ABD’den sonra dünyada 2. sıradadır.', answer: true, explanation: 'Doğru. Toplam 667 milyar € mal ihracatının %19,3’ünü tarım oluşturur.' },
          { statement: 'Almanya’da sanayinin ihracat payı %52, Mısır’da ise %84’tür.', answer: false, explanation: 'Yanlış. Tam tersidir: Almanya %84, Mısır %52.' },
          { statement: 'Avustralya dünya lityum üretiminin %40,8’ini, demir cevheri üretiminin %37,7’sini karşılamaktadır.', answer: true, explanation: 'Doğru. Her iki madende de dünya lideridir.' },
          { statement: 'Suudi Arabistan’da elektrik üretiminin %99’u fosil yakıtlardan (doğal gaz %62, petrol %37) sağlanmaktadır.', answer: true, explanation: 'Doğru. Vizyon 2030 ile yenilenebilir payı %50’ye çıkarılmaya çalışılmaktadır.' },
          { statement: 'Rusya’da elektrik üretiminde nükleer ve hidroelektrik hiç kullanılmaz.', answer: false, explanation: 'Yanlış. Rusya’da elektriğin %19’u nükleer, %18’i hidroelektrik kaynaklıdır.' }
        ],
        openQuestions: [
          {
            question: 'Rusya ve Suudi Arabistan’ın elektrik üretim kaynak dağılımlarını (s. 264) karşılaştırarak doğal gazın ilk sırada olma nedenlerini açıklayınız.',
            modelAnswer: 'Rusya: %46 DG, %19 nükleer, %18 HES, %15 kömür, %1 petrol, %1 diğer yenilenebilir (fosil %62). S. Arabistan: %62 DG, %37 petrol, %1 yenilenebilir (fosil %99). Her iki ülkede zengin rezerv, yüksek verim, petrole/kömüre göre daha düşük emisyon ve petrolü ihracata ayırma stratejisi doğal gazı 1. sıraya taşır.'
          },
          {
            question: 'Hollanda’nın 41.543 km² yüz ölçümüyle 129 milyar € tarım ihracatı yapmasını sağlayan 4 yenilikçi teknolojiyi ve coğrafi temeli özetleyiniz.',
            modelAnswer: 'Akıllı sensörler–otomasyon, biyoteknoloji, topraksız (hidroponik) tarım ve dikey tarım; polder alanları (%20), ılıman okyanusal iklim, Wageningen Ar-Ge ve Rotterdam/Amsterdam liman lojistiği.'
          },
          {
            question: 'Almanya ve Mısır’ın sanayi istatistiklerini (GSYİH, ihracat, istihdam) ve stratejik su yollarını karşılaştırınız.',
            modelAnswer: 'Almanya: GSYİH %18, ihracat %84, istihdam %27 (Kiel Kanalı, Ren–Main–Tuna, Hamburg). Mısır: GSYİH %14, ihracat %52, istihdam %29 (Süveyş Kanalı ~20 bin gemi/yıl, İskenderiye, Port Said).'
          }
        ],
        worksheet: {
          title: 'Çalışma Yaprağı 7.1 — Kültürel Hinterland ve Enerji Karşılaştırması (s. 232, 245, 256)',
          description: 'Ünite boyunca incelediğiniz iki ülke çiftini veya TİKA çalışmasını özetleyiniz.',
          fields: [
            { id: 'u7-ws-rusya', label: '1. Rusya Enerji Profili (Kaynak Çeşitliliği &amp; Elektrik %)', placeholder: 'DG %22 rezerv 1., petrol 526 mn t, elektrik %46 DG / %19 nükleer / %18 HES...' },
            { id: 'u7-ws-suudi', label: '2. Suudi Arabistan Enerji Profili &amp; Vizyon 2030', placeholder: 'Petrol ihracat 1. (%75 Asya), elektrik %62 DG / %37 petrol / %1 yen. → %50...' },
            { id: 'u7-ws-ders', label: '3. Türkiye İçin Kültürel Hinterland &amp; Ekonomi Çıkarımım', placeholder: 'TİKA/YEE/TÜRKSOY/YTB ile 2013–2024 ticaret ve turizm artışı...' }
          ]
        },
        performanceTask: {
          title: '7. Ünite Performans Görevi — TİKA Kültürel Hinterland Haber Metni (s. 257–259)',
          description: 'TİKA’nın kültürel hinterlanttaki bir ülkede yürüttüğü faaliyetleri görselli ve kaynakçalı bir haber metnine dönüştürüp sununuz (s. 258–259 analitik rubrik: 5 ölçüt × 20 = 100 puan).',
          rubric: [
            { criterion: 'Bilgi Toplama (20 Puan)', excellent: '20p — Gerçek TİKA projesi güvenilir kaynaklarla araştırılmış.', good: '15p — Temel proje bilgileri doğru.', needsWork: '5–10p — Veri yüzeysel.' },
            { criterion: 'Bilgileri Düzenleme ve Görselleştirme (20 Puan)', excellent: '20p — 5N1K haber düzeni, harita ve kaynakça eksiksiz.', good: '15p — Düzen uygun.', needsWork: '5–10p — Eksik düzen.' },
            { criterion: 'İlişki Kurma (20 Puan)', excellent: '20p — Kültürel bağ, ticaret ve turizm etkisi güçlü kurulmuş.', good: '15p — Temel ilişki var.', needsWork: '5–10p — İlişki zayıf.' },
            { criterion: 'Sonuç Çıkarma (20 Puan)', excellent: '20p — Bölgesel iş birliği için özgün çıkarım.', good: '15p — Genel sonuç.', needsWork: '5–10p — Sonuç yok.' },
            { criterion: 'Sunum Yapma (20 Puan)', excellent: '20p — Etkileyici basın açıklaması sunumu.', good: '15p — Anlaşılır sunum.', needsWork: '5–10p — Hazırlıksız.' }
          ]
        },
        selfEval: {
          title: 'Öz Değerlendirme ve Kontrol Listesi — 7. Ünite (s. 249, 259)',
          items: [
            'TİKA’nın 7 restorasyon eserini ve 4 kültür kurumunu doğru ayırt edebiliyorum.',
            'Hollanda’nın 129 milyar € ihracatını 4 yenilikçi tarım teknolojisiyle açıklayabiliyorum.',
            'Almanya (%84) ile Mısır (%52) sanayi ihracat ve ulaşım farklarını karşılaştırabiliyorum.',
            'Avustralya (demir %37,7, lityum %40,8) ile Rusya–Suudi Arabistan elektrik grafiklerini yorumlayabiliyorum.'
          ]
        }
      },
      glossary: [
        { term: 'Kültürel Hinterland', def: 'Bir merkezin siyasi sınırları ötesinde tarih, dil, inanç ve kültür bağlarıyla etkileşimde bulunduğu bölge.' },
        { term: 'TİKA', def: 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı; kültürel hinterlantta restorasyon ve kalkınma projeleri yürütür.' },
        { term: 'TÜRKSOY', def: 'Uluslararası Türk Kültürü Teşkilatı; ortak Türk dünyası kültür ve sanat çalışmalarını koordine eder.' },
        { term: 'Polder', def: 'Hollanda’da denizden setlerle kazanılıp kurutularak tarıma açılan düz ve verimli araziler (~%20 pay).' },
        { term: 'Süveyş Kanalı', def: 'Akdeniz ile Kızıldeniz’i bağlayan, yılda ortalama ~20 bin geminin geçtiği stratejik su yolu.' },
        { term: 'Vizyon 2030', def: 'Suudi Arabistan’ın ekonomisini petrolden çeşitlendirme ve elektrikte %50 yenilenebilire ulaşma stratejisi.' }
      ]
    }
  );
})();
