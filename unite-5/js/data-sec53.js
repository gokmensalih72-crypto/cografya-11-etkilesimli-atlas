window.U5_DATA = window.U5_DATA || {};

window.U5_DATA.sec53 = {
  id: 'sec53',
  code: '5.3',
  title: 'Stratejik ve Kritik Madenler',
  pages: 's. 138–147',
  subtabs: [
    { id: 's53-konu', label: 'Kavramlar, Harita 5.19 & Sınıflandırma (s. 138–139)' },
    { id: 's53-madenler', label: '11 Stratejik–Kritik Maden Analizi (s. 140–143)' },
    { id: 's53-nte', label: 'Nadir Toprak Elementleri — NTE (s. 144)' },
    { id: 's53-etk', label: 'Etkinlik & Zıt Panel (s. 145–146)' },
    { id: 's53-cy', label: '5.3 Çalışma Yaprağı (s. 147)' }
  ],
  introParagraphs: [
    '<strong>Madenler</strong>; yer kabuğunda doğal süreçlerle oluşmuş, çıkarıldığında ekonomik değer taşıyan mineral ve elementlerdir. Madenler; sanayi, enerji, ulaşım, tarım, ileri teknoloji gibi pek çok alanda kullanılan temel doğal kaynaklar arasında yer almaktadır. Ancak her maden aynı ölçüde yaygın olarak bulunmamaktadır. Bazı madenler yalnızca belirli bölgelerde sınırlı rezervlere sahiptir ve çıkarılmaları güç koşullar gerektirdiği için yüksek maliyetlerle elde edilmektedir. Bir madenin önemini belirleyen başlıca ölçütler hangi alanlarda kullanıldığı, dünyada ne kadar bulunduğu ve ülke ekonomisine ne kadar katkı sağladığıdır. Özellikle ihracata katkı sağlanması, istihdamın desteklenmesi, sanayiye ham madde temin edilmesi ve teknolojik bağımsızlığın güçlendirilmesi madenlerin ekonomik değerini artıran temel unsurlar olarak kabul edilmektedir.',
    '<strong>Stratejik madenler</strong>; bir ülkenin ulusal güvenliği, savunma kapasitesi ve ekonomik istikrarı açısından temel öneme sahiptir. Bu madenlerin arzının iç veya dış etkenler nedeniyle kesintiye uğraması; ekonomik, teknolojik ve savunma alanlarında ciddi sorunlara yol açabilir. <strong>Kritik madenler</strong> ise sanayi üretiminin temel girdileri arasında yer alır ve arz kesintisi veya fiyat dalgalanmaları durumunda tedarik güvenliği ile ekonomik sürdürülebilirlik açısından risk oluşturur. Kritik maden olmamasına rağmen <strong>potansiyel kritik</strong> olarak nitelendirilen madenler de bulunur. Bunlardan biri bor madenidir. Bir maden hem stratejik hem de kritik olarak nitelendirilebilir. Çünkü stratejik olma durumu jeopolitik ve güvenlik temelli, kritik olma durumu ise ekonomik ve tedarik zinciri temelli bir önceliği ifade eder. Titanyum, kobalt, nikel, molibden, krom ve nadir toprak elementleri bu niteliklere sahip madenler arasında yer almaktadır. Özellikle nadir toprak elementleri (neodimyum, seryum, lantanyum, itriyum vb.) yenilenebilir enerji sistemleri, elektrikli araç teknolojileri ve savunma sanayisi açısından stratejik öneme sahiptir. Türkiye, nadir toprak elementleri açısından potansiyeli yüksek bir ülkedir. Bu madenlerin birçoğunda önemli rezervlere sahiptir (Harita 5.19).'
  ],
  bilgiKutusu: {
    page: 's. 138',
    title: 'Bilgi Kutusu — Cevher, Maden Rezervi ve Tenör',
    intro: 'Bir madenin işletilmesi için türünün belirlenmesi, rezerv miktarının hesaplanması ve işletme koşullarının incelenmesi gerekir. Bu süreçte iki kavram önemlidir: maden rezervi ve tenör.',
    items: [
      { term: 'Cevher', def: 'Ekonomik olarak işletilebilen maden içeren kayaçtır.' },
      { term: 'Maden rezervi', def: 'Maden yatağında henüz çıkarılmamış toplam maden miktarıdır.' },
      { term: 'Tenör', def: 'Çıkarılan cevherin içindeki maden oranıdır.' }
    ]
  },
  harita519: {
    src: './assets/harita-5-19-madenler.webp',
    caption: "Harita 5.19: Türkiye'de stratejik-kritik madenlerin dağılışı (Titanyum, Demir, Manganez, Çinko, Boksit/Alüminyum, Nikel, Krom, Bor, Kobalt, Molibden, Bakır) — s. 138"
  },
  classification: {
    page: 's. 139',
    image: './assets/infografik-stratejik-kritik-madenler.webp',
    caption: 'Stratejik ve Kritik Madenler Sınıflandırma Diyagramı (s. 139)',
    groups: [
      {
        title: 'Stratejik Madenler (16)',
        items: ['Hafniyum', 'İterbiyum', 'İtriyum', 'Karbon', 'Lantan', 'Magnezyum', 'Neodimyum', 'Renyum', 'Rutenyum', 'Seryum', 'Silisyum', 'Tantalyum', 'Tungsten', 'Uranyum', 'Vanadyum', 'Zirkonyum']
      },
      {
        title: 'Kritik Madenler (26)',
        items: ['Antimuan', 'Arsenik', 'Bakır', 'Barit', 'Bentonit', 'Berilyum', 'Bizmut', 'Bor', 'Cıva', 'Feldspat', 'Florit', 'Galyum', 'Germanyum', 'Grafit', 'Gümüş', 'İndiyum', 'Kadmiyum', 'Kalay', 'Kaolen', 'Kömür', 'Kurşun', 'Lityum', 'Manyezit', 'Paladyum', 'Platin', 'Trona']
      },
      {
        title: 'Hem Stratejik Hem Kritik Madenler (9)',
        items: ['Boksit', 'Çinko', 'Demir', 'Kobalt', 'Krom', 'Manganez', 'Molibden', 'Niyobyum', 'Titanyum']
      }
    ]
  },
  minerals: [
    {
      name: 'Bor',
      category: 'Kritik / Potansiyel Kritik',
      page: 's. 140',
      photo: './assets/gorsel-5-5-bor.webp',
      photoCap: 'Görsel 5.5: Bor madeni',
      chart: './assets/grafik-5-16-bor.webp',
      chartCap: 'Grafik 5.16: Dünya bor rezervlerinin dağılımı',
      text: 'Bor; cam, seramik, deterjan, tarım, savunma, ileri teknoloji, enerji depolama ve nükleer uygulamalarda yaygın olarak kullanılan kritik bir madendir (Görsel 5.5). Dünya bor rezervlerinin yaklaşık %74’ü Türkiye’de; geri kalan rezervler ise ABD, Rusya, Şili, Çin, Peru, Sırbistan, Bolivya, Kazakistan, Arjantin gibi ülkelerde yer almaktadır (Grafik 5.16). Bu durum Türkiye’yi bor üretiminde küresel lider konumuna getirmektedir. Türkiye’deki başlıca bor yatakları Eskişehir-Kırka, Kütahya-Emet, Balıkesir-Bigadiç ve Bursa-Kestelek’te bulunmaktadır. Bor; ihracat geliri, sanayi üretimi ve enerji teknolojilerine sağladığı katkılarla ekonomik kalkınmaya önemli ölçüde katkı sağlamaktadır. Bu özellikleriyle bor; geniş kullanım alanı, yüksek rezerv potansiyeli ve ekonomik değeri nedeniyle Türkiye açısından kritik bir maden olarak tanımlanmaktadır.',
      turkeySites: 'Eskişehir-Kırka, Kütahya-Emet, Balıkesir-Bigadiç, Bursa-Kestelek',
      reserves: [
        ['Türkiye', '%74'], ['ABD', '%4'], ['Rusya', '%3'], ['Şili', '%3'], ['Çin', '%2'], ['Diğer Ülkeler', '%14']
      ]
    },
    {
      name: 'Kobalt',
      category: 'Stratejik-Kritik',
      page: 's. 140',
      photo: './assets/gorsel-5-6-kobalt.webp',
      photoCap: 'Görsel 5.6: Kobalt madeni',
      chart: './assets/grafik-5-17-kobalt.webp',
      chartCap: 'Grafik 5.17: Dünya kobalt rezervlerinin dağılımı',
      text: "Kobalt; bataryaların daha uzun ömürlü olmasını sağlaması ve ısıya dayanıklılığı sayesinde elektrikli araç bataryaları, süper alaşımlar, manyetik malzemeler, yüzey kaplama, katalizör üretimi ve savunma teknolojilerinde yaygın olarak kullanılan stratejik-kritik bir madendir (Görsel 5.6). Dünya kobalt rezervleri ağırlıklı olarak Kongo Demokratik Cumhuriyeti (KDC), Avustralya, Endonezya, Küba ve Rusya'da bulunmaktadır (Grafik 5.17). Türkiye’de ise Manisa-Gördes, Manisa-Çaldağ ve Eskişehir-Mihalıççık-Yunus Emre yatakları başta olmak üzere Kastamonu, Bursa ve Uşak çevresinde kobalt varlığı tespit edilmiştir. Elektrikli araç üretiminde ve enerji depolama teknolojilerinde kullanımının artması kobaltın ülkeler arası ticarette ve ekonomik kalkınmada stratejik-kritik maden konumuna yükselmesine neden olmuştur.",
      turkeySites: 'Manisa-Gördes, Manisa-Çaldağ, Eskişehir-Mihalıççık-Yunus Emre, Kastamonu, Bursa, Uşak',
      reserves: [
        ['KDC', '%55'], ['Avustralya', '%15'], ['Endonezya', '%6'], ['Küba', '%5'], ['Rusya', '%2'], ['Diğer Ülkeler', '%17']
      ]
    },
    {
      name: 'Krom',
      category: 'Stratejik-Kritik',
      page: 's. 141',
      photo: './assets/gorsel-5-7-krom.webp',
      photoCap: 'Görsel 5.7: Krom madeni',
      chart: './assets/grafik-5-18-krom.webp',
      chartCap: 'Grafik 5.18: Dünya krom rezervlerinin dağılımı',
      text: "Krom; dayanıklı ve sert alaşımların üretiminde, özellikle paslanmaz çelik ve metal kaplama sanayisinde kullanılan önemli bir madendir (Görsel 5.7). Dünya krom rezervlerinin büyük bölümü Kazakistan, Güney Afrika Cumhuriyeti ve Hindistan’da yer almaktadır (Grafik 5.18). Türkiye, bu maden açısından dikkat çeken ülkelerden biridir. Türkiye'de krom yatakları Elâzığ, Muğla, Denizli, Bursa, Kütahya, Eskişehir, Mersin, Adana, Kayseri, Erzincan, Sivas ve Bayburt illerinde bulunmaktadır. İhracat geliri, sanayi üretimi ve istihdama sağladığı katkılarla ekonomik kalkınmayı destekleyen krom, bu özellikleriyle stratejik-kritik madenler arasında değerlendirilmektedir.",
      turkeySites: 'Elâzığ, Muğla, Denizli, Bursa, Kütahya, Eskişehir, Mersin, Adana, Kayseri, Erzincan, Sivas, Bayburt',
      reserves: [
        ['Kazakistan', '%41'], ['Güney Afrika C.', '%36'], ['Hindistan', '%14'], ['Türkiye', '%5'], ['Diğer Ülkeler', '%4']
      ]
    },
    {
      name: 'Molibden',
      category: 'Stratejik-Kritik',
      page: 's. 141',
      photo: './assets/gorsel-5-8-molibden.webp',
      photoCap: 'Görsel 5.8: Molibden madeni',
      chart: './assets/grafik-5-19-molibden.webp',
      chartCap: 'Grafik 5.19: Dünya molibden rezervlerinin dağılımı',
      text: 'Molibden; yüksek sıcaklığa ve korozyona dayanıklı özellikleri sayesinde çelik, süper alaşım, kimya, enerji ve savunma sanayilerinde kullanılan önemli bir metaldir (Görsel 5.8). Dünya molibden rezervleri Çin, ABD, Peru, Şili ve Rusya’da yoğunlaşmaktadır (Grafik 5.19). Türkiye’de sınırlı rezerv miktarına rağmen özellikle bakır madenciliğiyle birlikte yan ürün olarak molibden üretimi yapılmaktadır. Türkiye’de Bilecik, Tunceli, Kırıkkale, Erzincan ve Konya çevresinde molibden içeren cevherleşmeler tespit edilmiştir. Sanayi üretiminde ve uluslararası ticarette sağladığı katkılar, molibdeni ekonomik kalkınma ve teknolojik gelişme açısından stratejik-kritik öneme sahip bir maden hâline getirmektedir.',
      turkeySites: 'Bilecik, Tunceli, Kırıkkale, Erzincan, Konya (bakır madenciliğiyle yan ürün)',
      reserves: [
        ['Çin', '%39'], ['ABD', '%23'], ['Peru', '%13'], ['Şili', '%9'], ['Rusya', '%7'], ['Diğer Ülkeler', '%9']
      ]
    },
    {
      name: 'Titanyum',
      category: 'Stratejik-Kritik',
      page: 's. 141',
      photo: './assets/gorsel-5-9-titanyum.webp',
      photoCap: 'Görsel 5.9: Titanyum madeni',
      chart: './assets/grafik-5-20-titanyum.webp',
      chartCap: 'Grafik 5.20: Dünya titanyum rezervlerinin dağılımı',
      text: "Titanyum; hafifliği, dayanıklılığı ve korozyona karşı direnciyle havacılık, uzay, savunma, tıp, enerji ve kimya sanayilerinde kullanılan stratejik bir metaldir (Görsel 5.9). Dünya titanyum rezervlerinin büyük bölümü Avustralya, Çin, Kanada, Norveç ve Güney Afrika Cumhuriyeti'nde bulunmaktadır (Grafik 5.20). Türkiye’de özellikle Manisa-Alaşehir ve Sakarya-Karasu çevresinde titanyum içeren minerallerin varlığı tespit edilmiştir. Yüksek katma değerli üretim, savunma sanayisi ve ileri teknoloji uygulamalarına sağladığı katkılar titanyumu ekonomik büyüme ve stratejik teknolojiler açısından stratejik-kritik maden hâline getirmektedir.",
      turkeySites: 'Manisa-Alaşehir, Sakarya-Karasu',
      reserves: [
        ['Avustralya', '%38'], ['Çin', '%20'], ['Kanada', '%9'], ['Norveç', '%7'], ['Güney Afrika C.', '%6'], ['Diğer Ülkeler', '%20']
      ]
    },
    {
      name: 'Nikel',
      category: 'Stratejik',
      page: 's. 142',
      photo: './assets/gorsel-5-10-nikel.webp',
      photoCap: 'Görsel 5.10: Nikel madeni',
      chart: './assets/grafik-5-21-nikel.webp',
      chartCap: 'Grafik 5.21: Dünya nikel rezervlerinin dağılımı',
      text: 'Nikel; yüksek dayanıklılığı, korozyona direnci ve alaşım oluşturma özelliğiyle paslanmaz çelik, pil teknolojileri, havacılık ve elektronik sanayilerinde yaygın olarak kullanılan önemli bir metaldir (Görsel 5.10). Dünya nikel rezervlerinin büyük bölümü Endonezya, Avustralya, Rusya, Filipinler ve Yeni Kaledonya’da bulunmaktadır (Grafik 5.21). Türkiye’de Manisa-Çaldağ ve Gördes, Eskişehir-Mihalıççık-Yunus Emre ve Uşak-Banaz çevresinde nikel yatakları yer almaktadır. Sanayileşme, ihracat ve istihdam açısından önemli katkılar sağlayan nikel bu özellikleriyle stratejik madenler arasında değerlendirilmektedir.',
      turkeySites: 'Manisa-Çaldağ ve Gördes, Eskişehir-Mihalıççık-Yunus Emre, Uşak-Banaz',
      reserves: [
        ['Endonezya', '%42'], ['Avustralya', '%18'], ['Rusya', '%6'], ['Yeni Kaledonya', '%5'], ['Filipinler', '%4'], ['Diğer Ülkeler', '%25']
      ]
    },
    {
      name: 'Niyobyum',
      category: 'Stratejik-Kritik',
      page: 's. 142',
      photo: './assets/gorsel-5-11-niyobyum.webp',
      photoCap: 'Görsel 5.11: Niyobyum madeni',
      chart: './assets/grafik-5-22-niyobyum.webp',
      chartCap: 'Grafik 5.22: Dünya niyobyum rezervlerinin dağılımı',
      text: 'Niyobyum; metallere dayanıklılık ve sertlik kazandıran, özellikle paslanmaz çelik, süper alaşım ve havacılık sanayilerinde kullanılan önemli bir elementtir (Görsel 5.11). Dünya niyobyum rezervlerinin çok büyük bölümü Brezilya’da, geri kalanı ise Kanada, ABD, Kongo Demokratik Cumhuriyeti, Rusya ve Ruanda’da bulunmaktadır (Grafik 5.22). Türkiye’de ekonomik olarak işletilebilir düzeyde niyobyum rezervi bulunmamaktadır. Sanayi üretiminde ve uluslararası ticarette sağladığı katkılar, niyobyumu stratejik öneme sahip madenler arasında konumlandırmaktadır.',
      turkeySites: 'Türkiye’de ekonomik olarak işletilebilir düzeyde niyobyum rezervi bulunmamaktadır.',
      reserves: [
        ['Brezilya', '%94'], ['Kanada', '%5,8'], ['ABD', '%0,1'], ['Diğer Ülkeler', '%0,1']
      ]
    },
    {
      name: 'Boksit (Alüminyum)',
      category: 'Stratejik-Kritik',
      page: 's. 142',
      photo: './assets/gorsel-5-12-boksit.webp',
      photoCap: 'Görsel 5.12: Boksit madeni',
      chart: './assets/grafik-5-23-boksit.webp',
      chartCap: 'Grafik 5.23: Dünya boksit rezervlerinin dağılımı',
      text: "Boksit, alüminyum üretiminin temel ham maddesidir ve hafif, dayanıklı ve geri dönüştürülebilir metal üretiminde kritik bir öneme sahiptir (Görsel 5.12). Dünya boksit rezervlerinin büyük bölümü Gine, Avustralya, Vietnam, Brezilya ve Jamaika'da (Jameyika) yoğunlaşmıştır (Grafik 5.23). Türkiye’de Konya-Seydişehir, Antalya-Akseki ve Muğla-Milas çevresinde önemli boksit yatakları bulunmaktadır. İhracat, istihdam ve sanayi üretimine sağladığı katkılar boksiti ekonomik kalkınma ve sanayileşme süreci açısından stratejik bir maden hâline getirmektedir.",
      turkeySites: 'Konya-Seydişehir, Antalya-Akseki, Muğla-Milas',
      reserves: [
        ['Gine', '%25'], ['Avustralya', '%24'], ['Vietnam', '%19'], ['Brezilya', '%9'], ['Jamaika', '%7'], ['Diğer Ülkeler', '%16']
      ]
    },
    {
      name: 'Çinko',
      category: 'Stratejik-Kritik',
      page: 's. 143',
      photo: './assets/gorsel-5-13-cinko.webp',
      photoCap: 'Görsel 5.13: Çinko madeni',
      chart: './assets/grafik-5-24-cinko.webp',
      chartCap: 'Grafik 5.24: Dünya çinko rezervlerinin dağılımı',
      text: "Çinko; paslanmaya karşı dayanıklılığı ve alaşım oluşturma özelliği sayesinde galvanizli çelik, pirinç, bronz, pil ve kimya sanayilerinde yaygın olarak kullanılan önemli bir metaldir (Görsel 5.13). Dünya çinko rezervlerinin büyük bölümü Çin, Avustralya, Peru, Meksika ve Rusya'da bulunmaktadır (Grafik 5.24). Türkiye’de ise Rize-Çayeli, Adana-Horzum, Kayseri-Aladağ, Kütahya-Simav, İzmir-Bayındır ve Balıkesir-Biga Yarımadası çevresinde çinko yatakları yer almaktadır. Sanayileşme, istihdam ve ihracata sağladığı katkılar çinkoyu ülkeler açısından kritik bir maden hâline getirmektedir.",
      turkeySites: 'Rize-Çayeli, Adana-Horzum, Kayseri-Aladağ, Kütahya-Simav, İzmir-Bayındır, Balıkesir-Biga Yarımadası',
      reserves: [
        ['Çin', '%20'], ['Avustralya', '%20'], ['Rusya', '%13'], ['Peru', '%9'], ['Meksika', '%6'], ['Diğer Ülkeler', '%32']
      ]
    },
    {
      name: 'Demir',
      category: 'Stratejik-Kritik',
      page: 's. 143',
      photo: './assets/gorsel-5-14-demir.webp',
      photoCap: 'Görsel 5.14: Demir madeni',
      chart: './assets/grafik-5-25-demir.webp',
      chartCap: 'Grafik 5.25: Dünya demir rezervlerinin dağılımı',
      text: 'Demir, sanayide en yaygın kullanılan metaldir ve çelik, makine, inşaat, ulaşım ve enerji altyapısının temel ham maddesini oluşturur (Görsel 5.14). Dünya demir rezervlerinin büyük bölümü Avustralya, Brezilya, Çin, Hindistan ve Rusya’da yoğunlaşmaktadır (Grafik 5.25). Türkiye’de Sivas, Malatya, Bingöl, Adana ve Kayseri çevresinde önemli demir yatakları bulunmaktadır. Sanayi üretimine, ihracata ve istihdama sağladığı katkılar demiri ekonomik kalkınma ve uluslararası ticaret açısından stratejik bir maden hâline getirmektedir.',
      turkeySites: 'Sivas, Malatya, Bingöl, Adana, Kayseri',
      reserves: [
        ['Avustralya', '%28'], ['Brezilya', '%18'], ['Çin', '%14'], ['Hindistan', '%10'], ['Rusya', '%7'], ['Diğer Ülkeler', '%23']
      ]
    },
    {
      name: 'Manganez',
      category: 'Stratejik-Kritik',
      page: 's. 143',
      photo: './assets/gorsel-5-15-manganez.webp',
      photoCap: 'Görsel 5.15: Manganez madeni',
      chart: './assets/grafik-5-26-manganez.webp',
      chartCap: 'Grafik 5.26: Dünya manganez rezervlerinin dağılımı',
      text: "Manganez; metallere dayanıklılık ve sertlik kazandıran, özellikle çelik üretimi, pil teknolojileri ve kimya sanayisinde kullanılan önemli bir elementtir (Görsel 5.15). Dünya manganez rezervlerinin büyük kısmı Güney Afrika Cumhuriyeti, Avustralya, Çin, Gabon ve Hindistan'da yoğunlaşmaktadır (Grafik 5.26). Türkiye’de Denizli, Burdur, Adıyaman, Sivas, Kütahya, Erzincan ve Antalya çevresinde manganez yatakları bulunmasına rağmen bu yatakların çoğu düşük tenörlüdür. Sanayi üretimi ve dış ticarete sağladığı katkılar, manganezi ekonomik kalkınma ve stratejik üretim açısından önemli bir maden hâline getirmektedir.",
      turkeySites: 'Denizli, Burdur, Adıyaman, Sivas, Kütahya, Erzincan, Antalya (çoğu düşük tenörlü)',
      reserves: [
        ['Güney Afrika C.', '%33'], ['Avustralya', '%29'], ['Çin', '%17'], ['Gabon', '%4'], ['Hindistan', '%2'], ['Diğer Ülkeler', '%15']
      ]
    }
  ],
  nte: {
    page: 's. 144',
    title: 'Nadir Toprak Elementleri (NTE) ve Türkiye’nin Yükselen Gücü',
    image: './assets/infografik-nte.webp',
    imageCaption: 'Nadir Toprak Elementleri (NTE) — Eskişehir-Beylikova, Sivas, Burdur, Malatya ve 17 NTE Elementi (s. 144)',
    paragraphs: [
      'Türkiye, sahip olduğu geniş nadir toprak elementi (NTE) rezervleriyle küresel madencilikte yükselen bir güç konumundadır. <strong>Eskişehir-Beylikova</strong> bölgesinde belirlenen yaklaşık <strong>694 milyon tonluk rezerv</strong>, Türkiye’yi Çin’in ardından <strong>dünyanın bir alanda bulunan ikinci en büyük NTE kaynağı</strong> hâline getirmiştir. Bölgede yürütülen çalışmalar sonucunda kurulan pilot tesisin <strong>yıllık 10 bin ton üretim</strong> kapasitesine ulaşması hedeflenmekte, bunu takip eden süreçte <strong>570 bin tonluk</strong> sanayi ölçekli saflaştırma tesisinin faaliyete geçmesi planlanmaktadır.',
      '<strong>Sivas, Burdur ve Malatya</strong> çevresinde tespit edilen yeni sahalar, Türkiye’nin bu alandaki potansiyelini daha da güçlendirmektedir. Tüm bu gelişmeler, ülkenin nadir toprak elementi pazarında söz sahibi bir aktör hâline gelme yolunda önemli bir eşiği aşmakta olduğunu göstermektedir.'
    ],
    elements: [
      { z: 21, sym: 'Sc', name: 'Skandiyum' },
      { z: 39, sym: 'Y', name: 'İtriyum' },
      { z: 57, sym: 'La', name: 'Lantan' },
      { z: 58, sym: 'Ce', name: 'Seryum' },
      { z: 59, sym: 'Pr', name: 'Praseodim' },
      { z: 60, sym: 'Nd', name: 'Neodimyum' },
      { z: 61, sym: 'Pm', name: 'Prometyum' },
      { z: 62, sym: 'Sm', name: 'Samaryum' },
      { z: 63, sym: 'Eu', name: 'Evropiyum' },
      { z: 64, sym: 'Gd', name: 'Gadolinyum' },
      { z: 65, sym: 'Tb', name: 'Terbiyum' },
      { z: 66, sym: 'Dy', name: 'Diprosyum' },
      { z: 67, sym: 'Ho', name: 'Holmiyum' },
      { z: 68, sym: 'Er', name: 'Erbiyum' },
      { z: 69, sym: 'Tm', name: 'Tulyum' },
      { z: 70, sym: 'Yb', name: 'İterbiyum' },
      { z: 71, sym: 'Lu', name: 'Lutesyum' }
    ]
  },
  etkinlikMaden: {
    page: 's. 145–146',
    title: "Etkinlik: Dünyada ve Türkiye'de Stratejik-Kritik Madenlerin Önemi",
    meta: ['35 dk.', 'Grup', 'Amaç: Stratejik-kritik madenlerin ülke ekonomisi ve ülkeler arası ilişkilerdeki yerini inceleyerek çıkarım yapabilme'],
    step1QA: [
      {
        q: '1. Adım — Ülke Ekonomisi Üzerine Varsayımlar',
        a: 'Stratejik-kritik madenlere sahip ülkeler bu madenleri yalnızca ham madde olarak değil, yüksek katma değerli uç ürünlere dönüştürerek işlediklerinde ihracat gelirlerini, istihdamı, sanayi üretimini ve teknolojik bağımsızlıklarını büyük ölçüde artırırlar.'
      },
      {
        q: '1. Adım — Ülkeler Arası İlişkiler Üzerine Varsayımlar',
        a: 'Küresel rezerv ve üretimde yüksek paya sahip ülkeler tedarik zincirinde stratejik bir pazarlık ve diplomatik güç kazanır; bu madenlere bağımlı ülkelerle uzun vadeli ticaret anlaşmaları, ortak yatırımlar ve stratejik iş birlikleri kurulur, ancak arz kesintisi riski jeopolitik rekabeti de artırabilir.'
      }
    ],
    mapImage: './assets/harita-dunya-maden-ornekler.webp',
    mapCaption: '2. Adım Haritası: Bazı stratejik-kritik madenlere ilişkin örnek ülkeler (Türkiye – Bor, KDC – Kobalt, Endonezya – Nikel, Avustralya – Demir) — s. 145',
    tableHeaders: ['Ülke', 'Maden', 'Dünya Rezerv Payı (%)', 'Dünya Üretim Payı (%)'],
    tableRows: [
      ['Kongo DC', 'Kobalt', '50', '70,81'],
      ['Türkiye', 'Bor', '74', '40,07'],
      ['Endonezya', 'Nikel', '42', '54,99'],
      ['Avustralya', 'Demir', '28', '33,71']
    ],
    zitPanelSteps: [
      'Öğretmeninizin rehberliğinde sınıfta iki gruba ayrılınız; her grupta soru yönelten/cevaplayan panelistleri, raportörü ve zaman tutucuyu belirleyiniz.',
      '15 dakikalık hazırlık süresinde tablo ve haritadan hareketle stratejik-kritik madenlerin ülke ekonomisi ve uluslararası ilişkilerdeki etkilerini tartışmaya açacak sorgulayıcı ifadeler (ne, neden, nasıl vb.) içeren en az üç soru oluşturunuz.',
      'Soru soran grup ilk sorusunu karşı gruba yöneltir; cevaplayan grup haritalardan yararlanarak yanıt verir; raportör öne çıkan görüşleri not eder. Her tur sonunda gruplar rol değiştirir.',
      'Öne çıkan görüşleri tartışarak Kobalt, Bor, Nikel ve Demir karşılaştırma tablosunu doldurunuz (4. ve 5. Adımlarda önermelerinizi ve küresel etkileri sınıfla paylaşınız).'
    ],
    samplePanelQuestions: [
      'Kongo DC dünya kobalt rezervinin %50’sine sahipken üretimin %70,81’ini tek başına yapması elektrikli araç ve batarya tedarik zincirini nasıl etkilemektedir?',
      'Türkiye dünya bor rezervinin %74’üne sahipken dünya üretim payının %40,07 olması katma değerli işleme ve dış ticaret açısından ne gibi fırsatlar sunmaktadır?',
      'Endonezya’nın nikelde (%42 rezerv / %54,99 üretim) ve Avustralya’nın demirde (%28 rezerv / %33,71 üretim) küresel payı bu ülkelerin uluslararası diplomatik ve ekonomik ilişkilerini nasıl şekillendirir?'
    ],
    comparisonQA: [
      {
        q: '3. Adım Karşılaştırma Tablosu: Kobalt, Bor, Nikel ve Demir’in Ülke Ekonomisindeki ve Ülkeler Arası İlişkilerdeki Yeri',
        a: '• Kobalt (Kongo DC — %50 rezerv / %70,81 üretim): Ekonomide temel ihracat geliri ve istihdam kaynağıdır; ancak ham madde ihracatı yerine işleme tesislerinin kurulması katma değeri artırır. Uluslararası ilişkilerde elektrikli araç bataryası ve enerji depolama için kritik olduğundan küresel teknoloji devlerinin yoğun rekabet ve yatırım odağındadır.\n• Bor (Türkiye — %74 rezerv / %40,07 üretim): Cam, seramik, deterjan, tarım, savunma, enerji depolama ve nükleer alanlarda kritik gelir ve sanayi gücü sağlar; uç ürün üretimiyle ekonomik katkı büyür. Uluslararası ilişkilerde Türkiye’ye küresel liderlik ve stratejik ticaret üstünlüğü kazandırır.\n• Nikel (Endonezya — %42 rezerv / %54,99 üretim): Paslanmaz çelik ve pil teknolojileriyle sanayileşme, ihracat ve istihdamı hızla büyütür. Uluslararası ilişkilerde batarya üreticisi ülkelerle stratejik yatırım ve tedarik anlaşmalarında belirleyici güçtür.\n• Demir (Avustralya — %28 rezerv / %33,71 üretim): Çelik, makine, inşaat ve ulaşım altyapısının ana ham maddesi olarak çok yüksek ihracat geliri sağlar. Uluslararası ilişkilerde özellikle büyük sanayi ülkeleriyle (Çin vb.) köklü ticaret bağları ve ekonomik istikrar oluşturur.'
      },
      {
        q: '4–5. Adımlar & Değerlendirme: Örnek Önerme ve En Önemli Çıkarım',
        a: 'Önerme: “Stratejik ve kritik maden rezervlerini yüksek katma değerli sanayi ürünlerine dönüştürebilen ülkeler yalnızca ihracat gelirlerini artırmakla kalmaz, küresel tedarik zincirlerinde ve uluslararası ilişkilerde de belirleyici stratejik güç kazanırlar.” En önemli çıkarım: Madenlerin gerçek değeri, ham olarak satılmasından çok ileri teknoloji, enerji ve savunma sanayilerinde işlenerek kullanılmasından doğar.'
      }
    ]
  },
  calismaYapragi53: {
    page: 's. 147',
    title: '5.3 Çalışma Yaprağı',
    questions: [
      {
        q: '1. Türkiye’nin stratejik-kritik öneme sahip bor madeni rezervleri bakımından dünyada ilk sırada yer almasının ülke ekonomisi ve ülkeler arası ilişkiler üzerindeki etkisine ilişkin varsayımlarınızı yazınız.',
        a: 'Türkiye’nin dünya bor rezervlerinin yaklaşık %74’üne sahip olması; ihracat gelirlerini artırmakta, cam–seramik–enerji–savunma gibi sanayi kollarına yerli ham madde sağlamakta ve teknolojik bağımsızlığı desteklemektedir. Ülkeler arası ilişkilerde ise Türkiye’yi kritik bir tedarikçi ve enerji/ileri teknoloji iş birliklerinde stratejik bir ortak hâline getirmektedir.'
      },
      {
        q: '2. Dünya ve Türkiye’nin stratejik-kritik madenler bakımından benzer ve farklı yönlerini yazınız.',
        a: 'Benzerlikler: Hem dünyada hem Türkiye’de stratejik-kritik madenler sanayi, savunma, enerji dönüşümü ve ileri teknolojinin temel girdileridir ve yeryüzüne dengesiz dağılmışlardır. Farklılıklar: Türkiye bor (%74 rezerv), krom (%5 rezerv / %8 üretim) ve Eskişehir-Beylikova NTE (694 milyon ton ile tek alanda dünya 2.si) bakımından küresel ölçekte çok güçlüdür; buna karşılık niyobyum gibi bazı madenlerde ekonomik işletilebilir rezervi yoktur ve manganez yataklarının çoğu düşük tenörlüdür.'
      },
      {
        q: '3. Stratejik-kritik madenlerin ülke ekonomisi ve ülkeler arası ilişkiler üzerindeki etkisine yönelik bir önerme yazınız.',
        a: 'Stratejik-kritik maden rezervlerini sürdürülebilir madencilik ve ileri teknolojiyle işleyen ülkeler, ekonomik kalkınmada ve küresel tedarik zinciri diplomasisinde vazgeçilmez bir konum elde ederler.'
      },
      {
        q: '4. Stratejik-kritik madenlerin gelecekte ülkelerin ekonomileri ve iş birlikleri üzerindeki etkisini kısaca yazınız.',
        a: 'Elektrikli araçlar, yenilenebilir enerji sistemleri, yapay zekâ donanımları ve savunma teknolojileri yaygınlaştıkça kobalt, nikel, titanyum, bor ve NTE’ye talep katlanarak artacaktır. Bu durum ülkeler arasında ortak ar-ge, saflaştırma tesisleri ve uzun vadeli güvenli tedarik zinciri iş birliklerini zorunlu kılacaktır.'
      }
    ]
  },
  hapBilgiler: [
    'Cevher = maden içeren ekonomik kayaç; Maden rezervi = yataktaki henüz çıkarılmamış toplam miktar; Tenör = çıkarılan cevherdeki maden oranı.',
    'Stratejik maden = jeopolitik ve ulusal güvenlik temelli; Kritik maden = ekonomik ve tedarik zinciri temelli öncelik. Bor “potansiyel kritik” ve Türkiye için kritik maden kabul edilir.',
    'Türkiye dünya bor rezervlerinin %74’üne (Kırka, Emet, Bigadiç, Kestelek) sahiptir ve dünya üretim payı %40,07’dir.',
    'Eskişehir-Beylikova’daki ~694 milyon tonluk NTE rezervi, Çin’in ardından dünyanın tek alanda bulunan 2. en büyük NTE kaynağıdır (yıllık 10 bin ton pilot / 570 bin ton saflaştırma hedefi); Sivas, Burdur, Malatya yeni sahalardır.',
    'Rezerv liderleri: Bor → Türkiye (%74), Kobalt → KDC (%55 rezerv, %70,81 üretim), Krom → Kazakistan (%41), Molibden → Çin (%39), Titanyum → Avustralya (%38), Nikel → Endonezya (%42), Niyobyum → Brezilya (%94), Boksit → Gine (%25), Çinko → Çin & Avustralya (%20’şer), Demir → Avustralya (%28), Manganez → Güney Afrika C. (%33).'
  ]
};
