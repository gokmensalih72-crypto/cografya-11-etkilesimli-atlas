window.U5_DATA = window.U5_DATA || {};

window.U5_DATA.sec54 = {
  id: 'sec54',
  code: '5.4',
  title: 'Enerji Kaynakları',
  pages: 's. 147–155',
  subtabs: [
    { id: 's54-konu-etk1', label: 'Giriş & 1. Etkinlik: Tüketim ve Dönüşüm (s. 147–149)' },
    { id: 's54-koridor', label: 'Enerji Koridoru, Mavi Vatan & Görsel 5.16 (s. 150)' },
    { id: 's54-etk2', label: '2. Etkinlik: Enerji Kaynakları Analizi (s. 151)' },
    { id: 's54-verimlilik', label: 'Enerji Verimliliği (2007–2053) & Yenilenebilir (s. 152–153)' },
    { id: 's54-etk3', label: '3. Etkinlik: Geleceğin Enerjisi Afişi & Formlar (s. 154–155)' }
  ],
  introParagraphs: [
    'Enerji, ekonomik gelişme ve toplumsal yaşamın her döneminde vazgeçilmez bir unsur olmuştur. İnsanlar tarih boyunca enerji gereksinimlerini karşılamak için farklı kaynaklardan yararlanmış, yeni enerji kaynakları keşfedildikçe mevcut kaynakları da kullanmaya devam etmişlerdir. Kullanılan kaynaklar yalnızca üretim biçimlerini değil aynı zamanda günlük yaşamın düzenini de etkilemiştir.',
    'Bu değişimler kullanılan enerji kaynaklarının çeşitlenmesine neden olarak üretim, ulaşım, teknoloji, çevre, siyaset gibi pek çok alanda etkisini göstermiştir. Enerji kaynaklarının çeşitlenmesi yalnızca ekonomik faaliyetlerin boyutunu değil aynı zamanda toplumların yaşam tarzlarını ve devletlerin uluslararası ilişkilerdeki konumlarını da şekillendirmiştir. İnsanlar ilk zamanlarda enerji ihtiyacını doğrudan doğadan karşılamış ve odun gibi kaynaklar kullanmıştır. Zamanla üretimin artmasıyla birlikte kömür, petrol ve doğal gazın kullanımı yaygınlaşmıştır. Bu kaynaklar sanayileşmenin gelişmesinde etkili olmuş ancak çevre sorunlarının ortaya çıkmasına da neden olmuştur. Günümüzde ise çevreye daha az zarar veren ve kendini yenileyebilen güneş, rüzgâr, su, jeotermal gibi kaynaklara daha fazla önem verilmektedir. Ancak küresel enerji üretiminde yenilenemeyen kaynakların (özellikle kömür, petrol ve doğal gaz) payı hâlâ açık ara daha fazladır. Bu durum, enerji dönüşüm sürecinin tamamlanmadığını ve yenilenebilir kaynaklara geçişin zamana yayıldığını göstermektedir.'
  ],
  etkinlik1: {
    page: 's. 148–149',
    title: '1. Etkinlik: Enerji Kaynaklarının Temel Özellikleri (Değişim ve Süreklilik)',
    meta: ['30 dk.', 'Bireysel', 'Amaç: Dünya ve Türkiye’de enerji kaynaklarının kullanımında meydana gelen değişim ve sürekliliği algılayabilme'],
    charts: [
      {
        src: './assets/grafik-dunya-enerji.webp',
        caption: 'Dünya Enerji Tüketimi (1900–2024, TWh) — Kömür, Petrol, Doğal Gaz, Nükleer, Hidroelektrik, Rüzgâr, Güneş, Biyoenerji (s. 148)'
      },
      {
        src: './assets/grafik-turkiye-enerji.webp',
        caption: 'Türkiye Enerji Tüketimi (1965–2024, TWh) — Petrol, Doğal Gaz, Kömür, Hidroelektrik, Rüzgâr, Güneş, Diğer Yenilenebilirler, Biyoyakıtlar (s. 148)'
      }
    ],
    compareTable: {
      title: '2. Adım: Dünya ve Türkiye Enerji Tüketimi Karşılaştırma Tablosu (s. 149)',
      headers: ['Kaynak Türü', 'Dünyadaki Değişim (1900–2024)', 'Türkiye’deki Değişim (1965–2024)', 'Benzerlikler', 'Farklılıklar'],
      rows: [
        ['Kömür', '1900’den 1990’a kadar hızla artıp ~150.000 TWh zirvesine ulaştı, 2000 sonrası hafif yatay/azalışla yüksek seyrini korudu.', '1965’ten 2024’e istikrarlı artışla ~500 TWh düzeyine yükseldi.', 'Her ikisinde de sanayi ve elektrik üretiminde temel kaynak olmaya devam eder.', 'Dünyada son yıllarda artış yavaşlarken Türkiye’de yükseliş sürmektedir.'],
        ['Petrol', '1940 sonrasında sert yükselişle 130.000 TWh civarına ulaşıp en büyük kaynaklardan biri oldu.', '1965’ten itibaren sürekli artarak ~675 TWh ile en yüksek payı korudu.', 'Hem dünyada hem Türkiye’de ulaşımda ve toplam tüketimde lider konumdadır.', 'Dünyada büyüme hızı 2000 sonrası dengelenirken Türkiye’de artış belirgindir.'],
        ['Doğal Gaz', '1950’lerden sonra hızla yükselerek 50.000+ TWh düzeyine erişti.', '1985 sonrasında devreye girip hızla artarak ~520 TWh ile ikinci sıraya yükseldi.', '20. yüzyıl ikinci yarısında hızla yükselen temel fosil yakıttır.', 'Türkiye’de kullanımı 1980’lerin ikinci yarısından sonra çok ani bir sıçrama yapmıştır.'],
        ['Nükleer', '1960’lardan sonra başlayıp 2000’lere kadar arttı, 2000 sonrası yatay seyretti.', '1965–2024 döneminde ticari elektrik tüketiminde yer almamıştır (kurulum süreci devam etmekte).', 'Yüksek enerji kapasitesi nedeniyle küresel gündemde yer alır.', 'Dünyada 1960’lardan beri kullanılırken Türkiye grafiğinde henüz yer almaz.'],
        ['Hidroelektrik', '1920’lerden itibaren düzenli artarak ~55.000 TWh bandına ulaştı.', '1970’lerden itibaren baraj yatırımlarıyla düzenli artarak ~170 TWh civarına çıktı.', 'En köklü ve istikrarlı yenilenebilir elektrik kaynağıdır.', 'Türkiye’de kurak/yağışlı yıllara göre kısa dönemli dalgalanmalar belirgindir.'],
        ['Rüzgâr', '2000 sonrası hızla yükselip 2024’te belirgin bir paya ulaştı.', '2005 sonrasında başlayıp 2010–2024 arasında hızla yükselerek ~85 TWh düzeyine yaklaştı.', 'Son 20 yılda en hızlı büyüyen temiz enerji kaynaklarındandır.', 'Dünyada 1990’larda başlayan ivme Türkiye’de 2005 sonrası hızlanmıştır.'],
        ['Güneş', '2010 sonrası dikey bir ivmeyle hızla artarak 2024’te rüzgâra yaklaştı.', '2015 sonrası hızlı bir sıçrama yaparak ~65 TWh düzeyine ulaştı.', '2010 sonrası maliyet düşüşüyle en hızlı büyüyen kaynaktır.', 'Türkiye yüksek güneşlenme potansiyeliyle (Karapınar vb.) son 10 yılda çok hızlı yakalamıştır.'],
        ['Biyoenerji', '1900’de en yüksek geleneksel kaynaklardanken 1940–1980 arasında payı gerileyip modern biyoenerjiyle yatay seyretti.', 'Biyoyakıtlar ve diğer yenilenebilirler 2010 sonrasında artış eğilimine girdi.', 'Geleneksel kullanımdan modern yenilenebilir kullanıma dönüşüm yaşanmaktadır.', '1900’lerin başında küresel ölçekte çok baskınken Türkiye’nin 1965–2024 grafiğinde payı düşüktür.']
      ]
    },
    timeline: [
      { period: '1900–1945', color: '#8f1d45', answer: 'Kömür ve geleneksel biyoenerji (odun) egemendir; petrol ve hidroelektrik yeni yeni yükselişe geçer.' },
      { period: '1945–1973', color: '#1b5e7a', answer: 'Petrol tüketiminde büyük patlama yaşanır; kömür artmaya devam eder, doğal gaz ve nükleer enerji devreye girer.' },
      { period: '1973–1990', color: '#d96b1f', answer: '1973 Petrol Krizi sonrası enerji güvenliği öne çıkar; doğal gaz, nükleer ve hidroelektrik yatırımları hızlanır. Türkiye’de 1980’lerde doğal gaz kullanımı başlar.' },
      { period: '1990–2008', color: '#9c8b1d', answer: 'Fosil yakıtlar (kömür, petrol, doğal gaz) toplamda liderliğini korur; iklim değişikliği kaygılarıyla rüzgâr ve modern yenilenebilir yatırımları başlar.' },
      { period: '2008–2026', color: '#4d8b31', answer: 'Güneş ve rüzgâr enerjisinde çok hızlı bir yükseliş yaşanır; enerji verimliliği, elektrikli ulaşım ve Net Sıfır (2053) hedefleri enerji politikalarının merkezine yerleşir.' }
    ],
    stepsQA: [
      {
        q: '4. Adım: Kullanılan enerji kaynaklarının çeşitlenmesinin nedenleri neler olabilir?',
        a: 'Nüfus artışı ve sanayileşmeyle enerji talebinin hızla büyümesi, fosil yakıt rezervlerinin sınırlı olması, 1973 Petrol Krizi gibi arz güvenliği şokları, iklim değişikliği ve hava kirliliği kaygıları, enerji dışa bağımlılığını azaltma isteği ve yenilenebilir enerji teknolojilerindeki gelişmelerdir.'
      },
      {
        q: '5. Adım: Kullanılan enerji kaynaklarının çeşitlenmesinin ekonomik, çevresel ve politik sonuçları neler olabilir?',
        a: 'Ekonomik: Yeni sanayi ve istihdam alanları (güneş paneli, rüzgâr türbini, batarya) doğar, enerji ithalat faturası düşer. Çevresel: Sera gazı salımı, hava ve su kirliliği azalarak sürdürülebilir kalkınma desteklenir. Politik: Ülkelerin enerji arz güvenliği ve dış politikada bağımsız hareket etme gücü artar, tek bir kaynağa veya ülkeye bağımlılık azalır.'
      }
    ]
  },
  koridorUygulama: {
    page: 's. 150',
    title: 'Uygulama: Türkiye Enerji Koridoru ve Mavi Vatan',
    text: 'Türkiye, sahip olduğu coğrafi konumu nedeniyle doğu ülkeleriyle batı ülkeleri arasında bir enerji koridoru niteliği taşımaktadır. Enerji nakil hatları bakımından bir köprü görevi üstlenen Türkiye, bu konumuyla hem bölgesel enerji güvenliği hem de uluslararası enerji politikaları açısından kritik bir önem taşımaktadır. Ayrıca Mavi Vatan sınırları içinde bulunan enerji potansiyeli Türkiye’nin gelecekteki enerji üretimi ve enerji bağımsızlığının güçlendirilmesinde stratejik bir unsur olarak değerlendirilmektedir. Deniz yetki alanlarında varlığı bilinen doğal gaz ve petrol rezervleri ülkenin hem ekonomik büyümesine hem de ulusal güvenliğinin pekiştirilmesine katkı sağlayabilecek niteliktedir.',
    mapImage: './assets/harita-enerji-nakil.webp',
    mapCaption: 'Türkiye Enerji Nakil Hatları Haritası — BTC, TANAP, BTE, Mavi Akım, Türk Akım, Rusya–Türkiye, Türkiye–Yunanistan, TAP, Iğdır–Nahçıvan, İran–Türkiye, Irak–Türkiye, Türkiye–Suriye (s. 150)',
    pipelines: [
      'Bakü–Tiflis–Ceyhan (BTC) Ham Petrol Boru Hattı',
      'Irak–Türkiye Ham Petrol Boru Hattı',
      'TANAP (Trans-Anadolu Doğal Gaz Boru Hattı) → TAP (Trans-Adriyatik)',
      'Bakü–Tiflis–Erzurum (BTE) Doğal Gaz Boru Hattı',
      'Türk Akım ve Mavi Akım Doğal Gaz Boru Hatları',
      'Rusya–Türkiye, İran–Türkiye, Türkiye–Yunanistan, Türkiye–Suriye ve Iğdır–Nahçıvan Doğal Gaz Boru Hatları'
    ],
    questions: [
      {
        q: '1. Türkiye’nin enerji koridoru olma özelliği açısından haritada gösterilen enerji nakil hatlarının önemini açıklayınız.',
        a: 'Hazar Havzası (Azerbaycan), Rusya, İran ve Irak’taki zengin petrol ve doğal gaz kaynakları BTC, TANAP, Türk Akım, Mavi Akım ve Irak–Türkiye hatları üzerinden Türkiye aracılığıyla Akdeniz’e ve Avrupa’ya (TAP, Türkiye–Yunanistan) ulaştırılmaktadır. Bu hatlar Türkiye’yi küresel enerji ticaretinin vazgeçilmez kavşak noktası yapar.'
      },
      {
        q: '2. Türkiye’nin doğu–batı enerji koridorunda köprü konumunda olmasının ülkenin ekonomik ve jeopolitik konumuna nasıl katkı sağladığını tartışınız.',
        a: 'Ekonomik olarak geçiş/taşıma gelirleri, enerji ticareti merkezi olma fırsatı, kesintisiz kaynak erişimi ve liman–lojistik yatırımları kazandırır. Jeopolitik olarak Avrupa ve bölge ülkelerinin enerji arz güvenliğinde kilit rol üstlenerek Türkiye’nin diplomatik gücünü ve uluslararası saygınlığını artırır.'
      },
      {
        q: '3. Mavi Vatan sınırları içinde yer alan enerji kaynaklarının ülkenin enerji bağımsızlığı açısından önemini açıklayınız.',
        a: 'Deniz yetki alanlarındaki doğal gaz ve petrol rezervlerinin çıkarılıp kullanılması Türkiye’nin enerji ithalatına bağımlılığını azaltır, cari açığı düşürür, kriz dönemlerinde kendi öz kaynaklarıyla enerji arzını güvence altına almasını sağlar.'
      },
      {
        q: '4. Mavi Vatan’daki enerji kaynaklarının etkin biçimde kullanılması Türkiye’nin gelecekteki enerji politikalarını nasıl şekillendirebilir?',
        a: 'Yerli keşif, sondaj ve deniz mühendisliği teknolojilerine yatırımı artırır; Türkiye’yi yalnızca enerji geçiş koridoru değil aynı zamanda enerji üreten ve ticaretini yöneten bölgesel bir enerji merkezi konumuna taşır; ulusal güvenliği ve ekonomik büyümeyi pekiştirir.'
      }
    ],
    componentsText:
      'Enerji kaynakları; insanların ısınma, aydınlanma, ulaşım, üretim, teknoloji gibi temel ihtiyaçlarını karşılamak için doğadan elde ettikleri güç türleridir. Bu kaynaklar ekonomik gelişme ve toplumsal yaşamın devamı açısından büyük önem taşır. Enerji kaynakları <strong>yenilenebilir</strong> (güneş, rüzgâr, hidroelektrik, biyokütle vb.) ve <strong>yenilenemeyen</strong> (kömür, petrol, doğal gaz, nükleer) olmak üzere iki bileşende ele alınır (Görsel 5.16).',
    gorsel516: {
      src: './assets/gorsel-5-16-enerji-bilesenleri.webp',
      caption: 'Görsel 5.16: Enerji kaynakları bileşenleri — Yenilenebilir (Hidroelektrik, Rüzgâr, Dalga, Güneş, Jeotermal) ve Yenilenemeyen (Doğal Gaz, Kömür, Nükleer, Petrol) — s. 150'
    }
  },
  etkinlik2: {
    page: 's. 151',
    title: '2. Etkinlik: Enerji Kaynaklarının Temel Özellikleri (Karşılaştırmalı Analiz)',
    meta: ['35 dk.', 'Bireysel', 'Amaç: Dünyada ve Türkiye’deki enerji kaynaklarının kullanımının gelişim sürecini sentezleyebilme'],
    tableHeaders: ['Enerji Kaynağı', 'Nasıl Elde Edilir?', 'Ne Amaçla Kullanılır?', 'Olumlu Yönleri', 'Olumsuz Yönleri'],
    tableRows: [
      ['Kömür', 'Yer altından veya açık ocak madenciliğiyle çıkarılan fosil yakıttır.', 'Termik santrallerde elektrik üretimi, demir–çelik ve ağır sanayi, ısınma.', 'Yüksek enerji verimi, yaygın rezerv ve kesintisiz baz yük üretimi.', 'Yüksek karbon/sera gazı salımı, hava kirliliği, maden kazası ve tükenebilirlik.'],
      ['Petrol', 'Kara ve deniz sondaj kuyularından ham petrol olarak çıkarılıp rafinerilerde işlenir.', 'Ulaşım yakıtları, petrokimya sanayisi, elektrik ve ısınma.', 'Taşınabilirliği kolay, enerji yoğunluğu yüksek, çok amaçlı ham madde.', 'Tükenebilir, çevre ve deniz kirliliği riski, küresel fiyat/kriz kırılganlığı.'],
      ['Doğal Gaz', 'Yer altındaki ve deniz tabanındaki gaz rezervlerinden sondajla çıkarılır.', 'Elektrik üretimi, konut/sanayi ısıtması, sanayi ham maddesi.', 'Kömür ve petrole göre daha temiz yanar, verimli ve hızlı devreye alınır.', 'Fosil (tükenebilir), boru hattı/LNG altyapısı gerektirir, ithalat bağımlılığı riski.'],
      ['Hidroelektrik', 'Barajlarda ve akarsularda suyun potansiyel/kinetik enerjisinin türbinleri döndürmesiyle.', 'Elektrik üretimi (ayrıca barajlarla sulama ve taşkın kontrolü).', 'Yenilenebilir, işletme maliyeti düşük, karbon salımı yok.', 'Kuraklığa bağlı verim dalgalanması, baraj yapımıyla ekolojik ve yerleşim etkileri.'],
      ['Rüzgâr', 'Rüzgâr türbinlerinin hava akımının kinetik enerjisini elektriğe çevirmesiyle.', 'Elektrik üretimi.', 'Temiz, yenilenebilir, yakıt maliyeti yok, yerli kaynak.', 'Rüzgâr sürekliliğine bağlı kesintili üretim, gürültü ve görsel/kuş göçü etkisi.'],
      ['Güneş', 'Fotovoltaik paneller veya güneş termal santrallerle güneş ışığından.', 'Elektrik üretimi, sıcak su ve ısıtma, agrivoltaik tarım.', 'Tükenmez, temiz, çatıdan dev santrale her ölçekte uygulanabilir.', 'Gece ve bulutlu havalarda üretim düşer, depolama ve geniş alan gerektirir.'],
      ['Nükleer', 'Uranyum gibi radyoaktif elementlerin reaktörlerde fisyon tepkimesiyle.', 'Yüksek ölçekli ve kesintisiz elektrik üretimi.', 'Çok yüksek enerji yoğunluğu, işletme sırasında sıfıra yakın karbon salımı.', 'Radyoaktif atık yönetimi, yüksek kurulum maliyeti ve nükleer güvenlik riskleri.'],
      ['Jeotermal', 'Yer kabuğunun derinliklerindeki sıcak su ve buhar kaynaklarından sondajla.', 'Elektrik üretimi, konut ve sera ısıtması, termal turizm.', 'Yenilenebilir, hava koşullarından bağımsız 7/24 kesintisiz üretim.', 'Sadece fay hatları ve tektonik kuşaklarla sınırlı; mineral/gaz yönetimi gerekir.']
    ],
    step2QA: [
      {
        q: '2. Adım: Dünya ve Türkiye’deki enerji kaynaklarının değişim ve sürekliliğini değerlendiren sentez metni',
        a: 'Tarihsel süreçte insanlar odun ve biyokütleden Sanayi Devrimi ile kömüre, 20. yüzyılda petrol ve doğal gaza yönelmiştir. Bugün hâlâ fosil yakıtların toplam enerji tüketiminde açık ara lider olması “süreklilik” yönünü gösterirken; 1973 Petrol Krizi, iklim değişikliği ve teknolojik ilerlemelerle güneş, rüzgâr, jeotermal ve enerji verimliliğinin hızla yükselmesi “değişim” boyutunu ortaya koyar. Türkiye de artan enerji talebini karşılarken hem enerji koridoru ve Mavi Vatan kaynaklarıyla arz güvenliğini güçlendirmekte hem de Karapınar güneş, Aydın–Denizli jeotermal, Çeşme–Bandırma rüzgâr ve 2053 Net Sıfır vizyonuyla yenilenebilir dönüşümünü hızlandırmaktadır.'
      },
      {
        q: 'Değerlendirme: Enerji kaynakları bileşenleriyle ilgili en önemli çıkarımı bir cümleyle yazınız.',
        a: 'Enerji dönüşümü tek bir kaynağın aniden yerini diğerine bırakması değil, yenilenemeyen kaynakların çevresel ve arz risklerini azaltmak için yenilenebilir kaynaklar ile enerji verimliliğini birlikte büyüten uzun vadeli bir süreçtir.'
      }
    ]
  },
  verimlilikVeYenilenebilir: {
    page: 's. 152–153',
    leadParagraph:
      'Yenilenemeyen enerji kaynakları geçmişten günümüze kadar uzun bir süre toplumların enerji ihtiyacını karşılamada temel rol oynamıştır. Ancak çevresel kaygıların artması ve sürdürülebilirlik hedeflerinin öne çıkmasıyla günümüzde yenilenebilir enerji kaynaklarının kullanımı giderek daha fazla önem kazanmıştır. Yenilenebilir enerjiye yönelişin artması enerji politikalarının da daha planlı ve bütüncül bir yaklaşımla ele alınmasını gerekli kılmıştır. Bu doğrultuda hazırlanan enerji eylem planları ülkelerin enerji arz güvenliğini sağlamayı, enerji verimliliğini artırmayı ve çevresel etkileri azaltmayı amaçlayan stratejik belgeler olarak öne çıkmaktadır. Türkiye’de uygulanan enerji verimliliği eylem planları enerji tüketiminin azaltılmasına, sera gazı salımlarının düşürülmesine ve 2053 Net Sıfır Emisyon vizyonuna ulaşılmasına katkı sağlamaktadır. Bu planlar, yenilenebilir enerji kullanımını yaygınlaştırarak hem ekonomik kalkınma hem de çevresel sürdürülebilirlik açısından büyük önem taşımaktadır.',
    vizyonText:
      'Türkiye; enerji güvenliğini artırmak, dışa bağımlılığı azaltmak ve çevresel etkileri en aza indirmek amacıyla <strong>Ulusal Enerji Verimliliği Eylem Planı’nı (2024–2030)</strong> uygulamaya koymuştur. Bu planla; sanayi, ulaşım, tarım, bina ve enerji sektörlerinde enerji tüketiminin azaltılması planlanmaktadır. Plan, yalnızca enerji tasarrufunu değil aynı zamanda sürdürülebilir kalkınmayı ve çevre korumayı da öncelikli hâle getirmektedir.',
    roadmapImage: './assets/infografik-enerji-verimliligi.webp',
    roadmapCaption: "Türkiye'nin Enerji Verimliliği Yol Haritası (2007–2053) — s. 152",
    roadmapMilestones: [
      { year: '2007', title: 'Enerji Verimliliği Kanunu (5627)', desc: 'Ulusal ölçekte enerji verimliliği çalışmalarının yasal zemini oluşturuldu.' },
      { year: '2012', title: 'Enerji Verimliliği Strateji Belgesi', desc: 'Sektörlere (sanayi, bina, ulaşım vb.) yönelik hedefler ve uygulama çerçevesi belirlendi.' },
      { year: '2017–2023', title: 'I. Ulusal Enerji Verimliliği Eylem Planı', desc: 'Uygulama dönemi tamamlandı. 24,6 milyon TEP (ton petrol eş değeri) tasarruf sağlandı. 10,9 milyar dolar yatırım gerçekleştirildi.' },
      { year: '2024–2030', title: 'II. Ulusal Enerji Verimliliği Eylem Planı', desc: 'Toplam enerji tüketiminde %16 azalma hedefi. Yıllık 25 milyon ton sera gazı azaltımı hedefi. Uygulama Alanları: 7 sektör, 65 eylem başlığı (sanayi, bina, ulaşım, tarım, enerji, hizmet ve kamu).' },
      { year: '2053', title: 'Nihai Hedef', desc: 'Net Sıfır Emisyon vizyonuna ulaşmak.' }
    ],
    renewableParagraphs: [
      'Giderek artan enerji talebi ve çevresel sorunlar, ülkeleri daha temiz ve sürdürülebilir enerji çözümleri aramaya yöneltmektedir. Bu süreçte enerjinin planlı ve verimli kullanılmasını ifade eden <strong>enerji yönetimi</strong>, enerji kaynaklarının gereksiz yere harcanmasını önlemeyi ve enerjiden en yüksek faydayı sağlamayı amaçlamaktadır. Yenilenebilir enerji kaynakları bu noktada hem çevreyi korumaları hem de doğal süreçlerle sürekli yenilenebilmeleri nedeniyle öne çıkmaktadır.',
      'Dünyada pek çok ülke bu alanda önemli yatırımlar yapmaktadır. Örneğin <strong>Çin</strong>, dünyanın en büyük güneş enerjisi üreticisi konumuna gelmiştir. <strong>Norveç</strong>, enerji ihtiyacının büyük bölümünü hidroelektrikten karşılayarak temiz enerjiye geçişte öncü olmuştur. Afrika’da <strong>Fas</strong>, Sahra Çölü’nün güneş potansiyelini değerlendirerek kurduğu dev güneş tarlalarıyla bölgesinde örnek teşkil etmektedir. Ayrıca <strong>ABD</strong>’de Kaliforniya’daki <strong>Mojave (Mohavi) Çölü</strong>’nde kurulan güneş enerji santralleri, enerji üretiminde yeni teknolojilerin yaygınlaşmasına katkı sağlamaktadır (Görsel 5.17).',
      'Türkiye’de de yenilenebilir enerji yatırımları giderek artmaktadır. <strong>Konya’daki Karapınar Güneş Santrali</strong>, Avrupa’nın en büyük güneş enerji tesislerinden biri konumundadır. <strong>Aydın, Denizli</strong> gibi illerde kurulan jeotermal santralleri Türkiye’nin, jeotermal enerji üretiminde dünyada ön sıralarda yer almasını sağlamaktadır. <strong>Çeşme (İzmir)</strong> ve <strong>Bandırma (Balıkesir)</strong> çevresinde kurulan rüzgâr türbinleri, ülkenin bu alandaki potansiyelini ortaya koyarken <strong>Atatürk, Keban, Deriner, Yusufeli</strong> gibi barajlar hidroelektrik üretiminin en önemli örneklerini sunmaktadır (Görsel 5.18).',
      'Yenilenebilir enerji yatırımlarının yanı sıra <strong>enerji tasarrufu</strong> da geleceğin güvenliğinde önemli rol oynamaktadır. Enerji verimli cihazların kullanılması, şehirlerde bisiklet yollarının yaygınlaştırılması, toplu taşıma araçlarının elektrikli sistemlerle desteklenmesi ve sanayide geri dönüşüm uygulamalarının artırılması hem enerji tüketimini azaltmakta hem de çevresel etkileri hafifletmektedir. Yenilenebilir enerji kaynaklarıyla enerji tasarrufu birlikte değerlendirildiğinde toplumların enerji güvenliği ve sürdürülebilir kalkınma hedefleri için vazgeçilmez bir yol haritası ortaya çıkmaktadır.'
    ],
    visuals: [
      { src: './assets/gorsel-5-17-mojave.webp', caption: "Görsel 5.17: Mojave Çölü'ne kurulan güneş enerjisi santralleri (Kaliforniya-ABD) — s. 153" },
      { src: './assets/gorsel-5-18-ataturk-baraji.webp', caption: 'Görsel 5.18: Atatürk Barajı ve hidroelektrik santrali (Şanlıurfa) — s. 153' }
    ]
  },
  etkinlik3: {
    page: 's. 154–155',
    title: '3. Etkinlik: Geleceğin Enerjisi İçin Afiş',
    meta: ['35 dk.', 'Rehberli', 'Amaç: Dünya ve Türkiye’deki enerji kaynaklarının kullanımında meydana gelebilecek değişime ilişkin eldeki verilerden yararlanarak öngörüde bulunabilme'],
    materials: 'Renkli kalemler, kurşun kalem, silgi, fon karton, not kâğıtları, yapıştırıcı, makas.',
    steps: [
      '1. Adım: Enerjinin uygun olmayan kullanımı sonucunda ortaya çıkabilecek problemlerin bireyleri, toplumu ve çevreyi nasıl etkileyebileceğini tartışınız.',
      '2. Adım: Yenilenebilir enerji kaynaklarının sağladığı yararları ve enerji tasarrufunun birey, toplum ve çevre açısından önemini belirleyiniz.',
      '3. Adım: Çarpıcı başlık/slogan, görsel ögeler ve önümüzdeki 50 yıl için mevcut verilere dayalı öngörü metni içeren bir afiş hazırlayınız.',
      '4. Adım: Hazırladığınız afişi sınıfta sergileyiniz ve Akran + Öz Değerlendirme Formlarını doldurunuz.'
    ],
    sampleAnswers: [
      {
        q: '1–2. Adımlar & Örnek Afiş Sloganı + 50 Yıllık Öngörü Metni (Örnek Cevap)',
        a: 'Örnek Slogan: “Güneşle Üret, Tasarrufla Koru, 2053’e Temiz Ulaş!”\n50 Yıllık Öngörü: 1900–2024 verileri fosil yakıtların hâlâ baskın olduğunu ancak 2010 sonrası güneş ve rüzgârın en hızlı büyüyen kaynaklar hâline geldiğini göstermektedir. Önümüzdeki 50 yılda Türkiye’nin 2024–2030 II. Ulusal Enerji Verimliliği Eylem Planı (%16 tüketim azaltımı) ve 2053 Net Sıfır Emisyon vizyonu doğrultusunda güneş (Karapınar vb.), rüzgâr, jeotermal, hidroelektrik ve enerji depolama sistemlerinin payı hızla yükselecek; elektrikli ulaşım, verimli binalar ve geri dönüşüm standart hâle gelecektir.'
      }
    ],
    peerForm: [
      'Afiş yenilenebilir enerji kaynaklarının önemini açıkça göstermektedir.',
      'Enerji tasarrufunun önemi afişte etkili bir şekilde yansıtılmıştır.',
      'Afişte kullanılan görseller mesajı desteklemiştir.',
      'Afiş anlaşılır, düzenli ve dikkat çekicidir.',
      'Afişte geleceğe yönelik öngörü yer almaktadır.'
    ],
    selfForm: [
      'Afişimde yenilenebilir enerji kaynaklarının önemini vurguladım.',
      'Enerji tasarrufunun birey, toplum ve çevre için önemine yer verdim.',
      'Afişimde mesajımı güçlendiren görsel ögeler kullandım.',
      'Afişimi anlaşılır, düzenli ve dikkat çekici biçimde tasarladım.',
      'Afişimde verilen mesajın çevre, toplum ve gelecek açısından anlamlı olmasına özen gösterdim.',
      'Afişimdeki bilgilerin doğruluğunu kontrol ettim ve güvenilir kaynaklardan yararlandım.',
      'Afişimde Türkiye’deki enerji kullanımına dair verileri etkili biçimde yansıttım.'
    ]
  },
  hapBilgiler: [
    'Yenilenebilir kaynaklar: Hidroelektrik, Rüzgâr, Dalga, Güneş, Jeotermal, Biyokütle. Yenilenemeyen kaynaklar: Kömür, Petrol, Doğal Gaz, Nükleer.',
    'Küresel enerji üretiminde fosil yakıtların (kömür, petrol, doğal gaz) payı hâlâ açık ara en büyüktür; enerji dönüşümü zamana yayılmaktadır.',
    'Türkiye doğu–batı enerji koridorudur (BTC, TANAP, TAP, BTE, Türk Akım, Mavi Akım, Irak–Türkiye); Mavi Vatan’daki deniz yetki alanları enerji bağımsızlığında stratejiktir.',
    'Türkiye Enerji Verimliliği Yol Haritası: 2007 (5627 sayılı Kanun) → 2012 Strateji Belgesi → I. Plan (24,6 milyon TEP tasarruf, 10,9 milyar $ yatırım) → II. Plan 2024–2030 (%16 azalma, yıllık 25 milyon ton sera gazı azaltımı, 7 sektör 65 eylem) → 2053 Net Sıfır Emisyon.',
    'Dünya örnekleri: Çin (güneş lideri), Norveç (hidroelektrik), Fas (Sahra güneş tarlaları), ABD (Mojave Çölü). Türkiye örnekleri: Konya Karapınar (güneş), Aydın–Denizli (jeotermal), Çeşme–Bandırma (rüzgâr), Atatürk–Keban–Deriner–Yusufeli (hidroelektrik).'
  ]
};
