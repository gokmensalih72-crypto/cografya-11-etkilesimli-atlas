/* Kitap Modülü: 0. Giriş (s.1–13), İçindekiler (s.7–8), Kitabın Tanıtımı (s.9–13), Kitap Sonu (s.266–282) */
(function () {
  window.COG11 = window.COG11 || {};
  const C = window.COG11;
  const SCHOOL = 'Habibullah Üstün Kız Anadolu İmam Hatip Lisesi';

  // Resmî MEB 11. Sınıf Coğrafya (2026–2027, 282 sayfa) sayfa numaralı içindekiler
  const TOC = [
    { id: 'tanitim', title: 'Kitabın Tanıtımı', page: 9, kind: 'guide' },
    {
      unit: 1, title: 'Coğrafyanın Doğası', page: 14, end: 29,
      items: [
        ['1.1. Mekânsal Sorunlar Karşısında Coğrafya Bilimi', 18, 'lesson', 0],
        ['Ölçme ve Değerlendirme', 26, 'quiz', 0]
      ]
    },
    {
      unit: 2, title: 'Mekânsal Bilgi Teknolojileri', page: 30, end: 51,
      items: [
        ['2.1. Web Tabanlı CBS Uygulamaları', 33, 'lesson', 0],
        ['Ölçme ve Değerlendirme', 47, 'quiz', 0]
      ]
    },
    {
      unit: 3, title: 'Doğal Sistemler ve Süreçler', page: 52, end: 81,
      items: [
        ['3.1. Su Kaynakları', 56, 'lesson', 0],
        ['3.2. Türkiye’deki Su Kaynaklarının Etkileri', 69, 'lesson', 1],
        ['Ölçme ve Değerlendirme', 76, 'quiz', 0]
      ]
    },
    {
      unit: 4, title: 'Beşerî Sistemler ve Süreçler', page: 82, end: 109,
      items: [
        ['4.1. Yerleşmelerin Mekânsal Organizasyonları', 85, 'lesson', 0],
        ['4.2. Yerleşmelerin Etki Alanları', 95, 'lesson', 1],
        ['Ölçme ve Değerlendirme', 103, 'quiz', 0]
      ]
    },
    {
      unit: 5, title: 'Ekonomik Faaliyetler ve Etkileri', page: 110, end: 175,
      items: [
        ['5.1. Tarımsal Faaliyetler ve Gıda Güvencesi', 114, 'lesson', 0],
        ['5.2. Tarım Uygulamalarında Sürdürülebilirlik', 122, 'lesson', 1],
        ['5.3. Stratejik ve Kritik Madenler', 138, 'lesson', 2],
        ['5.4. Enerji Kaynakları', 147, 'lesson', 3],
        ['5.5. Sanayileşmenin Mekânsal Etkileri', 156, 'lesson', 4],
        ['Ölçme ve Değerlendirme', 166, 'quiz', 0]
      ]
    },
    {
      unit: 6, title: 'Afetler ve Sürdürülebilir Çevre', page: 176, end: 225,
      items: [
        ['6.1. Gezegen Sınırı', 179, 'lesson', 0],
        ['6.2. Küresel İklim Değişikliği', 188, 'lesson', 1],
        ['6.3. Türkiye’de Suyun Sürdürülebilir Kullanımı', 197, 'lesson', 2],
        ['Ölçme ve Değerlendirme', 216, 'quiz', 0]
      ]
    },
    {
      unit: 7, title: 'Bölgeler, Ülkeler ve Küresel Bağlantılar', page: 226, end: 265,
      items: [
        ['7.1. Türkiye’nin Kültürel Hinterlandı', 230, 'lesson', 0],
        ['7.2. Tarımsal Üretim: Hollanda', 233, 'lesson', 1],
        ['7.3. Sanayileşme Süreci: Almanya ve Mısır', 238, 'lesson', 2],
        ['7.4. Madencilik Faaliyetleri: Avustralya', 246, 'lesson', 3],
        ['7.5. Enerji Kaynakları: Rusya ve Suudi Arabistan', 250, 'lesson', 4],
        ['Ölçme ve Değerlendirme', 260, 'quiz', 0]
      ]
    },
    { id: 'sozluk', title: 'Sözlük (54 Kavram)', page: 266, kind: 'back' },
    { id: 'kaynakca', title: 'Kaynakça', page: 269, kind: 'back' },
    { id: 'karekod', title: 'Cevap Anahtarı ve Görsel/E-İçerik Kaynakçası Karekodları', page: 274, kind: 'back' },
    { id: 'harita-idare', title: 'Türkiye’nin Mülki İdare Bölümleri ile Kara ve Deniz Komşuları Haritası', page: 275, kind: 'back' },
    { id: 'harita-turk', title: 'Türk Dünyası Haritası', page: 276, kind: 'back' },
    { id: 'harita-genel', title: 'Haritalar (Türkiye/Kıbrıs/Dünya & Dilsiz Haritalar)', page: 277, kind: 'back' }
  ];
  C.BOOK_TOC = TOC;

  // Resmî Ders Kitabı Sözlüğü (s. 266–268 — tüm 54 kavram, özgün ve bilimsel coğrafi tanımlarla)
  C.TEXTBOOK_GLOSSARY = [
    { term: 'Aerosol', def: 'Çapı 10 mikrondan küçük katı parçacıkların veya sıvı damlacıkların hava ya da gaz ortamında asılı kalmış durumu.' },
    { term: 'Ağır Sanayi', def: 'Demir-çelik, makine ve enerji ekipmanları gibi başka üretim araçlarını imal eden yüksek sermaye yoğun sanayi kolu.' },
    { term: 'Alaşım', def: 'Bir metalin diğer metaller veya elementlerle belirli oranlarda eritilerek birleştirilmesi sonucu oluşan yeni metalik malzeme.' },
    { term: 'Antimikrobiyal', def: 'Mikroorganizmaların gelişmesini durduran veya onları etkisiz hâle getiren kimyasal ya da biyolojik madde.' },
    { term: 'Banliyö', def: 'Ana kent merkezinin dışında veya çeperinde konumlanan, ulaşım hatlarıyla merkeze bağlı ağırlıklı olarak konut nitelikli yerleşim kuşağı.' },
    { term: 'Beyin Göçü', def: 'Yüksek eğitimli bilim insanı, mühendis ve uzmanların daha iyi araştırma veya yaşam koşulları amacıyla başka ülkelere yerleşmesi.' },
    { term: 'Delta', def: 'Akarsuyun taşıdığı alüvyonları deniz ya da göl kıyısında biriktirerek oluşturduğu verimli, çoğunlukla üçgen biçimli kıyı ovası.' },
    { term: 'Denge Profili', def: 'Akarsuyun uzun süreli aşındırmayla kaynaktan ağıza doğru eğimini düzenli ve içbükey biçimde azaltarak ulaştığı ideal yatak profili.' },
    { term: 'Diri Fay', def: 'Holosen döneminde (son 11.700 yıl) yüzey kırığı üretmiş ve gelecekte yeniden deprem oluşturma potansiyeli taşıyan aktif fay.' },
    { term: 'Doktrin', def: 'Bir devletin veya disiplinin temel ilkelerini, stratejik görüş ve yaklaşımlarını sistemli biçimde ortaya koyan öğreti.' },
    { term: 'Ekosistem', def: 'Belirli bir coğrafi alandaki canlı toplulukları ile cansız çevrenin enerji akışı ve madde döngüsüyle oluşturduğu etkileşimli bütün.' },
    { term: 'Emisyon', def: 'Doğal süreçler veya insan faaliyetleri sonucu atmosfere, suya ya da toprağa bırakılan gaz ve parçacık salımı.' },
    { term: 'Enerji Verimliliği', def: 'Üretim miktarını ve yaşam konforunu düşürmeden birim mal veya hizmet başına harcanan enerji miktarının azaltılması.' },
    { term: 'Finansman', def: 'Bir yatırımın, işletmenin veya projenin hayata geçirilmesi ve sürdürülmesi için gereken sermaye ile kredi kaynağının sağlanması.' },
    { term: 'Fonksiyon', def: 'Bir yerleşmenin, bölgenin veya yapının üstlendiği temel ekonomik, idari, kültürel ya da sosyal işlev.' },
    { term: 'Fosil Yakıt', def: 'Milyonlarca yıl önce yaşamış canlı kalıntılarının yer altında basınç ve sıcaklıkla dönüşmesiyle oluşan kömür, petrol ve doğal gaz gibi yenilenemez yakıtlar.' },
    { term: 'Galvaniz', def: 'Metal yüzeyleri paslanmaya ve aşınmaya karşı korumak amacıyla genellikle çinko ile kaplama işlemi.' },
    { term: 'Gayrisafi Millî Hasıla', def: 'Bir ülke vatandaşlarının bir yıl içinde yurt içi ve yurt dışında ürettiği nihai mal ve hizmetlerin piyasa değeri toplamı.' },
    { term: 'Genetik', def: 'Canlılardaki kalıtım özelliklerini, gen yapısını ve tür içi çeşitliliği inceleyen ya da bu yapıya ilişkin olan kavram.' },
    { term: 'Girdi', def: 'Üretim sürecinde mal veya hizmet elde etmek amacıyla kullanılan ham madde, enerji, emek ve sermaye unsurlarının bütünü.' },
    { term: 'Habitat', def: 'Bir bitki veya hayvan türünün doğal olarak yaşayıp üreyebildiği, beslenme ve barınma koşullarını bulduğu ekolojik ortam.' },
    { term: 'Ham Madde', def: 'Sanayide veya zanaatte işlenerek yeni bir ürüne dönüştürülmeden önceki doğal hâliyle kullanılan madde.' },
    { term: 'Hidrografya', def: 'Okyanuslar, denizler, göller, akarsular ve yer altı sularının dağılışını, özelliklerini ve insanla etkileşimini inceleyen coğrafya dalı.' },
    { term: 'Hidrosfer', def: 'Yeryüzündeki tüm sıvı, katı (buzul) ve gaz hâldeki su kütlelerini kapsayan su küre.' },
    { term: 'Hiyerarşi', def: 'Birimlerin veya yerleşmelerin büyüklük, önem ve sundukları hizmet çeşitliliğine göre basamaklı olarak sıralanışı.' },
    { term: 'Islah', def: 'Bitki, hayvan veya arazi verimliliğini ve kalitesini yükseltmek amacıyla uygulanan bilimsel iyileştirme çalışmaları.' },
    { term: 'İhracat', def: 'Bir ülkede üretilen mal ve hizmetlerin ekonomik kazanç karşılığında başka ülkelere satılması (dış satım).' },
    { term: 'İstihdam', def: 'Ekonomide iş gücünün çeşitli üretim ve hizmet alanlarında ücretli veya kendi hesabına çalıştırılması.' },
    { term: 'İşlev', def: 'Bir kentin, kurumun veya coğrafi unsurun konum ve yapı özellikleri gereği yerine getirdiği özgün görev (fonksiyon).' },
    { term: 'İthalat', def: 'Bir ülkenin kendi içinde üretmediği veya yetersiz kalan mal ve hizmetleri başka ülkelerden satın alması (dış alım).' },
    { term: 'Karstlaşma', def: 'Kireçtaşı, alçı taşı ve kaya tuzu gibi çözünebilir kayaçların suyla eriyerek mağara, obruk ve polye gibi şekilleri oluşturma süreci.' },
    { term: 'Korozyon', def: 'Metallerin veya yapı malzemelerinin su, nem, oksijen ve kimyasal maddelerle tepkimeye girerek zamanla aşınıp bozulması.' },
    { term: 'Küresel', def: 'Tek bir ülke veya bölgeyle sınırlı kalmayıp tüm Dünya ölçeğinde etki gösteren ve yaygınlaşan olgu.' },
    { term: 'KML', def: 'Coğrafi nokta, çizgi, alan ve katman bilgilerinin Web CBS ve sayısal haritalar arasında paylaşılmasını sağlayan XML tabanlı dosya biçimi.' },
    { term: 'Lagün', def: 'Bir koy veya körfez ağzının kıyı oku ya da kum setiyle denizden ayrılması sonucu oluşan sığ kıyı set gölü.' },
    { term: 'Lojistik', def: 'Ham madde ve ürünlerin üretim noktasından tüketiciye kadar depolama, taşıma ve dağıtım süreçlerinin planlı biçimde yönetilmesi.' },
    { term: 'Metropol', def: 'Nüfus yoğunluğu yüksek, çevresindeki çok sayıda yerleşmeyi ekonomik, kültürel ve ulaşım ağıyla etkisi altına alan büyük ana kent.' },
    { term: 'Monarşi', def: 'Devlet başkanlığının ve siyasi otoritenin çoğunlukla veraset yoluyla tek bir hükümdarda veya hanedanda toplandığı yönetim biçimi.' },
    { term: 'Nüfus Projeksiyonu', def: 'Doğurganlık, ölüm oranları ve göç eğilimlerine dayalı varsayımlarla gelecek dönemlerdeki nüfus büyüklüğü ve yapısının bilimsel tahmini.' },
    { term: 'Organize Sanayi', def: 'Ortak altyapı, ulaşım ve arıtma hizmetlerine sahip, birbiriyle uyumlu üretim tesislerinin planlı biçimde toplandığı sanayi bölgesi.' },
    { term: 'Otomasyon', def: 'Üretim ve kontrol süreçlerinin insan müdahalesini en aza indirecek şekilde makineler, sensörler ve yazılımlarla otomatik yürütülmesi.' },
    { term: 'Partikül', def: 'Havada asılı kalabilen çok küçük katı toz, kurum ve parçacıklar (özellikle PM2.5 ve PM10 hava kirliliği göstergeleri).' },
    { term: 'Reaktör', def: 'Kontrollü nükleer fisyon veya kimyasal tepkimenin gerçekleştirilerek ısı ve elektrik enerjisi üretildiği mühendislik ünitesi.' },
    { term: 'Rezerv', def: 'Jeolojik araştırmalarla varlığı ve miktarı hesaplanmış, günümüz teknolojisiyle çıkarılması mümkün yer altı maden veya enerji kaynağı.' },
    { term: 'Sera', def: 'Bitkilerin dış iklim koşullarından korunarak yıl boyunca sıcaklık, nem ve ışık kontrolü altında yetiştirildiği cam veya plastik örtülü yapı.' },
    { term: 'Sermaye', def: 'Üretim ve ticari faaliyetlerin kurulup büyütülmesinde kullanılan mali kaynaklar, makineler ve ekonomik değerlerin toplamı.' },
    { term: 'Sıcaklık Terselmesi', def: 'Normalde yükseldikçe azalması gereken hava sıcaklığının özellikle çukur alanlarda ve kış akşamlarında yükseldikçe artması (inversiyon).' },
    { term: 'Tematik', def: 'Belirli bir coğrafi konu, veri türü veya ortak tema üzerine odaklanan (ör. nüfus, yağış veya fay haritası).' },
    { term: 'Türbin', def: 'Akarsu, buhar, rüzgâr veya gazın hareket enerjisini mekanik dönme enerjisine çevirerek jeneratörde elektrik üreten sistem.' },
    { term: 'Ultraviyole', def: 'Görünür ışıktan daha kısa dalga boyuna sahip, ozon tabakası tarafından büyük ölçüde süzülen morötesi güneş ışınımı.' },
    { term: 'Üretim', def: 'Doğal kaynaklar, emek ve sermaye kullanılarak insanların ihtiyaçlarını karşılayacak mal ve hizmetlerin ortaya çıkarılması.' },
    { term: 'Yatırım', def: 'Ekonomik üretkenliği, altyapıyı ve hizmet kapasitesini artırmak amacıyla yeni tesis, teknoloji veya kaynaklara yapılan harcama.' },
    { term: 'Zemin', def: 'Yapıların ve yerleşmelerin üzerine kurulduğu kayaç, alüvyon veya toprak katmanlarının taşıma gücü ve jeolojik özelliği.' },
    { term: 'Zirve', def: 'Bir dağın, tepenin veya yüksek yeryüzü şeklinin deniz seviyesine göre en yüksek tepe noktası (doruk).' }
  ];

  const store = { tab: 'intro', pageSeen: {}, genMap: 'tr-fiziki', dilsizMode: 'tr', dilsizRevealed: {} };
  try { store.pageSeen = JSON.parse(localStorage.getItem('cog11_pages_v1') || '{}'); } catch (e) {}
  const markPage = (p) => { store.pageSeen[p] = 1; try { localStorage.setItem('cog11_pages_v1', JSON.stringify(store.pageSeen)); } catch (e) {} };

  function locate(page) {
    if (page <= 6) return { tab: 'intro' };
    if (page <= 8) return { tab: 'toc' };
    if (page <= 13) return { tab: 'guide' };
    for (const e of TOC) {
      if (e.unit && page >= e.page && page <= e.end) {
        let tab = 'lesson';
        let topicIndex = 0;
        (e.items || []).forEach((it) => {
          if (page >= it[1]) {
            tab = it[2];
            topicIndex = it[3] || 0;
          }
        });
        if (page < (e.items[0] ? e.items[0][1] : 0)) {
          tab = 'lesson';
          topicIndex = 0;
        }
        return { unit: e.unit, tab, topicIndex };
      }
    }
    if (page >= 266 && page <= 268) return { tab: 'back', sub: 'sozluk' };
    if (page >= 269 && page <= 273) return { tab: 'back', sub: 'kaynakca' };
    if (page === 274) return { tab: 'back', sub: 'karekod' };
    if (page === 275) return { tab: 'back', sub: 'harita-idare' };
    if (page === 276) return { tab: 'back', sub: 'harita-turk' };
    if (page === 277) { store.genMap = 'tr-fiziki'; return { tab: 'back', sub: 'harita-genel' }; }
    if (page === 278) { store.genMap = 'kibris'; return { tab: 'back', sub: 'harita-genel' }; }
    if (page === 279 || page === 280) { store.genMap = 'dunya'; return { tab: 'back', sub: 'harita-genel' }; }
    if (page === 281) { store.genMap = 'dilsiz'; store.dilsizMode = 'tr'; return { tab: 'back', sub: 'harita-genel' }; }
    if (page >= 282) { store.genMap = 'dilsiz'; store.dilsizMode = 'world'; return { tab: 'back', sub: 'harita-genel' }; }
    return { tab: 'back', sub: 'harita-genel' };
  }

  function tocHTML() {
    const row = (title, page, attrs, cls) => `<button type="button" class="toc-row ${cls || ''}" ${attrs}><span class="toc-title">${title}</span><span class="toc-dots"></span><span class="toc-page ${store.pageSeen[page] ? 'seen' : ''}">s. ${page}</span></button>`;
    return TOC.map((e) => {
      if (e.unit) {
        return `<div class="toc-unit">${row(`${e.unit}. Ünite: ${e.title}`, e.page, `data-go-page="${e.page}"`, 'toc-unit-row')}${e.items.map((it) => row(it[0], it[1], `data-go-page="${it[1]}"`, 'toc-sub')).join('')}</div>`;
      }
      return row(e.title, e.page, `data-go-page="${e.page}"`, 'toc-solo');
    }).join('');
  }

  function renderIntro() {
    return `
      <div class="intro-card"><h3>İstiklâl Marşı</h3>
      <div class="poem">Korkma, sönmez bu şafaklarda yüzen al sancak;<br>Sönmeden yurdumun üstünde tüten en son ocak.<br>O benim milletimin yıldızıdır, parlayacak;<br>O benimdir, o benim milletimindir ancak.<br><br>Çatma, kurban olayım, çehreni ey nazlı hilâl!<br>Kahraman ırkıma bir gül! Ne bu şiddet, bu celâl?<br>Sana olmaz dökülen kanlarımız sonra helâl,<br>Hakkıdır, Hakk’a tapan, milletimin istiklâl.<br><br><em>Mehmet Âkif ERSOY</em></div></div>
      <div class="intro-card"><h3>Bu Uygulama Hakkında</h3><p>${SCHOOL} · Coğrafya Öğretmeni <strong>Salih GÖKMEN</strong> için hazırlanmış; MEB Türkiye Yüzyılı Maarif Modeli 2026–2027 <strong>11. Sınıf Coğrafya ders kitabının (7 ünite, 138 ders saati, 282 sayfa)</strong> konu akışı, vaka örnekleri, güncel istatistikleri, etkinlik kurguları, 54 kavramlık sözlüğü ve 8 harita ekiyle <strong>%100 uyumlu</strong> etkileşimli ders uygulamasıdır.</p><p class="map-note" style="margin-top:8px">Telif haklarına saygı kapsamında tüm konu anlatımları, tanımlar, sorular ve şematik SVG haritalar özgün eğitsel içeriklerle hazırlanmıştır.</p></div>`;
  }

  function renderGuide() {
    const cards = [
      ['🏁', 'Ünite Kapağı, Amaçlar & Öğrenme Kanıtları', 'Her ünite; alt başlıklar, ünite amaçları, ders saati ve “Ünitede Sizden İstenenler” özetiyle açılır.'],
      ['🔑', 'Anahtar Kavramlar (s. 15–227)', 'Her ünitenin resmî kitap anahtar kavramları etiket kartları ve 54 maddelik Kitap Sözlüğü ile birlikte sunulur.'],
      ['💭', 'Başlarken / Konuya Başlarken', 'Ön bilgileri yoklayan hazırlık soruları ve vaka haberleriyle (Obruk, Fırat, Akşehir Gölü, TİKA vb.) derse geçiş.'],
      ['🕓', 'Haftada 4 Ders Saati Simgesi', 'Resmî kitaptaki 4 saatlik programa özgü konular (4.2, 5.2, 5.3, 5.5, 6.2, 6.3, 7.2–7.5) üst menüdeki 2/4 Saat seçicisiyle ayrılır.'],
      ['📰', 'Okuma Parçası & Bilgi Kutuları', 'Dünya Limit Aşım Günü (s. 184), Kirlilik Sığınağı (s. 195), Türkiye Akarsularının 7 Özelliği (s. 61) ve vaka incelemeleri büyütülebilir kartlardadır.'],
      ['🧭', 'Gelecek Derse Hazırlık', 'Araştırma grupları, veri kaynakları ve sınıf öncesi görev yönlendirmeleri konu ödev kutularında yer alır.'],
      ['✏️', 'Uygulama, Etkinlik & Çalışma Yaprağı', 'Eşleştirme, 12 maddelik D/Y, 9 ve 12 kutucuklu Yapılandırılmış Grid ile A4 yazdırılabilir dijital çalışma yaprakları.'],
      ['📋', 'Bütüncül & Analitik Dereceli Puanlama Anahtarı', 'Performans görevleri için kitabın puan ağırlıklarına (100 puan) uygun rubrikler ile Kontrol Listesi, Grup ve Öz Değerlendirme Formları.'],
      ['📝', 'Ünite Ölçme, Yazılı Senaryoları & Denemeler', '7×60 çoktan seçmeli soru, 61 açık uçlu soru, 8 MEB yazılı senaryosu ve 3 süreli deneme; tamamı A4 PDF yazdırılabilir.'],
      ['📱', 'Karekod ve E-İçerik Kısayolları', 'Cevap anahtarları, OGM Materyal CBS Platformu, EBA, Su Verimliliği portalı ve kitap sonu haritaları tek tıkla erişime açıktır.']
    ];
    return `<div class="guide-grid">${cards.map((c) => `<div class="intro-card guide-card"><div class="guide-ico">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('')}</div>
      <div class="intro-card"><h3>Akıllı Tahtada Nasıl Kullanılır?</h3><ul class="lesson-bullets"><li>Herhangi bir kartın <b>sağ alt köşesindeki ⤢ tutamacını</b> sürükleyin ya da dokunun: kart tam ekran sunuma geçer.</li><li>Kapatmak için sağ üstteki <b>Küçült / Geri Dön</b> düğmesine, koyu arka plana dokunun veya ESC’ye basın.</li><li>Her konunun altındaki <b>Pekiştirme Soruları</b> bölümünde <b>Tahtaya Yansıt</b> ile soru dev puntolarla açılır.</li><li>Üst menüden <b>Tahta Modu</b>’nu açarak yazıları büyütün, kalem ve fosforlu işaretleyiciyi kullanın; <b>Dilsiz Harita</b> ekranında numaralara dokunarak sınıf içi quiz yapın.</li></ul></div>`;
  }

  function mapIdare() {
    return `<div class="map-card"><svg viewBox="0 0 800 460" class="book-map" style="background:#d6ecf3">
      <path d="${C.TURKEY_PATH || ''}" fill="#f5eedf" stroke="#5f5849" stroke-width="2"/>
      <g font-size="13" font-weight="700" fill="#16506b">
      <text x="300" y="60">KARADENİZ</text><text x="60" y="330">EGE DENİZİ</text><text x="300" y="420">AKDENİZ</text><text x="160" y="138" font-size="10">Marmara</text></g>
      <g font-size="12" fill="#7a3a1d" font-weight="700">
      <text x="14" y="80">Yunanistan</text><text x="60" y="28">Bulgaristan</text><text x="580" y="52">Gürcistan</text><text x="650" y="96">Ermenistan</text><text x="690" y="146">Nahçıvan (Az.)</text><text x="705" y="196">İran</text><text x="600" y="262">Irak</text><text x="470" y="278">Suriye</text></g>
      <text x="390" y="200" font-size="15" font-weight="800" fill="#162432" text-anchor="middle">TÜRKİYE · 81 İl</text>
      <text x="390" y="220" font-size="11" fill="#444" text-anchor="middle">8 Kara Komşusu · 3 Çevre Deniz · 2 Stratejik Boğaz</text></svg>
      <p class="map-note">Şematik mülki idare ve komşuluk haritası (s. 275 teması). İl sınırları, plaka ve İBBS sorguları için 2. Ünite Web CBS Laboratuvarını kullanabilirsiniz.</p></div>`;
  }

  function mapTurk() {
    const P = [['Türkiye', 35, 39], ['Azerbaycan', 48, 40.5], ['Kazakistan', 67, 48], ['Özbekistan', 64, 41], ['Türkmenistan', 58, 39], ['Kırgızistan', 74.5, 41.5], ['KKTC', 33.4, 35.2]];
    const x = (lon) => 40 + ((lon - 20) / 70) * 720, y = (lat) => 40 + ((56 - lat) / 26) * 340;
    const republics = ['Gagavuz Yeri (Moldova)', 'Karaçay-Çerkesya', 'Kabardin-Balkarya', 'Dağıstan', 'Çuvaşistan', 'Tataristan', 'Başkurt (Başkurdistan)', 'Karakalpakistan (Özbekistan)', 'Altay', 'Hakasya'];
    const communities = ['a) Balkan Türkleri', 'b) Yunanistan (Batı Trakya)', 'c) Bulgaristan', 'ç) Kosova & K. Makedonya', 'd) Bosna-Hersek', 'e) Romanya (Dobruca)', 'f) Kırım Tatarları', 'g) Ahıska Türkleri', 'ğ) Irak (Türkmeneli)', 'h) Suriye (Bayırbucak)', 'ı) İran Türkleri', 'i) Afganistan Türkmen/Özbekleri', 'j) Doğu Türkistan (Uygurlar)', 'k–l) Sibirya & Saha/Yakut Toplulukları'];
    return `<div class="map-card"><svg viewBox="0 0 800 420" class="book-map" style="background:#eaf3e2">
      <g stroke="#b9c9a8" stroke-width="1">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${40 + i * 102.8}" y1="40" x2="${40 + i * 102.8}" y2="380"/>`).join('')}${[0, 1, 2, 3].map((i) => `<line x1="40" y1="${40 + i * 113}" x2="760" y2="${40 + i * 113}"/>`).join('')}</g>
      <path d="M ${x(35)},${y(39)} ${P.slice(1, 6).map((p) => `L ${x(p[1])},${y(p[2])}`).join(' ')}" stroke="#be5430" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
      <line x1="${x(35)}" y1="${y(39)}" x2="${x(33.4)}" y2="${y(35.2)}" stroke="#be5430" stroke-width="2.5" stroke-dasharray="4 4"/>
      ${P.map((p) => `<circle cx="${x(p[1])}" cy="${y(p[2])}" r="9" fill="#be5430" stroke="#fff" stroke-width="2"/><text x="${x(p[1])}" y="${y(p[2]) - 14}" text-anchor="middle" font-size="13" font-weight="700" fill="#162432">${p[0]}</text>`).join('')}
      <text x="400" y="408" text-anchor="middle" font-size="12" fill="#555">7 Bağımsız Türk Devleti · Şematik Orta Koridor Bağlantısı (20°D – 90°D · 30°K – 56°K)</text></svg>
      <div class="turk-legend-grid">
        <div class="callout-box tip"><h4>10 Türk Cumhuriyeti / Özerk Bölgesi (s. 276)</h4><div class="keywords-row">${republics.map((r) => `<span class="keyword-tag">${r}</span>`).join('')}</div></div>
        <div class="callout-box example"><h4>14 Türk Topluluğu / Kültürel Sahalar</h4><div class="keywords-row">${communities.map((c) => `<span class="keyword-tag">${c}</span>`).join('')}</div></div>
      </div>
      <p class="map-note">Ortak dil, tarih ve kültür bağı bulunan Türk dünyasının 7 bağımsız devleti, 10 özerk cumhuriyet/bölgesi ve başlıca toplulukları (s. 276 şematik rehberi).</p></div>`;
  }

  function renderSubTrFiziki() {
    return `<div class="map-card"><svg viewBox="0 0 800 390" class="book-map" style="background:linear-gradient(180deg,#cfeaf3 0%,#e5f3f7 100%)">
      <path d="${C.TURKEY_PATH || ''}" fill="#eadcb5" stroke="#5f5849" stroke-width="2"/>
      <!-- Yükselti kuşakları (şematik) -->
      <path d="M 180,108 L 620,108 L 605,134 L 195,134 Z" fill="#8b5a2b" opacity="0.45"/>
      <path d="M 175,260 L 520,256 L 510,282 L 195,288 Z" fill="#8b5a2b" opacity="0.45"/>
      <ellipse cx="645" cy="175" rx="95" ry="68" fill="#7a4424" opacity="0.38"/>
      <ellipse cx="360" cy="195" rx="145" ry="52" fill="#d9c082" opacity="0.55"/>
      <!-- Ovalar (yeşil) -->
      <ellipse cx="458" cy="272" rx="34" ry="18" fill="#5da665" opacity="0.78"/>
      <ellipse cx="418" cy="84" rx="22" ry="12" fill="#5da665" opacity="0.78"/>
      <ellipse cx="330" cy="222" rx="32" ry="16" fill="#5da665" opacity="0.65"/>
      <!-- Akarsular -->
      <g stroke="#1b8ab3" stroke-width="2.6" fill="none">
        <path d="M 480,150 Q 430,210 385,170 T 418,86"/>
        <path d="M 225,175 Q 250,150 245,98"/>
        <path d="M 615,155 Q 555,215 548,278"/>
        <path d="M 642,205 Q 672,240 692,272"/>
      </g>
      <!-- Göller -->
      <ellipse cx="695" cy="205" rx="20" ry="12" fill="#2c84a8"/>
      <ellipse cx="362" cy="206" rx="12" ry="16" fill="#6fb4cc"/>
      <ellipse cx="295" cy="246" rx="10" ry="7" fill="#1b8ab3"/>
      <!-- Etiketler -->
      <g font-size="10.5" font-weight="800" fill="#3a210f">
        <text x="315" y="122">Kuzey Anadolu Dağları</text>
        <text x="580" y="102">Kaçkar (3.937 m)</text>
        <text x="698" y="148">▲ Ağrı (5.137 m)</text>
        <text x="278" y="275">Toros Dağları</text>
      </g>
      <g font-size="10" font-weight="700" fill="#144d23">
        <text x="418" y="88" text-anchor="middle">Bafra</text>
        <text x="458" y="276" text-anchor="middle">Çukurova</text>
        <text x="318" y="226" text-anchor="middle">Konya O.</text>
      </g>
      <g font-size="9.5" font-weight="700" fill="#0d4e66">
        <text x="425" y="158">Kızılırmak</text><text x="230" y="138">Sakarya</text>
        <text x="562" y="246">Fırat</text><text x="646" y="242">Dicle</text>
        <text x="695" y="189" text-anchor="middle">Van G.</text><text x="362" y="186" text-anchor="middle">Tuz G.</text><text x="295" y="234" text-anchor="middle">Beyşehir</text>
      </g>
      <text x="30" y="366" font-size="10" fill="#444">Batıdan doğuya yükselti artar (Doğu Anadolu yüksek platoları).</text>
    </svg><p class="map-note">Şematik Türkiye Fiziki Haritası (s. 277 teması): başlıca sıradağlar, volkanik doruk, delta ve iç ovalar, önemli akarsular ve göller.</p></div>`;
  }

  function renderSubKibris() {
    return `<div class="map-card"><svg viewBox="0 0 800 360" class="book-map" style="background:linear-gradient(180deg,#c5e5f2 0%,#d9f0f7 100%)">
      <text x="400" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0d6977" letter-spacing="3">DOĞU AKDENİZ (ANAMUR YÖNÜ)</text>
      <!-- KKTC Su Temin hattı -->
      <path d="M 380,48 Q 375,85 368,125" stroke="#be5430" stroke-width="3" stroke-dasharray="6 4" fill="none"/>
      <text x="392" y="84" font-size="10.5" font-weight="800" fill="#be5430">KKTC Su Temin Hattı (80 km)</text>
      <!-- Kıbrıs Ada Şematik Poligonu -->
      <path d="M 185,205 L 250,155 L 340,126 L 470,118 L 620,76 L 650,70 L 635,96 L 560,145 L 548,188 L 562,216 L 520,235 L 430,275 L 320,295 L 220,272 L 175,242 Z" fill="#efe3c0" stroke="#5f5849" stroke-width="2.2"/>
      <!-- Girne / Beşparmak Dağları -->
      <path d="M 278,150 Q 410,122 570,108" stroke="#8b5a2b" stroke-width="11" stroke-linecap="round" opacity="0.5" fill="none"/>
      <text x="425" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#4a2b11">Girne (Beşparmak) Dağları</text>
      <!-- Mesarya Ovası -->
      <ellipse cx="425" cy="182" rx="108" ry="26" fill="#5da665" opacity="0.58"/>
      <text x="425" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#144d23">Mesarya Ovası</text>
      <!-- Trodos Dağları -->
      <ellipse cx="322" cy="240" rx="68" ry="28" fill="#7a4424" opacity="0.52"/>
      <text x="322" y="244" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Trodos Dağları</text>
      <!-- Yerleşmeler -->
      <g fill="#be5430" stroke="#fff" stroke-width="1.6">
        <circle cx="388" cy="166" r="6"/><circle cx="362" cy="128" r="5.5"/><circle cx="534" cy="176" r="5.5"/>
      </g>
      <g font-size="11" font-weight="800" fill="#162432">
        <text x="398" y="164">Lefkoşa</text><text x="320" y="122">Girne</text><text x="498" y="164">Gazimağusa</text>
      </g>
      <text x="618" y="120" font-size="10" font-weight="700" fill="#5f5849">Karpaz Yarımadası</text>
    </svg><p class="map-note">Şematik Kıbrıs Adası Fiziki Haritası (s. 278 teması): Girne/Beşparmak Dağları, Mesarya Ovası, Trodos Dağları, başlıca şehirler ve Alaköprü–Geçitköy Su Temin Hattı.</p></div>`;
  }

  function renderSubDunya() {
    const continents = [
      ['Kuzey Amerika', 175, 118], ['Güney Amerika', 255, 250], ['Avrupa', 420, 96],
      ['Afrika', 435, 200], ['Asya', 585, 118], ['Avustralya', 670, 265], ['Antarktika', 410, 355]
    ];
    const oceans = [
      ['BÜYÜK OKYANUS', 78, 210], ['ATLAS OKYANUSU', 318, 178], ['HİNT OKYANUSU', 562, 236],
      ['KUZEY (ARKTİK) OKYANUSU', 410, 30], ['GÜNEY OKYANUSU', 410, 326]
    ];
    const straits = [
      ['Kiel Kanalı', 416, 82], ['Kerç Boğazı', 480, 96], ['Süveyş Kanalı', 468, 148],
      ['Hürmüz Boğazı', 524, 152], ['Malakka Boğazı', 626, 198], ['Panama Kanalı', 202, 184]
    ];
    const unit7 = [
      ['Hollanda', 402, 88], ['Almanya', 422, 92], ['Mısır', 462, 152],
      ['Suudi Arabistan', 504, 162], ['Rusya', 565, 72], ['Avustralya', 670, 265]
    ];
    return `<div class="map-card"><svg viewBox="0 0 800 380" class="book-map" style="background:linear-gradient(180deg,#d2ebf4 0%,#e5f4f8 100%)">
      <!-- Şematik kıta kütleleri -->
      <path d="M 85,78 L 245,62 L 265,120 L 210,178 L 160,170 L 105,128 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 212,188 L 278,195 L 302,248 L 258,312 L 222,288 L 205,232 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 380,68 L 478,62 L 485,118 L 385,122 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 385,134 L 478,136 L 502,190 L 458,282 L 415,274 L 382,202 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 480,58 L 690,62 L 712,145 L 650,202 L 548,188 L 492,135 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 622,240 L 716,238 L 722,292 L 626,294 Z" fill="#e5d9b8" stroke="#7d725b"/>
      <path d="M 160,340 L 660,340 L 690,368 L 130,368 Z" fill="#f5f8fa" stroke="#99b0ba"/>
      ${oceans.map((o) => `<text x="${o[1]}" y="${o[2]}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0d6977" opacity="0.82">${o[0]}</text>`).join('')}
      ${continents.map((c) => `<text x="${c[1]}" y="${c[2]}" text-anchor="middle" font-size="11" font-weight="800" fill="#463e2e">${c[0]}</text>`).join('')}
      ${unit7.map((u) => `<circle cx="${u[1]}" cy="${u[2]}" r="4.2" fill="#be5430" stroke="#fff" stroke-width="1"/>`).join('')}
      ${straits.map((s) => `<g><rect x="${s[1] - 3}" y="${s[2] - 3}" width="6" height="6" fill="#0d6977" stroke="#fff" stroke-width="0.9"/><text x="${s[1]}" y="${s[2] - 7}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#162432">${s[0]}</text></g>`).join('')}
      <text x="400" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#555">● 7. Ünite Örnek Ülkeleri (Hollanda, Almanya, Mısır, S. Arabistan, Rusya, Avustralya) · ■ Stratejik Boğaz ve Kanallar</text>
    </svg><p class="map-note">Şematik Dünya Siyasi &amp; Fiziki Haritası (s. 279–280 teması): 7 kıta, 5 okyanus, küresel su yolları (Süveyş, Hürmüz, Kerç, Kiel, Malakka, Panama) ve 7. Ünite örnek ülkeleri.</p></div>`;
  }

  function renderSubDilsiz() {
    const mode = store.dilsizMode || 'tr';
    const trPins = [
      { id: 'tr1', n: 1, x: 698, y: 148, label: 'Ağrı Dağı (5.137 m — Türkiye’nin en yüksek doruğu)' },
      { id: 'tr2', n: 2, x: 458, y: 272, label: 'Çukurova Deltası (Seyhan–Ceyhan)' },
      { id: 'tr3', n: 3, x: 362, y: 206, label: 'Tuz Gölü (Kapalı havza, tuzlu)' },
      { id: 'tr4', n: 4, x: 695, y: 205, label: 'Van Gölü (En büyük göl, sodalı)' },
      { id: 'tr5', n: 5, x: 295, y: 246, label: 'Beyşehir Gölü (En büyük tatlı su gölü)' },
      { id: 'tr6', n: 6, x: 425, y: 148, label: 'Kızılırmak (Sınırlarımızdaki en uzun akarsu)' },
      { id: 'tr7', n: 7, x: 562, y: 240, label: 'Fırat Nehri (Sınıraşan su, GAP)' },
      { id: 'tr8', n: 8, x: 230, y: 170, label: 'Kırka / Emet / Bigadiç Bor Havzası' }
    ];
    const worldPins = [
      { id: 'w1', n: 1, x: 404, y: 86, label: 'Hollanda (129 milyar € tarım ihracatı)' },
      { id: 'w2', n: 2, x: 426, y: 96, label: 'Almanya (Ruhr, Kiel Kanalı, %84 sanayi ihracatı)' },
      { id: 'w3', n: 3, x: 462, y: 152, label: 'Mısır & Süveyş Kanalı (~20 bin gemi/yıl)' },
      { id: 'w4', n: 4, x: 506, y: 166, label: 'Suudi Arabistan (Petrol ihracatında 1., Vizyon 2030)' },
      { id: 'w5', n: 5, x: 568, y: 74, label: 'Rusya (Doğal gaz rezervinde %22 ile 1.)' },
      { id: 'w6', n: 6, x: 672, y: 266, label: 'Avustralya (Lityum %40,8 · Demir %37,7)' },
      { id: 'w7', n: 7, x: 526, y: 152, label: 'Hürmüz Boğazı (Küresel petrol geçiş kapısı)' },
      { id: 'w8', n: 8, x: 478, y: 98, label: 'Kerç Boğazı (15 Aralık 2024 tanker sızıntısı)' }
    ];
    const pins = mode === 'tr' ? trPins : worldPins;
    const revealedCount = pins.filter((p) => store.dilsizRevealed[p.id]).length;
    const svgInner = mode === 'tr'
      ? `<path d="${C.TURKEY_PATH || ''}" fill="#f1e8d2" stroke="#5f5849" stroke-width="2"/><ellipse cx="695" cy="205" rx="19" ry="11" fill="#89c2d9"/><ellipse cx="362" cy="206" rx="11" ry="15" fill="#9ccfe0"/>`
      : `<path d="M 85,78 L 245,62 L 265,120 L 210,178 L 160,170 L 105,128 Z" fill="#eae0c7" stroke="#7d725b"/><path d="M 212,188 L 278,195 L 302,248 L 258,312 L 222,288 L 205,232 Z" fill="#eae0c7" stroke="#7d725b"/><path d="M 380,68 L 478,62 L 485,118 L 385,122 Z" fill="#eae0c7" stroke="#7d725b"/><path d="M 385,134 L 478,136 L 502,190 L 458,282 L 415,274 L 382,202 Z" fill="#eae0c7" stroke="#7d725b"/><path d="M 480,58 L 690,62 L 712,145 L 650,202 L 548,188 L 492,135 Z" fill="#eae0c7" stroke="#7d725b"/><path d="M 622,240 L 716,238 L 722,292 L 626,294 Z" fill="#eae0c7" stroke="#7d725b"/>`;

    return `<div class="map-card">
      <div class="dilsiz-toolbar">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm ${mode === 'tr' ? 'btn-primary' : ''}" data-dmode="tr">s. 281 Dilsiz Türkiye Haritası</button>
          <button type="button" class="btn btn-sm ${mode === 'world' ? 'btn-primary' : ''}" data-dmode="world">s. 282 Dilsiz Dünya Haritası</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm" id="dilsiz-show-all">Tümünü Göster (${revealedCount}/${pins.length})</button>
          <button type="button" class="btn btn-sm" id="dilsiz-hide-all">Tümünü Gizle</button>
        </div>
      </div>
      <svg viewBox="0 0 800 ${mode === 'tr' ? 390 : 350}" class="book-map" style="background:#d6ecf3">
        ${svgInner}
        ${pins.map((p) => {
          const on = Boolean(store.dilsizRevealed[p.id]);
          return `<g class="dilsiz-pin" data-dpin="${p.id}" style="cursor:pointer">
            <circle cx="${p.x}" cy="${p.y}" r="${on ? 14 : 12}" fill="${on ? '#267652' : '#be5430'}" stroke="#fff" stroke-width="2.2"/>
            <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${p.n}</text>
          </g>`;
        }).join('')}
      </svg>
      <div class="dilsiz-answers">
        ${pins.map((p) => {
          const on = Boolean(store.dilsizRevealed[p.id]);
          return `<button type="button" class="dilsiz-ans-btn ${on ? 'revealed' : ''}" data-dpin="${p.id}"><strong>${p.n}</strong><span>${on ? p.label : 'Görmek için dokunun…'}</span></button>`;
        }).join('')}
      </div>
      <p class="map-note">Akıllı tahtada sınıf içi uygulama için numaralı pinlere veya alttaki kartlara dokunarak yer şekli/ülke adını açıp kapatabilirsiniz (s. 281–282 dilsiz harita temaları).</p>
    </div>`;
  }

  function renderGenMaps() {
    const gm = store.genMap || 'tr-fiziki';
    const subTabs = [
      ['tr-fiziki', 's.277 Türkiye Fiziki'],
      ['kibris', 's.278 Kıbrıs Fiziki'],
      ['dunya', 's.279–280 Dünya Siyasi & Fiziki'],
      ['dilsiz', 's.281–282 Dilsiz Harita Quiz']
    ];
    let inner = '';
    if (gm === 'tr-fiziki') inner = renderSubTrFiziki();
    else if (gm === 'kibris') inner = renderSubKibris();
    else if (gm === 'dunya') inner = renderSubDunya();
    else inner = renderSubDilsiz();

    return `<div class="intro-card" style="padding:14px">
      <div class="tabs-bar" style="margin-bottom:12px">
        ${subTabs.map((t) => `<button type="button" class="tab-btn ${t[0] === gm ? 'active' : ''}" data-gmap="${t[0]}">${t[1]}</button>`).join('')}
      </div>
      ${inner}
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-primary" data-nav="labs-hub">7 Ünite Etkileşimli Laboratuvarlarını Aç →</button>
      </div>
    </div>`;
  }

  function renderBack(sub) {
    sub = sub || 'sozluk';
    const tabs = [
      ['sozluk', 'Sözlük (s.266)'],
      ['kaynakca', 'Kaynakça (s.269)'],
      ['karekod', 'Karekod (s.274)'],
      ['harita-idare', 'Mülki İdare (s.275)'],
      ['harita-turk', 'Türk Dünyası (s.276)'],
      ['harita-genel', 'Haritalar (s.277–282)']
    ];
    let body = '';
    if (sub === 'sozluk') {
      body = `<div class="intro-card"><h3>Resmî Ders Kitabı Sözlüğü (s. 266–268 · 54 Kavram)</h3><p>Aerosol’den zirveye kadar ders kitabının sözlüğünde yer alan <strong>54 kavramın tamamı</strong>, ünite anahtar kavramlarıyla birleştirilmiş ve aranabilir biçimde Sözlük ekranına eklenmiştir.</p><button class="btn btn-primary" data-nav="glossary">Sözlüğü Aç ve Filtrele →</button></div>`;
    } else if (sub === 'kaynakca') {
      body = `<div class="intro-card"><h3>Bilimsel Kaynakça ve Kurumsal Veri Portalları (s. 269–273)</h3><ul class="lesson-bullets">
        <li><strong>MEB (2026–2027):</strong> Türkiye Yüzyılı Maarif Modeli 11. Sınıf Coğrafya Dersi Öğretim Programı ve Ders Kitabı (ISBN 978-975-11-9922-5).</li>
        <li><strong>Ulusal Kurumlar ve Veri Kaynakları:</strong> TÜİK, MTA Yerbilimleri Portalı, TKGM Parsel Sorgulama, DSİ, ÇŞİDB, Tarım ve Orman Bakanlığı (<code>suverimliligi.gov.tr</code>), TARM (Gaziantep CBS), SERKA (Iğdır Temiz Hava Eylem Planı), MGM, AFAD, OGM Materyal CBS Platformu.</li>
        <li><strong>Uluslararası Kuruluşlar:</strong> BM, FAO, UNEP (Akdeniz Plastik Eylem Planı), IPCC, WWF Türkiye (Su Ayak İzi), GFN (Küresel Ayak İzi Ağı — Dünya Limit Aşım Günü), IEA, USGS.</li>
      </ul><p class="map-note">Uygulamadaki anlatımlar, sorular ve şematik haritalar resmî verilere dayalı özgün içeriklerdir.</p></div>`;
    } else if (sub === 'karekod') {
      body = `<div class="intro-card"><h3>Karekod ve E-İçerik Kısayolları (s. 274)</h3><p>Ders kitabındaki dijital kaynak, cevap anahtarı ve etkileşimli harita portallarına hızlı erişim:</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><a class="btn btn-primary" target="_blank" rel="noopener" href="https://tymm.meb.gov.tr">MEB TYMM Programlar</a><a class="btn" target="_blank" rel="noopener" href="https://ogmmateryal.eba.gov.tr">OGM Materyal &amp; CBS</a><a class="btn" target="_blank" rel="noopener" href="https://www.eba.gov.tr">EBA</a><a class="btn" target="_blank" rel="noopener" href="https://www.suverimliligi.gov.tr/suayakizi/">Su Verimliliği Portalı</a><button class="btn" data-nav="exams-hub">Cevap Anahtarlı Testler</button></div></div>`;
    } else if (sub === 'harita-idare') body = mapIdare();
    else if (sub === 'harita-turk') body = mapTurk();
    else body = renderGenMaps();
    return `<div class="tabs-bar">${tabs.map((t) => `<button class="tab-btn ${t[0] === sub ? 'active' : ''}" data-back="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;
  }

  C.renderBook = function (main, st) {
    const tab = st.bookTab || 'intro';
    const tabs = [['intro', 'Ön Sayfalar (s.1–6)'], ['toc', 'İçindekiler (s.7–8)'], ['guide', 'Kitabın Tanıtımı (s.9–13)'], ['back', 'Kitap Sonu (s.266–282)']];
    let body = '';
    if (tab === 'intro') body = renderIntro();
    else if (tab === 'toc') body = `<div class="toc-card"><div class="toc-jump"><label>Sayfaya git: <input type="number" id="page-jump" min="1" max="282" placeholder="1–282"></label><button class="btn btn-primary" id="page-jump-go">Git</button><span class="map-note">Yeşil sayfa numaraları ziyaret ettikleriniz.</span></div>${tocHTML()}</div>`;
    else if (tab === 'guide') body = renderGuide();
    else body = renderBack(st.bookSub);

    main.innerHTML = `<div class="section-head"><div><span class="kicker">0. GİRİŞ · ${SCHOOL.toUpperCase('tr-TR')}</span><h2>11. Sınıf Coğrafya Ders Kitabı</h2><p>Türkiye Yüzyılı Maarif Modeli · 7 Ünite · 138 Ders Saati · 282 sayfa planı</p></div></div>
      <div class="tabs-bar">${tabs.map((t) => `<button class="tab-btn ${t[0] === tab ? 'active' : ''}" data-btab="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;

    main.querySelectorAll('[data-btab]').forEach((b) => b.addEventListener('click', () => { st.bookTab = b.dataset.btab; C.rerender(); }));
    main.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => { st.bookSub = b.dataset.back; C.rerender(); }));
    main.querySelectorAll('[data-gmap]').forEach((b) => b.addEventListener('click', () => { store.genMap = b.dataset.gmap; C.rerender(); }));
    main.querySelectorAll('[data-dmode]').forEach((b) => b.addEventListener('click', () => { store.dilsizMode = b.dataset.dmode; C.rerender(); }));
    main.querySelectorAll('[data-dpin]').forEach((el) => el.addEventListener('click', () => {
      const id = el.dataset.dpin;
      store.dilsizRevealed[id] = !store.dilsizRevealed[id];
      C.rerender();
    }));
    const sa = main.querySelector('#dilsiz-show-all');
    if (sa) sa.addEventListener('click', () => {
      ['tr1','tr2','tr3','tr4','tr5','tr6','tr7','tr8','w1','w2','w3','w4','w5','w6','w7','w8'].forEach((k) => { if (k.startsWith(store.dilsizMode === 'tr' ? 'tr' : 'w')) store.dilsizRevealed[k] = true; });
      C.rerender();
    });
    const ha = main.querySelector('#dilsiz-hide-all');
    if (ha) ha.addEventListener('click', () => {
      ['tr1','tr2','tr3','tr4','tr5','tr6','tr7','tr8','w1','w2','w3','w4','w5','w6','w7','w8'].forEach((k) => { if (k.startsWith(store.dilsizMode === 'tr' ? 'tr' : 'w')) delete store.dilsizRevealed[k]; });
      C.rerender();
    });
    main.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => C.navigate(b.dataset.nav)));
    const go = (page) => {
      page = Number(page); if (!page || page < 1 || page > 282) return;
      markPage(page);
      const loc = locate(page);
      if (loc.unit) C.openUnitTab(loc.unit, loc.tab, loc.topicIndex || 0);
      else { st.bookTab = loc.tab; if (loc.sub) st.bookSub = loc.sub; C.rerender(); }
    };
    main.querySelectorAll('[data-go-page]').forEach((b) => b.addEventListener('click', () => go(b.dataset.goPage)));
    const jb = main.querySelector('#page-jump-go');
    if (jb) {
      jb.addEventListener('click', () => go(main.querySelector('#page-jump').value));
      main.querySelector('#page-jump').addEventListener('keydown', (e) => { if (e.key === 'Enter') jb.click(); });
    }
  };
  C.markPage = markPage;
  C.locatePage = locate;

  // Mobil alt gezinme + masaüstü hızlı sözlük paneli
  window.addEventListener('DOMContentLoaded', () => {
    const bn = document.createElement('nav');
    bn.id = 'bottom-nav'; bn.className = 'bottom-nav'; bn.setAttribute('aria-label', 'Alt gezinme');
    bn.innerHTML = [['home', '🏠', 'Ana'], ['book', '📑', 'İçindekiler'], ['labs-hub', '🗺️', 'Harita'], ['exams-hub', '🖨️', 'Test'], ['glossary', '📚', 'Sözlük']]
      .map((b) => `<button type="button" data-bn="${b[0]}"><span>${b[1]}</span>${b[2]}</button>`).join('') +
      '<button type="button" data-bn="menu"><span>☰</span>Üniteler</button>';
    document.body.appendChild(bn);
    bn.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.bn === 'menu') document.getElementById('btn-menu-toggle').click();
      else C.navigate(b.dataset.bn);
    });
    const qg = document.createElement('aside');
    qg.id = 'quick-gloss'; qg.className = 'quick-gloss hidden';
    document.body.appendChild(qg);
    const main = document.getElementById('main-content');
    let last = '';
    new MutationObserver(() => {
      const art = main.querySelector('.lesson-article');
      const id = art ? art.dataset.unitId : '';
      if (id === last) return; last = id;
      if (!id) { qg.classList.add('hidden'); return; }
      const u = (C.UNITS || []).find((x) => x.id === id);
      const g = (u && u.glossary) || [];
      qg.innerHTML = '<h4>📚 Hızlı Sözlük</h4>' + g.slice(0, 8).map((t) => `<details><summary>${t.term}</summary><p>${t.def}</p></details>`).join('');
      qg.classList.remove('hidden');
    }).observe(main, { childList: true, subtree: true });
  });
})();
