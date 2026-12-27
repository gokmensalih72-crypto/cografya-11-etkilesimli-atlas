(function () {
  window.COG11 = window.COG11 || {};

  // 70 Çoktan Seçmeli Soru (Her Ünite İçin 10 Özgün MEB Maarif / ÖSYM Tarzı Soru)
  window.COG11.MCQ_BANK = [
    // ==================== ÜNİTE 1 (10 Soru) ====================
    {
      id: 'q1-1', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Temel',
      stem: 'Aşağıdaki ilkelerden hangisi coğrafya bilimini diğer bilim dallarından ayıran ve mekânsal sorunların yeryüzünde nerede yoğunlaştığını haritalayarak ortaya koyan temel ilkedir?',
      options: ['Kronoloji ilkesi', 'Dağılış ilkesi', 'Deneycilik ilkesi', 'Tekillik ilkesi', 'Süreksizlik ilkesi'],
      correct: 1,
      explanation: 'Dağılış ilkesi (nerede?) coğrafyaya özgüdür; mekânsal sorunların yoğunlaştığı sahaları harita üzerinde somutlaştırır.'
    },
    {
      id: 'q1-2', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Temel',
      stem: 'Bir kentte dere yataklarının kapatılarak yerleşime açılması sonucu sağanak yağışlarda sık sık sel ve taşkınlar yaşanmaktadır. Bu mekânsal sorunun çözümünde öncelikle coğrafyanın hangi alt dalından yararlanılmalıdır?',
      options: ['Biyocoğrafya', 'Hidrografya', 'Siyasi Coğrafya', 'Turizm Coğrafyası', 'Nüfus Coğrafyası'],
      correct: 1,
      explanation: 'Akarsu yatakları, havza yönetimi ve taşkın analizleri Hidrografya (sular coğrafyası) uzmanlık alanına girer.'
    },
    {
      id: 'q1-3', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Orta',
      stem: 'Bursa Ovası ve Çukurova gibi verimli alüvyal ovalarda sanayi ve konut alanlarının hızla genişlemesi aşağıdaki mekânsal sorunlardan hangisine doğrudan örnektir?',
      options: ['Arazinin yetenek sınıfına aykırı (yanlış) kullanımı', 'Buzul aşındırmasının hızlanması', 'Volkanik faaliyetlerin artması', 'Kıyı şeridinde gelgit genliğinin büyümesi', 'Yer altı maden rezervlerinin artması'],
      correct: 0,
      explanation: 'I. sınıf alüvyal tarım topraklarının sanayi ve yerleşmeye açılması arazi yetenek sınıflandırmasına aykırı yanlış arazi kullanımıdır.'
    },
    {
      id: 'q1-4', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Orta',
      stem: 'Bir akarsuyun yukarı çığırında arıtmasız çalışan bir maden işletmesinin atıkları, 150 km aşağıdaki delta ovasında tarım verimini ve balıkçılığı olumsuz etkilemiştir. Bu durum coğrafyanın hangi ilkesiyle en iyi açıklanır?',
      options: ['Bağlantı (Karşılıklı İlgi) ilkesi', 'Yalnızca matematiksel konum', 'Jeolojik zamanlar ilkesi', 'Ölçek büyütme ilkesi', 'Yerel izolelik ilkesi'],
      correct: 0,
      explanation: 'Bir mekândaki olayın başka bir mekândaki doğal ve beşerî unsurları etkilemesi Bağlantı (Karşılıklı İlgi) ilkesinin göstergesidir.'
    },
    {
      id: 'q1-5', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Orta',
      stem: 'Yoğun betonlaşma ve yeşil alan yetersizliği nedeniyle büyük şehir merkezlerinin çevre kırsala göre gece saatlerinde 3–5 °C daha sıcak olması (kentsel ısı adası) aşağıdaki alt dallardan hangisiyle doğrudan incelenir?',
      options: ['Jeomorfoloji', 'Klimatoloji', 'Kartografya', 'Toprak Coğrafyası', 'Ulaşım Coğrafyası'],
      correct: 1,
      explanation: 'Şehir içi sıcaklık dağılışı, rüzgâr koridorları ve kentsel ısı adası Klimatoloji (iklim bilimi) kapsamındadır.'
    },
    {
      id: 'q1-6', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'İleri',
      stem: 'Mekânsal sorunların çözümünde coğrafya biliminin yaklaşımıyla ilgili aşağıdakilerden hangisi YANLIŞTIR?',
      options: [
        'Doğal ve beşerî faktörleri birlikte ve bütüncül değerlendirir.',
        'Sorunların çözümünde jeoloji, şehir planlama ve çevre mühendisliği gibi bilimlerle iş birliği yapar.',
        'Yalnızca geçmişte yaşanmış sorunları kaydeder; geleceğe yönelik risk öngörüsü yapmaz.',
        'Harita, uydu görüntüsü ve saha gözlemi gibi bilimsel araçlar kullanır.',
        'Sürdürülebilir arazi kullanım politikaları geliştirilmesine katkı sağlar.'
      ],
      correct: 2,
      explanation: 'Coğrafya yalnızca geçmişi değil, mekânsal modelleme ve risk haritalarıyla gelecekte oluşabilecek sorunları da öngörür.'
    },
    {
      id: 'q1-7', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Temel',
      stem: 'Dik ve killi yamaçlarda kara yolu yarması açıldıktan sonra heyelanların artması, hangi coğrafya uzmanlık alanının ön etüt çalışmasının eksik yapıldığını gösterir?',
      options: ['Jeomorfoloji', 'Kültür Coğrafyası', 'Turizm Coğrafyası', 'Siyasi Coğrafya', 'Tarihî Coğrafya'],
      correct: 0,
      explanation: 'Eğim, yamaç dengesi, kayaç yapısı ve kütle hareketleri Jeomorfoloji (yer şekilleri bilimi) kapsamındadır.'
    },
    {
      id: 'q1-8', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Orta',
      stem: 'Bir sanayi tesisinin hâkim rüzgâr yönü dikkate alınmadan kentin rüzgâr üstü tarafına kurulması, kentin tamamında hava kirliliğine yol açmıştır. Bu planlama hatasında hangi iki alt dalın verileri ihmal edilmiştir?',
      options: [
        'Klimatoloji ve Ekonomik Coğrafya',
        'Hidrografya ve Biyocoğrafya',
        'Kültür Coğrafyası ve Siyasi Coğrafya',
        'Toprak Coğrafyası ve Tarihî Coğrafya',
        'Jeomorfoloji ve Turizm Coğrafyası'
      ],
      correct: 0,
      explanation: 'Hâkim rüzgâr yönü Klimatoloji, sanayi yer seçimi ise Ekonomik Coğrafya kapsamındadır.'
    },
    {
      id: 'q1-9', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'İleri',
      stem: 'I. Sorunun görüldüğü alanların haritalanması\nII. Doğal ve beşerî nedenlerin araştırılması\nIII. Sorunun çevre ekosistemlerle ilişkisinin kurulması\nYukarıdaki aşamalar coğrafyanın sırasıyla hangi temel ilkelerine karşılık gelir?',
      options: [
        'Dağılış – Nedensellik – Bağlantı',
        'Bağlantı – Dağılış – Nedensellik',
        'Nedensellik – Bağlantı – Dağılış',
        'Dağılış – Bağlantı – Nedensellik',
        'Nedensellik – Dağılış – Bağlantı'
      ],
      correct: 0,
      explanation: 'Haritalama = Dağılış, neden-sonuç = Nedensellik, çevreyle karşılıklı ilişki = Bağlantı ilkesidir.'
    },
    {
      id: 'q1-10', unitId: 'unite-1', outcome: 'COĞ.11.1.1', difficulty: 'Orta',
      stem: 'Aşağıdakilerden hangisi mekânsal sorunların çözümünde bireysel ve toplumsal "sorumlu karar verme" örneğidir?',
      options: [
        'Dere yatağındaki ucuz arsalara ruhsatsız ev yapmak',
        'Mevsimlik tarım arazilerini imara açmak',
        'Arazi yetenek haritalarına uyarak tarım ovalarını "Büyük Ova Koruma Alanı" ilan etmek',
        'Fabrika atıklarını doğrudan akarsuya deşarj etmek',
        'Kent merkezindeki tüm parkları otoparka çevirmek'
      ],
      correct: 2,
      explanation: 'Verimli tarım ovalarını yasal koruma altına almak sürdürülebilir ve bilimsel bir mekânsal karardır.'
    },

    // ==================== ÜNİTE 2 (10 Soru) ====================
    {
      id: 'q2-1', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Temel',
      stem: 'Web tabanlı CBS (Web GIS) uygulamalarını geleneksel masaüstü CBS yazılımlarından ayıran en temel özellik aşağıdakilerden hangisidir?',
      options: [
        'Yalnızca siyah-beyaz harita üretebilmesi',
        'Bulut bilişim ve internet tarayıcısı üzerinden kurulum gerektirmeden her cihazdan erişilebilmesi',
        'Öz nitelik tablosu içermemesi',
        'Sadece nokta verileriyle çalışabilmesi',
        'Verilerin hiçbir zaman güncellenememesi'
      ],
      correct: 1,
      explanation: 'Web CBS bulut altyapısıyla tarayıcı üzerinden bilgisayar, telefon ve akıllı tahtalarda anlık erişim ve paylaşım sunar.'
    },
    {
      id: 'q2-2', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Temel',
      stem: 'Web tabanlı CBS haritasında "Kızılırmak Nehri, TANAP Doğal Gaz Boru Hattı ve Ankara–İstanbul Hızlı Tren Hattı" aşağıdaki vektör detay türlerinden hangisiyle gösterilir?',
      options: ['Nokta (Point)', 'Çizgi (Line)', 'Alan (Poligon)', 'Raster piksel', 'Öz nitelik başlığı'],
      correct: 1,
      explanation: 'Akarsular, boru hatları, kara ve demir yolları uzunluk özelliği taşıyan Çizgi (Line) detaylarıdır.'
    },
    {
      id: 'q2-3', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Temel',
      stem: 'Bir Web CBS haritasında Türkiye’nin 81 ilinin sınırları ve yüz ölçümleri hangi coğrafi detay türüyle temsil edilir?',
      options: ['Nokta', 'Çizgi', 'Alan (Poligon)', 'Sembol etiketi', 'Ölçek çubuğu'],
      correct: 2,
      explanation: 'Kapalı bir sınırla alan (yüz ölçümü) oluşturan il sınırları, göller ve ormanlar Alan (Poligon) detayıdır.'
    },
    {
      id: 'q2-4', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Orta',
      stem: 'Web CBS’de bir ilin harita üzerindeki konumu "mekânsal veri" iken, o ilin nüfusu, kişi başı geliri ve yıllık yağış ortalaması hangi bileşende saklanır?',
      options: ['Kuzey oku', 'Öz nitelik tablosu', 'Projeksiyon ağı', 'Çizik ölçek', 'Harita çerçevesi'],
      correct: 1,
      explanation: 'Coğrafi detaylara ait sayısal ve sözel tüm özellikler Öz Nitelik Tablosu (Attribute Table) içinde tutulur.'
    },
    {
      id: 'q2-5', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Orta',
      stem: 'Bir öğrenci Web CBS uygulamasında "Nüfusu 2 milyondan fazla ve yıllık yağışı 700 mm’nin üzerinde olan illeri göster" komutunu uygulamıştır. Öğrencinin yaptığı işlem aşağıdakilerden hangisidir?',
      options: ['Genelleme', 'Sorgulama', 'Projeksiyon dönüşümü', 'Yükseklik profili', 'İzohips çizimi'],
      correct: 1,
      explanation: 'Öz nitelik tablosundaki ölçütlere göre belirli detayları filtreleyip seçme işlemine Sorgulama denir.'
    },
    {
      id: 'q2-6', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Orta',
      stem: 'Harita ölçeği küçüldükçe (ör. 1/25.000’den 1/1.000.000’a geçildikçe) haritanın karmaşıklaşıp okunmaz hâle gelmesini önlemek için küçük detayların sadeleştirilmesine ne ad verilir?',
      options: ['Katman bindirme', 'Kartografik genelleme', 'Bulut eşitleme', 'Veri girişi', 'Koordinatlama'],
      correct: 1,
      explanation: 'Ölçek küçüldükçe kıyı girintilerinin yumuşatılması ve küçük yerleşmelerin elenmesi Genelleme işlemidir.'
    },
    {
      id: 'q2-7', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Orta',
      stem: 'Aşağıdakilerden hangisi Türkiye’de Web CBS uygulamaları için güvenilir mekânsal ve istatistiksel veri sağlayan resmî platformlardan biri DEĞİLDİR?',
      options: [
        'Türkiye Ulusal Coğrafi Bilgi Sistemi (TUCBS)',
        'Türkiye İstatistik Kurumu (TÜİK)',
        'Meteoroloji Genel Müdürlüğü (MGM)',
        'Ulusal Akıllı Şehir Açık Veri Platformu',
        'Kaynağı belirsiz sosyal medya anket sayfaları'
      ],
      correct: 4,
      explanation: 'Web CBS analizlerinde TUCBS, TÜİK, MGM, AFAD gibi doğrulanmış resmî açık veri portalları kullanılmalıdır.'
    },
    {
      id: 'q2-8', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'İleri',
      stem: 'Bir belediye, salgın hastalık takibi için Web CBS haritası oluştururken hastaların açık ev adreslerini ve kimlik bilgilerini herkesin görebileceği haritada nokta olarak paylaşmıştır. Bu uygulamada hangi temel değer ihlal edilmiştir?',
      options: ['Estetik', 'Mahremiyet (Kişisel veri gizliliği)', 'Genelleme', 'Semboloji', 'Ölçek uyumu'],
      correct: 1,
      explanation: 'Mekânsal veriler kişisel mahremiyet içerir; açık haritalarda bireysel adresler değil, anonimleştirilmiş mahalle/ilçe verileri paylaşılmalıdır.'
    },
    {
      id: 'q2-9', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'Orta',
      stem: 'Yeni bir okul yeri belirlemek isteyen plancı Web CBS’de "Nüfus yoğunluğu", "Deprem fay hatları" ve "Mevcut okulların konumu" verilerini aynı harita üzerinde üst üste açmıştır. Bu işlem CBS’nin hangi temel yapısından yararlanır?',
      options: ['Katman (Layer) yapısı', 'Yalnızca metin editörü', 'Kâğıt projeksiyonu', 'Renk tersleme', 'Manuel pusula'],
      correct: 0,
      explanation: 'Farklı temalardaki verilerin şeffaf düzlemler hâlinde üst üste çakıştırılması Katman (Layer) mantığına dayanır.'
    },
    {
      id: 'q2-10', unitId: 'unite-2', outcome: 'COĞ.11.2.1', difficulty: 'İleri',
      stem: 'Web tabanlı CBS ile harita uygulamasının 4 aşaması doğru sırayla aşağıdakilerden hangisidir?',
      options: [
        'Harita okuma → Harita çözümleme → Haritadan çıkarım yapma → Harita oluşturma',
        'Harita oluşturma → Genelleme → Harita okuma → Veri silme',
        'Sadece çıktı alma → Boyama → Ezberleme → Paylaşma',
        'Çıkarım yapma → Harita okuma → Sembol silme → Sorgulama',
        'Harita çözümleme → Veri gizleme → Harita okuma → Baskı'
      ],
      correct: 0,
      explanation: 'MEB COĞ.11.2.1 öğrenme çıktısı tam olarak: Harita okuma → Çözümleme → Çıkarım yapma → Harita oluşturma sırasını izler.'
    },

    // ==================== ÜNİTE 3 (10 Soru) ====================
    {
      id: 'q3-1', unitId: 'unite-3', outcome: 'COĞ.11.3.1', difficulty: 'Temel',
      stem: 'Yeryüzündeki toplam su varlığının yaklaşık %2,5’i tatlı sudur. Bu tatlı su kaynağının en büyük bölümü (%68,7) aşağıdakilerden hangisinde bulunmaktadır?',
      options: ['Akarsularda', 'Tatlı su göllerinde', 'Buzullarda ve kalıcı karlarda', 'Atmosferdeki su buharında', 'Bataklıklarda'],
      correct: 2,
      explanation: 'Tatlı suyun %68,7’si kutup ve dağ buzullarında, %30,1’i yer altı sularında, yalnızca %1,2’si yüzey tatlı sularındadır.'
    },
    {
      id: 'q3-2', unitId: 'unite-3', outcome: 'COĞ.11.3.1', difficulty: 'Temel',
      stem: 'Aşağıdaki Türkiye göllerinden hangisi kimyasal özelliği bakımından "sodalı" su yapısına sahip olup Türkiye’nin en büyük gölüdür?',
      options: ['Beyşehir Gölü', 'Tuz Gölü', 'Van Gölü', 'Sapanca Gölü', 'Eğirdir Gölü'],
      correct: 2,
      explanation: 'Van Gölü kapalı havzada yer alan sodalı bir volkanik set/tektonik göldür ve Türkiye’nin en büyük gölüdür.'
    },
    {
      id: 'q3-3', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Orta',
      stem: 'Aşağıdaki akarsulardan hangisi hem başka bir ülkede doğup Türkiye’den denize dökülen bir "sınıraşan su" hem de Türkiye–Yunanistan arasında "sınır oluşturan su" özelliğine sahiptir?',
      options: ['Fırat', 'Kızılırmak', 'Meriç', 'Sakarya', 'Yeşilırmak'],
      correct: 2,
      explanation: 'Meriç Nehri Bulgaristan’da doğar, Türkiye–Yunanistan sınırını çizerek Ege Denizi’ne dökülür.'
    },
    {
      id: 'q3-4', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Orta',
      stem: 'Türkiye’nin 1982 Birleşmiş Milletler Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi gerekçesi aşağıdakilerden hangisidir?',
      options: [
        'Türkiye’nin deniz kıyısının bulunmaması',
        'Ege Denizi’nin çok adalı yarı kapalı yapısı nedeniyle 12 mil kara suyu kuralının Türkiye’nin açık denizlere çıkışını engelleyecek olması',
        'Karadeniz’de hiç akarsu bulunmaması',
        'Akdeniz’de deniz ticaretinin olmaması',
        'Sözleşmenin yalnızca okyanus devletlerini kapsaması'
      ],
      correct: 1,
      explanation: 'Ege’nin özel coğrafyasında 12 mil kara suyu uygulanması Ege’yi tek ülkenin iç denizine çevireceğinden Türkiye hakkaniyet ilkesini savunmaktadır.'
    },
    {
      id: 'q3-5', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Orta',
      stem: 'Bir kıyı devletine esas hattan 200 deniz miline kadar su kütlesi, deniz tabanı ve altındaki canlı-cansız tüm doğal kaynaklar (balıkçılık, enerji, hidrokarbon) üzerinde ekonomik haklar tanıyan ve ilan edilmesi gereken deniz yetki alanı hangisidir?',
      options: ['İç sular', 'Bitişik bölge', 'Münhasır Ekonomik Bölge (MEB)', 'Açık deniz', 'Akarsu havzası'],
      correct: 2,
      explanation: 'MEB 200 deniz miline kadar ilan edilerek canlı ve cansız tüm deniz kaynaklarında ekonomik egemenlik sağlar.'
    },
    {
      id: 'q3-6', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'İleri',
      stem: 'Kıta Sahanlığı ile Münhasır Ekonomik Bölge (MEB) arasındaki temel hukuki fark aşağıdakilerden hangisidir?',
      options: [
        'Kıta sahanlığı ilan edilmese de doğal uzantı gereği baştan vardır; MEB ise kıyı devleti tarafından ilan edilmelidir.',
        'Kıta sahanlığı yalnızca balıkçılığı kapsar, petrolü kapsamaz.',
        'MEB sadece göllerde uygulanır.',
        'Kıta sahanlığı sadece 3 mil ile sınırlıdır.',
        'Her ikisi de yalnızca ada devletlerine tanınan haklardır.'
      ],
      correct: 0,
      explanation: 'Kıta sahanlığı kara ülkesinin doğal uzantısı olarak doğuştan (ab initio) vardır; MEB ise ilan gerektirir ve su sütunundaki canlı kaynakları da kapsar.'
    },
    {
      id: 'q3-7', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Temel',
      stem: 'Mersin Anamur’daki Alaköprü Barajı’ndan alınan tatlı suyun Akdeniz’in altından askılı boru hattıyla Geçitköy Barajı’na ulaştırıldığı "Asrın Projesi" aşağıdakilerden hangisidir?',
      options: ['GAP Sulama Projesi', 'KKTC Su Temin Projesi', 'KOP Projesi', 'Melen Su Projesi', 'Ilısu Barajı Projesi'],
      correct: 1,
      explanation: 'KKTC Su Temin Projesi (Alaköprü–Geçitköy), deniz tabanından askılı borularla KKTC’ye yıllık 75 milyon m³ su taşır.'
    },
    {
      id: 'q3-8', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Orta',
      stem: 'Aşağıdaki akarsu gruplarından hangisi Türkiye sınırları içinde doğup komşu ülkelerden geçerek yurt dışındaki deniz veya göllere dökülen sınıraşan sulardır?',
      options: [
        'Kızılırmak – Yeşilırmak – Sakarya',
        'Fırat – Dicle – Çoruh – Aras – Kura',
        'Gediz – Büyük Menderes – Küçük Menderes',
        'Seyhan – Ceyhan – Göksu',
        'Susurluk – Bakırçay – Manavgat'
      ],
      correct: 1,
      explanation: 'Fırat ve Dicle (Basra Körfezi), Çoruh (Gürcistan/Karadeniz), Aras ve Kura (Hazar Denizi) Türkiye’den doğup yurt dışına ulaşan sınıraşan sulardır.'
    },
    {
      id: 'q3-9', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Temel',
      stem: 'Türkiye’deki su kaynaklarının "sosyokültürel etkilerine" aşağıdakilerden hangisi örnek gösterilebilir?',
      options: [
        'Atatürk Barajı’ndan hidroelektrik enerji üretilmesi',
        'Vakıf çeşmeleri, sebiller, hamamlar ve Çoruh Nehri’ndeki rafting festivalleri',
        'Tuz Gölü’nden yemeklik tuz çıkarılması',
        'Türkiye–Libya Deniz Yetki Alanları Anlaşması',
        'İstanbul Boğazı’ndan tanker gemilerinin geçmesi'
      ],
      correct: 1,
      explanation: 'Su mimarisi (çeşme, sebil, kemer) ve su sporları/festivalleri suyun sosyokültürel etkileridir.'
    },
    {
      id: 'q3-10', unitId: 'unite-3', outcome: 'COĞ.11.3.2', difficulty: 'Orta',
      stem: 'Kızılırmak Deltası, Manyas Kuş Gölü, Göksu Deltası ve Sultan Sazlığı gibi Ramsar alanları, Türkiye’deki su kaynaklarının öncelikle hangi etkisini yansıtır?',
      options: ['Çevresel (biyoçeşitlilik ve ekosistem) etki', 'Politik sınır etkisi', 'Ağır sanayi etkisi', 'Madencilik etkisi', 'Askerî üs etkisi'],
      correct: 0,
      explanation: 'Ramsar sulak alanları göçmen kuşlar ve endemik türler için hayati biyoçeşitlilik ve çevresel denge sağlar.'
    },

    // ==================== ÜNİTE 4 (10 Soru) ====================
    {
      id: 'q4-1', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Temel',
      stem: 'Doğu Karadeniz’de (Rize, Trabzon, Artvin) arazinin çok engebeli, tarım topraklarının parçalı ve su kaynaklarının her yerde bol olması kırsal yerleşmelerde hangi mekânsal desenin baskın olmasına yol açmıştır?',
      options: ['Düzenli (Izgara)', 'Dağınık (Rassal)', 'Kümelenmiş (Toplu)', 'Dairesel', 'Merkezî blok'],
      correct: 1,
      explanation: 'Bol su + engebeli arazi + parçalı tarım alanı = Dağınık yerleşme deseni.'
    },
    {
      id: 'q4-2', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Temel',
      stem: 'Amasya kentinin Yeşilırmak Vadisi boyunca uzunlamasına gelişmesi aşağıdaki mekânsal desen türlerinden hangisine örnektir?',
      options: ['Çizgisel (Hat boyu)', 'Dairesel', 'Dağınık', 'Izgara (Satranç tahtası)', 'Çok çekirdekli ada'],
      correct: 0,
      explanation: 'Akarsu vadisi, kıyı şeridi veya ulaşım aksı boyunca uzanan yerleşmeler çizgisel desen gösterir.'
    },
    {
      id: 'q4-3', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Orta',
      stem: 'İspanya’daki Barselona (Eixample) ve ABD’deki Manhattan’da caddelerin birbirini dik keserek düzenli geometrik bloklar oluşturması hangi mekânsal deseni temsil eder?',
      options: ['Rassal (Dağınık)', 'Düzenli (Izgara / Planlı)', 'Çizgisel', 'Kümelenmiş kırsal', 'Tepelik dağınık'],
      correct: 1,
      explanation: 'Birbirini dik kesen planlı cadde ve blok yapısı Düzenli (Izgara) mekânsal desendir.'
    },
    {
      id: 'q4-4', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Orta',
      stem: 'Bir yerleşmedeki ticaret (MİA), konut, sanayi, eğitim ve yeşil alanların arazi üzerindeki dizilişi ile aralarındaki işlevsel bağlantılar bütününe ne ad verilir?',
      options: ['Mekânsal organizasyon', 'Jeolojik katmanlaşma', 'İklim anomalisi', 'Hidrojen döngüsü', 'Biyom çeşitliliği'],
      correct: 0,
      explanation: 'Yerleşmeyi oluşturan tüm fonksiyonel unsurların mekânda düzenlenişi ve ilişkileri Mekânsal Organizasyondur.'
    },
    {
      id: 'q4-5', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Orta',
      stem: 'Köy → Kasaba → İlçe Merkezi → İl Merkezi → Metropol sıralaması yerleşmeler arasındaki hangi mekânsal kavramı ifade eder?',
      options: ['Mekânsal hiyerarşi', 'Mekânsal izolelik', 'Doğal eşik', 'Kıta sahanlığı', 'İzohips aralığı'],
      correct: 0,
      explanation: 'Hizmet çeşitliliği ve büyüklüğe göre yerleşmelerin basamaklı sıralanmasına Mekânsal Hiyerarşi denir.'
    },
    {
      id: 'q4-6', unitId: 'unite-4', outcome: 'COĞ.11.4.2', difficulty: 'Temel',
      stem: 'Aşağıdaki Türkiye şehirlerinden hangisi finans, uluslararası ulaşım, ticaret, kültür ve tarihî fonksiyonlarıyla "küresel etki alanına" sahiptir?',
      options: ['Bayburt', 'İstanbul', 'Kırşehir', 'Ardahan', 'Bilecik'],
      correct: 1,
      explanation: 'İstanbul, kıtalar arası konumu ve çok yönlü küresel fonksiyonlarıyla Türkiye’nin küresel etki alanlı megakentidir.'
    },
    {
      id: 'q4-7', unitId: 'unite-4', outcome: 'COĞ.11.4.2', difficulty: 'İleri',
      stem: 'Nüfusu 200 bin civarında olan Cenevre’nin küresel etki alanına sahip olması, nüfusu 15 milyonu aşan bazı kentlerin ise yalnızca bölgesel etkide kalması aşağıdakilerden hangisini kanıtlar?',
      options: [
        'Etki alanını belirleyen asıl unsurun nüfus sayısından çok kentin sahip olduğu uluslararası fonksiyonlar olduğunu',
        'Sadece dağlık ülkelerdeki kentlerin küresel etkiye sahip olduğunu',
        'Nüfus arttıkça etki alanının her zaman küçüldüğünü',
        'Kıyı kentlerinin hiçbir zaman küresel etkiye ulaşamayacağını',
        'İdari merkezlerin etki alanının yerel kaldığını'
      ],
      correct: 0,
      explanation: 'Küresel etkiyi nüfus büyüklüğünden ziyade diplomasi, finans, bilim, din veya ticaret fonksiyonları belirler.'
    },
    {
      id: 'q4-8', unitId: 'unite-4', outcome: 'COĞ.11.4.2', difficulty: 'Temel',
      stem: 'Mekke, Medine, Kudüs ve Roma kentlerinin küresel ölçekte geniş bir etki alanına sahip olmasında aşağıdaki fonksiyonlardan hangisi ön plandadır?',
      options: ['Ağır maden sanayisi', 'Dinî ve tarihî fonksiyon', 'Kış sporları turizmi', 'Balıkçılık', 'Ormancılık'],
      correct: 1,
      explanation: 'Mekke, Medine, Kudüs ve Roma/Vatikan milyonlarca inananı cezbeden küresel dinî merkezlerdir.'
    },
    {
      id: 'q4-9', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Orta',
      stem: 'İç Anadolu ve Güneydoğu Anadolu’nun düz ovalarında su kaynaklarının sınırlı olması kırsal yerleşmelerde hangi desenin yaygınlaşmasına neden olmuştur?',
      options: ['Kümelenmiş (Toplu)', 'Dağınık', 'Fiyort kıyı', 'Yüzen ada', 'Tundra tipi'],
      correct: 0,
      explanation: 'Düz arazi ve kısıtlı su kaynakları evlerin su kuyusu/pınar çevresinde toplanarak kümelenmiş (toplu) desen oluşturmasını sağlar.'
    },
    {
      id: 'q4-10', unitId: 'unite-4', outcome: 'COĞ.11.4.1', difficulty: 'Orta',
      stem: 'Aşağıdakilerden hangisi yerleşmelerde afetlere dirençli ve akıllı mekânsal organizasyon ilkelerinden biridir?',
      options: [
        'Fay hatları üzerine çok katlı yoğun konut blokları inşa etmek',
        'Acil ulaşım koridorlarını ve açık yeşil toplanma alanlarını planlı biçimde korumak',
        'Sanayi atık sahalarını içme suyu barajının hemen yanına kurmak',
        'Toplu taşımayı kaldırıp yalnızca bireysel otomobili teşvik etmek',
        'Kent içi tüm geçirgen toprak yüzeyleri betonla kaplamak'
      ],
      correct: 1,
      explanation: 'Afet dirençli kentler fay zonlarını yapılaşmadan korur, açık toplanma alanları ve kesintisiz acil ulaşım aksları oluşturur.'
    },

    // ==================== ÜNİTE 5 (10 Soru) ====================
    {
      id: 'q5-1', unitId: 'unite-5', outcome: 'COĞ.11.5.1', difficulty: 'Temel',
      stem: 'Tüm insanların her zaman sağlıklı ve aktif bir yaşam için yeterli ve besleyici gıdaya fiziksel ve ekonomik olarak erişebilmesi hangi kavramla tanımlanır?',
      options: ['Gıda güvencesi', 'Gıda güvenliği', 'Endüstri 4.0', 'Kıta sahanlığı', 'Kartografik genelleme'],
      correct: 0,
      explanation: 'Yeterli miktarda besleyici gıdaya kesintisiz erişim Gıda Güvencesi; gıdanın hijyenik ve zararsız olması ise Gıda Güvenliğidir.'
    },
    {
      id: 'q5-2', unitId: 'unite-5', outcome: 'COĞ.11.5.2', difficulty: 'Orta',
      stem: 'Sensörler, dronlar, uydu görüntüleri, yapay zekâ destekli damla sulama ve topraksız kapalı seracılık uygulamaları aşağıdakilerden hangisi kapsamında değerlendirilir?',
      options: ['Ekstansif (ilkel) tarım', 'Tarım 4.0 (Akıllı ve Sürdürülebilir Tarım)', 'Nadas tarımı', 'Göçebe hayvancılık', 'Vahşi (salma) sulama'],
      correct: 1,
      explanation: 'Dijital sensör ve otomasyonla az kaynak kullanarak yüksek verim elde eden modern yaklaşım Tarım 4.0’dır.'
    },
    {
      id: 'q5-3', unitId: 'unite-5', outcome: 'COĞ.11.5.3', difficulty: 'Temel',
      stem: 'Dünya rezervlerinin yaklaşık %73’ünün Türkiye’de (Eskişehir Kırka, Balıkesir Bigadiç, Kütahya Emet, Bursa Kestelek) bulunduğu stratejik maden aşağıdakilerden hangisidir?',
      options: ['Altın', 'Bor mineralleri', 'Taş kömürü', 'Platin', 'Elmas'],
      correct: 1,
      explanation: 'Türkiye dünya bor rezervlerinin yaklaşık %73’üne sahiptir; savunma, enerji ve ileri malzeme teknolojilerinde kritiktir.'
    },
    {
      id: 'q5-4', unitId: 'unite-5', outcome: 'COĞ.11.5.3', difficulty: 'Orta',
      stem: 'Eskişehir Beylikova’da keşfedilen 694 milyon tonluk dev rezerv, elektrikli araç motorları, rüzgâr türbinleri, uydular ve savunma elektroniği açısından hangi stratejik maden grubuna aittir?',
      options: ['Nadir Toprak Elementleri (NTE)', 'Linyit kömürü', 'Kaya tuzu', 'Alçı taşı', 'Mermer'],
      correct: 0,
      explanation: 'Eskişehir Beylikova sahası dünyanın en büyük tek parça Nadir Toprak Elementleri (NTE) rezervlerinden biridir.'
    },
    {
      id: 'q5-5', unitId: 'unite-5', outcome: 'COĞ.11.5.4', difficulty: 'Orta',
      stem: 'Azerbaycan’daki Şah Deniz doğal gazını Türkiye üzerinden Avrupa’ya ulaştıran ve Türkiye’nin enerji koridoru rolünü güçlendiren proje aşağıdakilerden hangisidir?',
      options: ['TANAP (Trans Anadolu Doğal Gaz Boru Hattı)', 'KOP Sulama Kanalı', 'Süveyş Kanalı', 'Panama Kanalı', 'Kuzey Akım-1'],
      correct: 0,
      explanation: 'TANAP, Hazar doğal gazını Anadolu üzerinden Avrupa’ya taşıyan stratejik enerji koridoru projesidir.'
    },
    {
      id: 'q5-6', unitId: 'unite-5', outcome: 'COĞ.11.5.4', difficulty: 'Temel',
      stem: 'Türkiye’nin Mavi Vatan kapsamında Karadeniz’de keşfederek üretime aldığı en büyük yerli doğal gaz sahası aşağıdakilerden hangisidir?',
      options: ['Sakarya Gaz Sahası', 'Gabar Havzası', 'Afşin-Elbistan', 'Soma Havzası', 'Beylikova Sahası'],
      correct: 0,
      explanation: 'Karadeniz açıklarındaki Sakarya Gaz Sahası Türkiye’nin yerli doğal gaz üretim merkezidir.'
    },
    {
      id: 'q5-7', unitId: 'unite-5', outcome: 'COĞ.11.5.5', difficulty: 'Orta',
      stem: 'Karabük ve Ereğli Demir-Çelik fabrikalarının Batı Karadeniz’de kurulmasının temel nedeni ile İskenderun Demir-Çelik fabrikasının Akdeniz kıyısında kurulmasının temel nedeni sırasıyla hangisidir?',
      options: [
        'Enerji kaynağına (taş kömürü) yakınlık – Deniz ulaşımı (liman)',
        'İklim – Turizm',
        'Ham madde – Ucuz tarım toprağı',
        'Tatlı su – Rüzgâr hızı',
        'Nüfus azlığı – Yükselti'
      ],
      correct: 0,
      explanation: 'Karabük/Ereğli Zonguldak taş kömürüne (enerji), İskenderun ise ham madde/ürün taşımacılığı için liman (ulaşım) avantajına göre kurulmuştur.'
    },
    {
      id: 'q5-8', unitId: 'unite-5', outcome: 'COĞ.11.5.5', difficulty: 'Temel',
      stem: 'Çay işleme fabrikalarının Doğu Karadeniz’de, şeker fabrikalarının ise şeker pancarı ekim alanlarının hemen yanında kurulmasının ortak sebebi nedir?',
      options: [
        'Ham maddenin hasattan kısa süre sonra çabuk bozulması',
        'Bölgede taş kömürünün çok olması',
        'Deniz limanlarına mecburiyet',
        'Turist sayısının yüksekliği',
        'Büyük borsa merkezlerinin varlığı'
      ],
      correct: 0,
      explanation: 'Taze çay yaprağı ve şeker pancarı çabuk bozulduğu için tesisler ham maddeye yakın kurulur.'
    },
    {
      id: 'q5-9', unitId: 'unite-5', outcome: 'COĞ.11.5.4', difficulty: 'İleri',
      stem: 'İnsanlık tarihindeki enerji kullanımının gelişimi kronolojik olarak sıralandığında doğru sıralama hangisidir?',
      options: [
        'Odun/Kas gücü → Taş kömürü → Petrol ve Doğal Gaz → Nükleer & Modern Yenilenebilir (Güneş/Rüzgâr)',
        'Nükleer → Petrol → Taş kömürü → Odun',
        'Güneş paneli → Taş kömürü → Odun → Petrol',
        'Doğal gaz → Odun → Nükleer → Taş kömürü',
        'Rüzgâr türbini → Petrol → Kas gücü → Kömür'
      ],
      correct: 0,
      explanation: 'Enerji tarih şeridi: Biyokütle/kas gücü → 1. Sanayi Devrimi (kömür) → 2. Sanayi Devrimi (petrol/gaz) → Nükleer ve 21. yy yenilenebilir dönüşüm.'
    },
    {
      id: 'q5-10', unitId: 'unite-5', outcome: 'COĞ.11.5.5', difficulty: 'Orta',
      stem: 'Türkiye’de İHA/SİHA, MİLGEM, KAAN ve Türksat 6A gibi yerli savunma ve teknoloji sanayisi atılımlarının dış politikaya en önemli katkısı nedir?',
      options: [
        'Dışa bağımlılığı ve ambargo riskini azaltarak stratejik bağımsızlık ve caydırıcılık sağlaması',
        'Tarımsal üretimi tamamen durdurması',
        'Enerji tüketimini sıfırlaması',
        'Nüfus artış hızını azaltması',
        'Deniz ulaşımını kapatması'
      ],
      correct: 0,
      explanation: 'Yerli savunma sanayisi hem yüksek katma değerli ihracat yaratır hem dış politikada stratejik özerklik kazandırır.'
    },

    // ==================== ÜNİTE 6 (10 Soru) ====================
    {
      id: 'q6-1', unitId: 'unite-6', outcome: 'COĞ.11.6.1', difficulty: 'Temel',
      stem: 'İnsanlığın Dünya üzerinde güvenli bir biçimde yaşamını sürdürebilmesi için aşılmaması gereken 9 temel ekolojik eşiği tanımlayan bilimsel kavram hangisidir?',
      options: ['Gezegen Sınırı (Planetary Boundaries)', 'Kıta Sahanlığı', 'Mekânsal Hiyerarşi', 'Kültürel Hinterland', 'Öz Nitelik Tablosu'],
      correct: 0,
      explanation: 'Stockholm Dayanıklılık Merkezi tarafından tanımlanan 9 kritik ekolojik eşiğe Gezegen Sınırı denir.'
    },
    {
      id: 'q6-2', unitId: 'unite-6', outcome: 'COĞ.11.6.1', difficulty: 'Orta',
      stem: '9 Gezegen Sınırı içinde, Montreal Protokolü ile CFC gazlarının yasaklanması sonucu küresel iş birliğiyle iyileşme gösterip güvenli alana dönen tek bileşen hangisidir?',
      options: ['Stratosferik ozon tabakası incelmesi', 'İklim değişikliği', 'Biyoçeşitlilik kaybı', 'Azot-fosfor döngüsü', 'Plastik ve sentetik kimyasallar'],
      correct: 0,
      explanation: 'Ozon tabakası, küresel anlaşmalara uyulduğunda gezegen sınırlarının onarılabileceğini kanıtlayan tek başarılı örnektir.'
    },
    {
      id: 'q6-3', unitId: 'unite-6', outcome: 'COĞ.11.6.2', difficulty: 'Orta',
      stem: 'Aşağıdakilerden hangisi küresel iklim değişikliğine karşı "uyum (adaptation)" stratejisine değil, "azaltım (mitigation)" stratejisine örnektir?',
      options: [
        'Kuraklığa dayanıklı tarım tohumları geliştirmek',
        'Kıyı kentlerinde deniz yükselmesine karşı taşkın bariyerleri kurmak',
        'Kömürlü termik santraller yerine güneş ve rüzgâr enerjisi santralleri kurmak',
        'Şehirlerde ani sağanaklar için sünger parklar tasarlamak',
        'Sıcak hava dalgalarına karşı erken uyarı sistemi oluşturmak'
      ],
      correct: 2,
      explanation: 'Yenilenebilir enerjiye geçerek sera gazı salımını düşürmek "Azaltım"; kuraklık/sel etkilerine hazırlanmak ise "Uyum" stratejisidir.'
    },
    {
      id: 'q6-4', unitId: 'unite-6', outcome: 'COĞ.11.6.2', difficulty: 'Temel',
      stem: 'Paris İklim Anlaşması’nı 2021 yılında onaylayan Türkiye’nin ilan ettiği Net Sıfır Emisyon hedef yılı hangisidir?',
      options: ['2030', '2040', '2053', '2075', '2100'],
      correct: 2,
      explanation: 'Türkiye, Paris İklim Anlaşması çerçevesinde 2053 Net Sıfır Emisyon hedefini resmen açıklamıştır.'
    },
    {
      id: 'q6-5', unitId: 'unite-6', outcome: 'COĞ.11.6.3', difficulty: 'Temel',
      stem: 'Falkenmark Su Stresi İndeksi’ne göre kişi başına düşen yıllık kullanılabilir tatlı su miktarı ~1.300 m³ olan Türkiye aşağıdaki sınıflardan hangisinde yer almaktadır?',
      options: ['Su Zengini (>1.700 m³)', 'Su Stresi (1.000–1.700 m³)', 'Mutlak Su Kıtlığı (<500 m³)', 'Buzul Kuşağı', 'Taşkın Zengini'],
      correct: 1,
      explanation: 'Türkiye kişi başı ~1.300 m³ su potansiyeliyle su zengini değil, "Su Stresi" yaşayan bir ülkedir.'
    },
    {
      id: 'q6-6', unitId: 'unite-6', outcome: 'COĞ.11.6.3', difficulty: 'Orta',
      stem: 'Türkiye’de tüketilen tatlı su kaynaklarının yaklaşık %77’si hangi sektörde kullanılmaktadır?',
      options: ['Sanayi', 'Tarımsal sulama', 'Evsel içme-kullanma', 'Turizm', 'Madencilik'],
      correct: 1,
      explanation: 'Türkiye’de suyun %77’si tarımda, %13’ü içme-kullanmada, %10’u sanayide tüketilir.'
    },
    {
      id: 'q6-7', unitId: 'unite-6', outcome: 'COĞ.11.6.3', difficulty: 'Orta',
      stem: 'Bir ürünün üretim sürecinde oluşan kirleticileri çevre standartlarına uygun hâle getirecek biçimde seyreltmek için gereken temiz su hacmine ne ad verilir?',
      options: ['Mavi su ayak izi', 'Yeşil su ayak izi', 'Gri su ayak izi', 'Kıta sahanlığı', 'Su dengesi'],
      correct: 2,
      explanation: 'Mavi = yüzey/yer altı suyu; Yeşil = yağmur suyu; Gri = kirliliği seyreltmek için gereken temiz su miktarıdır.'
    },
    {
      id: 'q6-8', unitId: 'unite-6', outcome: 'COĞ.11.6.3', difficulty: 'Orta',
      stem: 'Konya Kapalı Havzası’nda son yıllarda yüzlerce obruğun oluşmasında aşağıdaki beşerî etkenlerden hangisi doğrudan tetikleyici olmuştur?',
      options: [
        'Tarımda aşırı ve kontrolsüz yer altı suyu çekimiyle su tablasının düşmesi',
        'Bölgede aşırı ormanlaşma',
        'Karadeniz’den gelen şiddetli fırtınalar',
        'Rüzgâr türbinlerinin kurulması',
        'Deniz seviyesinin yükselmesi'
      ],
      correct: 0,
      explanation: 'Kontrolsüz yer altı suyu çekimi kireçtaşı mağaralarındaki su basıncını azaltarak tavan çökmelerine (obruklara) yol açar.'
    },
    {
      id: 'q6-9', unitId: 'unite-6', outcome: 'COĞ.11.6.1', difficulty: 'İleri',
      stem: 'Marmara Denizi’nde 2021 yılında görülen yoğun müsilaj (deniz salyası) olayı, 9 Gezegen Sınırından öncelikle hangisinin yerel ölçekte zorlandığını gösterir?',
      options: [
        'Biyojeokimyasal akışlar (aşırı azot-fosfor yükü) ve İklim değişikliği',
        'Stratosferik ozon incelmesi',
        'Sadece rüzgâr erozyonu',
        'Sadece buzulların kalınlaşması',
        'Volkanik patlamalar'
      ],
      correct: 0,
      explanation: 'Evsel/sanayi/tarımsal azot-fosfor kirliliği ile deniz suyu sıcaklığındaki artış müsilajı tetiklemiştir.'
    },
    {
      id: 'q6-10', unitId: 'unite-6', outcome: 'COĞ.11.6.3', difficulty: 'Temel',
      stem: 'Türkiye’de suyun sürdürülebilir kullanımını sağlamak için aşağıdakilerden hangisi en yüksek tasarruf etkisini yaratır?',
      options: [
        'Tarımda salma (vahşi) sulamayı terk edip kapalı sistem damla/yağmurlama sulamaya geçmek',
        'İç Anadolu’da çok su isteyen ürünlerin ekimini artırmak',
        'Kentsel şebekelerdeki su kayıp-kaçaklarını görmezden gelmek',
        'Yağmur suyunu doğrudan kanalizasyona boşaltmak',
        'Ruhsatsız yer altı suyu kuyularını çoğaltmak'
      ],
      correct: 0,
      explanation: 'Suyun %77’si tarımda kullanıldığından damla sulama ve iklime uygun ürün deseni en büyük tasarrufu sağlar.'
    },

    // ==================== ÜNİTE 7 (10 Soru) ====================
    {
      id: 'q7-1', unitId: 'unite-7', outcome: 'COĞ.11.7.1', difficulty: 'Temel',
      stem: 'Türkiye’nin Balkanlar, Kafkaslar, Türkistan, Orta Doğu ve Afrika’da tarihî eser restorasyonu, eğitim, sağlık ve kalkınma projeleri yürüten resmî kurumu aşağıdakilerden hangisidir?',
      options: ['TİKA', 'TÜİK', 'MGM', 'DSİ', 'MTA'],
      correct: 0,
      explanation: 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı (TİKA) kültürel hinterlandımızda restorasyon ve kalkınma projeleri yürütür.'
    },
    {
      id: 'q7-2', unitId: 'unite-7', outcome: 'COĞ.11.7.1', difficulty: 'Temel',
      stem: 'Türk dünyasında ortak kültür başkentleri seçen, sanat ve kültürel miras iş birliğini güçlendiren uluslararası kuruluş hangisidir?',
      options: ['TÜRKSOY', 'OPEC', 'NATO', 'IMF', 'WTO'],
      correct: 0,
      explanation: 'Uluslararası Türk Kültürü Teşkilatı (TÜRKSOY), Türk dünyasının ortak kültür ve sanat kurumudur.'
    },
    {
      id: 'q7-3', unitId: 'unite-7', outcome: 'COĞ.11.7.1', difficulty: 'Orta',
      stem: 'Yurt dışında açtığı kültür merkezleriyle Türkçe öğretimi ve Türk kültürünün dünyaya tanıtımını üstlenen kurum ile uluslararası öğrencilere "Türkiye Bursları" sağlayan kurum sırasıyla hangileridir?',
      options: [
        'Yunus Emre Enstitüsü – YTB (Yurtdışı Türkler ve Akraba Topluluklar Bşk.)',
        'AFAD – TÜİK',
        'MTA – EPDK',
        'TCDD – DHMİ',
        'DSİ – OGM'
      ],
      correct: 0,
      explanation: 'YEE yurt dışında Türkçe ve kültür diplomasisi, YTB ise soydaş topluluklar ve Türkiye Bursları alanında çalışır.'
    },
    {
      id: 'q7-4', unitId: 'unite-7', outcome: 'COĞ.11.7.2', difficulty: 'Orta',
      stem: 'Yüz ölçümü Konya ili büyüklüğünde (~41.500 km²) olmasına rağmen dünyanın en büyük 2. tarım ürünleri ihracatçısı olan ülke ve bu başarısının temel nedeni aşağıdakilerden hangisidir?',
      options: [
        'Hollanda — Yüksek teknolojili akıllı seracılık, Ar-Ge, kooperatifçilik ve Rotterdam lojistiği',
        'Avustralya — Çok geniş çöl arazileri',
        'Japonya — Çok geniş düz ovalar',
        'Norveç — Ekvatoral iklim',
        'Suudi Arabistan — Yüksek yağış ortalaması'
      ],
      correct: 0,
      explanation: 'Hollanda küçük alanına rağmen entansif akıllı tarım, bilim (Wageningen) ve kooperatif gücüyle küresel tarım devidir.'
    },
    {
      id: 'q7-5', unitId: 'unite-7', outcome: 'COĞ.11.7.3', difficulty: 'Orta',
      stem: 'Almanya ve Japonya’nın sanayileşme süreçleri karşılaştırıldığında aşağıdakilerden hangisi iki ülke arasındaki temel FARKLILIKTIR?',
      options: [
        'Almanya sanayileşmenin başında zengin taş kömürüne (Ruhr) dayanırken Japonya ham madde fakiri olduğu için ithalata dayanmıştır.',
        'Her iki ülke de nitelikli mesleki eğitime önem vermiştir.',
        'Her iki ülke de yüksek teknolojili otomotiv ihracatçısıdır.',
        'Her iki ülke de güçlü Ar-Ge ekosistemine sahiptir.',
        'Her iki ülke de küresel sanayi üretiminde üst sıralardadır.'
      ],
      correct: 0,
      explanation: 'Almanya Ruhr taş kömürü avantajıyla, Japonya ise ham madde fakirliğine rağmen insan kaynağı ve kıyı limanlarıyla sanayileşmiştir.'
    },
    {
      id: 'q7-6', unitId: 'unite-7', outcome: 'COĞ.11.7.3', difficulty: 'Temel',
      stem: 'Japonya’da ağır ve yüksek teknolojili sanayi tesislerinin büyük çoğunlukla Pasifik kıyısındaki derin liman çevrelerinde (Tokyo–Nagoya–Osaka kuşağı) toplanmasının ana nedeni nedir?',
      options: [
        'İthal edilen ham maddelerin limanlardan doğrudan fabrikalara alınıp mamul ürünlerin deniz yoluyla ihraç edilmesi',
        'İç kesimlerin tamamen çöl olması',
        'Kıyılarda zengin petrol kuyuları bulunması',
        'Ülkede hiç demir yolu bulunmaması',
        'Kıyılarda nüfusun çok seyrek olması'
      ],
      correct: 0,
      explanation: 'Ham maddeyi deniz yoluyla ithal eden Japonya için kıyı sanayisi lojistik maliyeti en aza indirir.'
    },
    {
      id: 'q7-7', unitId: 'unite-7', outcome: 'COĞ.11.7.4', difficulty: 'Orta',
      stem: 'Jeolojik açıdan çok yaşlı bir kıta çekirdeğine sahip olup demir cevheri, lityum ve boksit üretiminde dünyada 1. sırada yer alan örnek madencilik ülkesi hangisidir?',
      options: ['Avustralya', 'Hollanda', 'İsviçre', 'Danimarka', 'Singapur'],
      correct: 0,
      explanation: 'Avustralya demir cevheri, lityum, boksit, altın, kömür ve uranyumda dünyanın lider madencilik ekonomisidir.'
    },
    {
      id: 'q7-8', unitId: 'unite-7', outcome: 'COĞ.11.7.5', difficulty: 'Orta',
      stem: 'Kendi elektrik ihtiyacının %90’ından fazlasını dağlık ve yağışlı yapısı sayesinde hidroelektrikten karşılarken, Kuzey Denizi’nden çıkardığı petrol ve doğal gazı ihraç ederek dünyanın en büyük Devlet Varlık Fonu’nu kuran ülke hangisidir?',
      options: ['Norveç', 'Japonya', 'Suudi Arabistan', 'Mısır', 'Belçika'],
      correct: 0,
      explanation: 'Norveç hem temiz hidroelektrik elektriği hem de Kuzey Denizi hidrokarbon ihracatı ile benzersiz bir enerji modeline sahiptir.'
    },
    {
      id: 'q7-9', unitId: 'unite-7', outcome: 'COĞ.11.7.1', difficulty: 'Temel',
      stem: 'Mostar Köprüsü (Bosna-Hersek), Üsküp Taşköprü (Kuzey Makedonya) ve Hoca Ahmet Yesevi Türbesi (Kazakistan) aşağıdaki kavramlardan hangisinin somut maddi miras örnekleridir?',
      options: [
        'Türkiye’nin Kültürel Hinterlandı',
        'Mavi Vatan Kıta Sahanlığı',
        'Falkenmark Su Stresi',
        'Kentsel Isı Adası',
        'Gezegen Sınırı Aşımı'
      ],
      correct: 0,
      explanation: 'Balkanlar’dan Türkistan’a uzanan ortak Türk-İslam eserleri Türkiye’nin kültürel hinterlandının somut miraslarıdır.'
    },
    {
      id: 'q7-10', unitId: 'unite-7', outcome: 'COĞ.11.7.5', difficulty: 'İleri',
      stem: 'Norveç ve Suudi Arabistan’ın enerji coğrafyası karşılaştırıldığında aşağıdakilerden hangisi ORTAK özellikleridir?',
      options: [
        'Her ikisinin de küresel hidrokarbon (petrol/doğal gaz) ihracatında ve enerji arz güvenliğinde önemli aktörler olması',
        'Her ikisinin de elektriğinin %90’ını hidroelektrikten üretmesi',
        'Her ikisinin de çöl ikliminde yer alması',
        'Her ikisinin de petrol ithalatçısı olması',
        'Her ikisinin de yer altı kaynaklarından yoksun olması'
      ],
      correct: 0,
      explanation: 'İklimleri ve iç elektrik kaynakları farklı olsa da her iki ülke de büyük enerji ihracatçılarıdır.'
    }
  ];

  // 21 Açık Uçlu MEB OYSS Yazılı Sorusu (Her Ünite İçin 3 Adet — Puanlı & Cevap Anahtarlı)
  window.COG11.OPEN_BANK = [
    { id: 'o1-1', unitId: 'unite-1', outcome: 'COĞ.11.1.1', points: 15, stem: 'Coğrafya biliminin mekânsal sorunların çözümünde kullandığı "dağılış, nedensellik ve bağlantı" ilkelerini bir çevre veya kentleşme sorunu örneği üzerinden kısaca açıklayınız.', answer: 'Örneğin plansız kentleşme/sel sorununda: Dağılış ilkesi su baskını yaşanan dere yataklarını haritalar; nedensellik ilkesi geçirimsiz betonlaşma ve yağış rejimini inceler; bağlantı ilkesi üst yamaç orman tahribatı ile alt mahalle seli arasındaki ilişkiyi kurar.' },
    { id: 'o1-2', unitId: 'unite-1', outcome: 'COĞ.11.1.1', points: 10, stem: 'Mekânsal sorunlardan 3 tanesini yazarak her birinin çözümünde hangi coğrafya alt dalının görev aldığını eşleştiriniz.', answer: '1) Heyelan → Jeomorfoloji; 2) Kentsel ısı adası/hava kirliliği → Klimatoloji; 3) Taşkın ve göl kuruması → Hidrografya (veya yanlış arazi kullanımı → Toprak/Tarım Coğrafyası).' },
    { id: 'o1-3', unitId: 'unite-1', outcome: 'COĞ.11.1.1', points: 10, stem: 'Verimli alüvyal tarım ovalarının sanayi ve yerleşmeye açılmasının doğuracağı iki olumsuz sonucu yazınız.', answer: '1) Tarımsal üretim ve gıda güvencesi azalır. 2) Alüvyal zemin deprem dalgalarını büyüttüğünden afet riski artar ve taşkın tehlikesi büyür.' },

    { id: 'o2-1', unitId: 'unite-2', outcome: 'COĞ.11.2.1', points: 15, stem: 'Web tabanlı CBS (Web GIS) nedir? Klasik kâğıt haritalara göre sağladığı 3 temel avantajı yazınız.', answer: 'Bulut bilişim ve internet tarayıcısı üzerinden harita okuma, sorgulama ve oluşturma sistemidir. Avantajları: (1) Kurulumsuz her cihazdan erişim, (2) Anlık veri güncelleme ve katman bindirme, (3) Hızlı öz nitelik sorgulaması ve paylaşım.' },
    { id: 'o2-2', unitId: 'unite-2', outcome: 'COĞ.11.2.1', points: 15, stem: 'Web CBS’de kullanılan "Nokta, Çizgi ve Alan (Poligon)" detay türlerine Türkiye coğrafyasından ikişer örnek veriniz.', answer: 'Nokta: Okul, hastane, meteoroloji istasyonu, maden ocağı. Çizgi: Kızılırmak, TANAP boru hattı, Kuzey Anadolu Fayı, otoyol. Alan (Poligon): 81 il sınırı, Van Gölü, Konya Ovası, orman alanı.' },
    { id: 'o2-3', unitId: 'unite-2', outcome: 'COĞ.11.2.1', points: 10, stem: 'Mekânsal veri toplama ve haritalama sürecinde "mahremiyet" ilkesi neden gözetilmelidir?', answer: 'Konum verileri bireylerin ev adresi, sağlık durumu ve günlük hareketlerini ifşa edebilir. Kişisel veriler izinsiz paylaşılmamalı, anonimleştirilerek etik ilkelere uyulmalıdır.' },

    { id: 'o3-1', unitId: 'unite-3', outcome: 'COĞ.11.3.1', points: 15, stem: 'Yeryüzündeki toplam suyun tuzlu–tatlı dağılım oranlarını ve tatlı su kaynaklarının başlıca depolarını (buzul, yer altı, yüzey) yazınız.', answer: 'Toplam suyun %97,5’i tuzlu, %2,5’i tatlı sudur. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, yalnızca %1,2’si akarsu ve göl gibi yüzey tatlı sularındadır.' },
    { id: 'o3-2', unitId: 'unite-3', outcome: 'COĞ.11.3.2', points: 15, stem: 'Türkiye’nin 1982 BM Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi nedenini açıklayınız.', answer: 'Ege Denizi yarı kapalı ve çok adalı özel bir denizdir. BMDHS’deki 12 mil kara suyu kuralının Ege’de uygulanması Türkiye’nin açık denizlere çıkışını ve deniz yetki alanlarını ağır biçimde daraltacağından Türkiye taraf olmamış ve hakkaniyet ilkesini savunmuştur.' },
    { id: 'o3-3', unitId: 'unite-3', outcome: 'COĞ.11.3.2', points: 10, stem: 'Sınıraşan sular ile sınır oluşturan sular arasındaki farkı Türkiye’den ikişer akarsu örneğiyle açıklayınız.', answer: 'Sınıraşan sular bir ülkede doğup başka ülkeden denize dökülür (Fırat, Dicle, Çoruh, Aras, Asi). Sınır oluşturan sular ise iki ülke arasındaki siyasi sınırı çizer (Meriç, Arpaçay, Mutlu Dere).' },

    { id: 'o4-1', unitId: 'unite-4', outcome: 'COĞ.11.4.1', points: 15, stem: 'Yerleşmelerde görülen "kümelenmiş (toplu)" ve "dağınık" mekânsal desenlerin oluşumundaki coğrafi koşulları Türkiye’den bölge örnekleriyle karşılaştırınız.', answer: 'Kümelenmiş desen düz arazi ve su kaynaklarının sınırlı olduğu İç Anadolu ile Güneydoğu Anadolu’da görülür. Dağınık desen ise engebeli arazi, parçalı tarım toprağı ve bol su kaynağına sahip Doğu Karadeniz’de (Rize, Trabzon) yaygındır.' },
    { id: 'o4-2', unitId: 'unite-4', outcome: 'COĞ.11.4.2', points: 15, stem: 'Yerleşmelerin etki alanlarını yerel, bölgesel ve küresel ölçekte sınıflandırarak her birine Türkiye veya dünyadan ikişer şehir örneği yazınız.', answer: 'Yerel: Bayburt, Ardahan. Bölgesel: İzmir, Gaziantep, Kayseri, Erzurum. Küresel: İstanbul, New York, Londra, Tokyo, Mekke, Medine, Paris.' },
    { id: 'o4-3', unitId: 'unite-4', outcome: 'COĞ.11.4.1', points: 10, stem: 'Mekânsal hiyerarşi kavramını açıklayarak en küçükten en büyüğe doğru kademelerini sıralayınız.', answer: 'Yerleşmelerin nüfus ve sundukları hizmet çeşitliliğine göre basamaklı düzenidir: Köy → Kasaba/Belde → İlçe → İl → Bölgesel Metropol → Küresel Megakent.' },

    { id: 'o5-1', unitId: 'unite-5', outcome: 'COĞ.11.5.1', points: 15, stem: '"Gıda güvencesi" ile "gıda güvenliği" kavramları arasındaki farkı açıklayınız ve gıda tedarik zincirini bozan 3 küresel faktör yazınız.', answer: 'Gıda güvencesi yeterli miktarda besleyici gıdaya kesintisiz erişimdir; gıda güvenliği ise gıdanın sağlıklı, hijyenik ve zararlı kalıntıdan arındırılmış olmasıdır. Bozucu faktörler: Savaşlar, salgın hastalıklar, küresel iklim değişikliği/kuraklık ve enerji krizleri.' },
    { id: 'o5-2', unitId: 'unite-5', outcome: 'COĞ.11.5.3', points: 15, stem: 'Türkiye’nin sahip olduğu en önemli iki stratejik-kritik madeni (rezerv sahalarıyla birlikte) yazarak yüksek teknolojideki kullanım alanlarını belirtiniz.', answer: '1) Bor (Kırka, Bigadiç, Emet, Kestelek — dünya rezervinin %73’ü): savunma zırhı, roket yakıtı, cam/seramik, temiz enerji. 2) Nadir Toprak Elementleri (Eskişehir Beylikova — 694 milyon ton): elektrikli araç motorları, rüzgâr türbini, uydu ve savunma elektroniği.' },
    { id: 'o5-3', unitId: 'unite-5', outcome: 'COĞ.11.5.5', points: 15, stem: 'Karabük Demir-Çelik, İskenderun Demir-Çelik ve Rize Çay fabrikalarının kuruluş yeri seçiminde etkili olan temel faktörleri ayrı ayrı yazınız.', answer: 'Karabük Demir-Çelik: Enerji kaynağına (Zonguldak taş kömürü) yakınlık. İskenderun Demir-Çelik: Deniz ulaşımı (liman) avantajı. Rize Çay Fabrikaları: Ham maddenin çabuk bozulması nedeniyle ham maddeye yakınlık.' },

    { id: 'o6-1', unitId: 'unite-6', outcome: 'COĞ.11.6.1', points: 15, stem: 'Gezegen Sınırı kavramını açıklayınız; günümüzde aşılmış olan 3 gezegen sınırını ve küresel iş birliğiyle iyileşen 1 gezegen sınırını yazınız.', answer: 'İnsanlığın güvenle yaşayabilmesi için aşılmaması gereken 9 ekolojik eşiktir. Aşılanlardan 3’ü: İklim değişikliği, biyoçeşitlilik kaybı, arazi sistemi değişimi (veya tatlı su, azot-fosfor, plastik/yeni oluşumlar). İyileşen: Stratosferik ozon tabakası (Montreal Protokolü).' },
    { id: 'o6-2', unitId: 'unite-6', outcome: 'COĞ.11.6.2', points: 15, stem: 'Küresel iklim değişikliğine karşı "azaltım" ve "uyum" stratejileri arasındaki farkı birer somut örnekle açıklayınız.', answer: 'Azaltım sera gazı salımını kaynağında düşürür (ör. güneş/rüzgâr enerjisi kurulumu). Uyum ise mevcut ve olası iklim zararlarına hazırlanır (ör. kuraklığa dayanıklı tohum, sünger şehir, erken uyarı sistemleri).' },
    { id: 'o6-3', unitId: 'unite-6', outcome: 'COĞ.11.6.3', points: 15, stem: 'Türkiye’nin Falkenmark İndeksi’ne göre su durumunu belirtiniz; Türkiye’de su tasarrufu için alınabilecek 3 etkili önlemi yazınız.', answer: 'Türkiye kişi başı ~1.300 m³ su ile "su stresi" yaşayan ülkedir. Önlemler: (1) Tarımda (%77 pay) damla/yağmurlama sulamaya geçiş, (2) İklime uygun ürün deseni, (3) Yağmur suyu hasadı, gri su geri dönüşümü ve şebeke kayıp-kaçaklarının önlenmesi.' },

    { id: 'o7-1', unitId: 'unite-7', outcome: 'COĞ.11.7.1', points: 15, stem: 'Türkiye’nin kültürel hinterlandında yer alan 4 bölgeyi ve bu bölgelerle bağı güçlendiren 3 resmî kurumu yazınız.', answer: 'Bölgeler: Balkanlar, Kafkaslar, Türkistan (Orta Asya), KKTC, Orta Doğu, Afrika. Kurumlar: TİKA, TÜRKSOY, Yunus Emre Enstitüsü, YTB, Türkiye Maarif Vakfı.' },
    { id: 'o7-2', unitId: 'unite-7', outcome: 'COĞ.11.7.2', points: 15, stem: 'Hollanda’nın küçük yüz ölçümüne rağmen dünyanın en büyük 2. tarım ihracatçısı olmasını sağlayan 3 coğrafi/teknolojik faktörü açıklayınız.', answer: '1) Verimli delta ve polder ovaları ile ılıman okyanusal iklim, 2) Yüksek teknolojili akıllı cam seracılık ve Wageningen Ar-Ge desteği, 3) Güçlü üretici kooperatifçiliği ve Rotterdam Limanı lojistiği.' },
    { id: 'o7-3', unitId: 'unite-7', outcome: 'COĞ.11.7.3', points: 15, stem: 'Almanya ve Japonya’nın sanayileşme süreçlerini doğal kaynak ve coğrafi konum açısından karşılaştırınız.', answer: 'Almanya Ruhr taş kömürü ve kıta içi nehir/demir yolu ağıyla ağır sanayi kurmuştur; Japonya ise yer altı kaynağı fakiri bir ada ülkesi olduğu için ham madde ithal edip derin limanlı kıyı sanayisi ve yüksek insan kaynağı/teknolojiyle gelişmiştir.' }
  ];

  // Hazır Yazdırılabilir Tarama Testi ve MEB OYSS Yazılı Paketleri
  window.COG11.EXAM_PRESETS = [
    { id: 'p-u1', title: '1. Ünite Tarama Testi: Coğrafyanın Doğası', type: 'mcq', units: ['unite-1'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u2', title: '2. Ünite Tarama Testi: Mekânsal Bilgi Teknolojileri (Web CBS)', type: 'mcq', units: ['unite-2'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u3', title: '3. Ünite Tarama Testi: Su Kaynakları ve Mavi Vatan', type: 'mcq', units: ['unite-3'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u4', title: '4. Ünite Tarama Testi: Beşerî Sistemler ve Yerleşmeler', type: 'mcq', units: ['unite-4'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u5', title: '5. Ünite Tarama Testi: Ekonomik Faaliyetler ve Etkileri', type: 'mcq', units: ['unite-5'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u6', title: '6. Ünite Tarama Testi: Afetler ve Sürdürülebilir Çevre', type: 'mcq', units: ['unite-6'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-u7', title: '7. Ünite Tarama Testi: Bölgeler, Ülkeler ve Küresel Bağlantılar', type: 'mcq', units: ['unite-7'], count: 10, cols: 2, badge: 'Tarama Testi' },
    { id: 'p-y11', title: '1. Dönem 1. Ortak Yazılı (MEB OYSS — Açık Uçlu)', type: 'open', units: ['unite-1', 'unite-2'], count: 6, cols: 1, badge: 'OYSS Yazılı' },
    { id: 'p-y12', title: '1. Dönem 2. Ortak Yazılı (MEB OYSS — Açık Uçlu)', type: 'open', units: ['unite-2', 'unite-3', 'unite-4'], count: 8, cols: 1, badge: 'OYSS Yazılı' },
    { id: 'p-y21', title: '2. Dönem 1. Ortak Yazılı (MEB OYSS — Açık Uçlu)', type: 'open', units: ['unite-4', 'unite-5'], count: 6, cols: 1, badge: 'OYSS Yazılı' },
    { id: 'p-y22', title: '2. Dönem 2. Ortak Yazılı (MEB OYSS — Açık Uçlu)', type: 'open', units: ['unite-5', 'unite-6', 'unite-7'], count: 8, cols: 1, badge: 'OYSS Yazılı' },
    { id: 'p-genel', title: 'Yıl Sonu Genel Tarama Sınavı (Tüm 7 Ünite — 20 Soru)', type: 'mcq', units: ['unite-1', 'unite-2', 'unite-3', 'unite-4', 'unite-5', 'unite-6', 'unite-7'], count: 20, cols: 2, badge: 'Genel Sınav' }
  ];
})();
