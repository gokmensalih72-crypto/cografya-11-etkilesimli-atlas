(function () {
  window.COG11 = window.COG11 || {};
  window.COG11.MCQ_BANK = window.COG11.MCQ_BANK || [];
  window.COG11.OPEN_BANK = window.COG11.OPEN_BANK || [];

  const rawMcqs = [
    // ==================== TEST 1 (10 u3-t1 + 10 u3-t2 = 20) ====================
    ['u3-t1', 'COĞ.11.3.1', 1, 'Temel', 'Yeryüzündeki toplam su varlığının yaklaşık %2,5’i tatlı sudur. Bu tatlı suyun en büyük bölümü (%68,7) aşağıdakilerden hangisindedir?', ['Buzullarda ve kalıcı karlarda', 'Akarsularda', 'Tatlı su göllerinde', 'Atmosferdeki su buharında', 'Bataklıklarda'], 'Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, %1,2’si yüzey tatlı sularındadır.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Temel', 'Türkiye’nin en büyük gölü olup kimyasal özelliği bakımından "sodalı" su yapısına sahip göl hangisidir?', ['Van Gölü', 'Beyşehir Gölü', 'Tuz Gölü', 'Sapanca Gölü', 'Eğirdir Gölü'], 'Van Gölü kapalı havzada yer alan sodalı bir volkanik set/tektonik göldür.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Temel', 'Aşağıdaki yer altı kaynak türlerinden hangisi aktif volkanizma gerektirdiği için Türkiye’de görülmez?', ['Gayzer kaynağı', 'Karstik kaynak', 'Fay (termal) kaynağı', 'Artezyen kaynağı', 'Yamaç kaynağı'], 'Gayzerler aktif volkanik kuşaklarda (İzlanda, Yellowstone vb.) oluşur.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Orta', 'Su döngüsünde bitkilerin yapraklarından atmosfere su buharı vermesi olayına ne ad verilir?', ['Terleme (transpirasyon)', 'Sızma', 'Yüzey akışı', 'Donma', 'Karstlaşma'], 'Su döngüsünde buharlaşmaya ek olarak bitkiler terleme yoluyla atmosfere nem kazandırır.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Orta', 'Afrika’daki Çad Gölü’nün 1964–1990 arasında 25.000 km²’den 2.000 km²’ye (~10 kat) küçülmesinde aşağıdakilerden hangisi birlikte etkili olmuştur?', ['İklim değişikliği/kuraklık ve besleyen nehirlerin aşırı sulamada kullanılması', 'Kutuplardaki buzul kalınlaşması', 'Aşırı yağış ve taşkınlar', 'Gölün okyanusa birleşmesi', 'Tektonik çöküntünün tamamen dolması'], 'Hem kuraklık hem de kontrolsüz tarımsal su çekimi 30 milyondan fazla insanı etkileyen bir kriz doğurmuştur.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Temel', 'Uluslararası öneme sahip sulak alanları (gelgit anında 6 metreyi geçmeyen) korumak için 1971’de imzalanan ve Türkiye’nin 1994’te onayladığı sözleşme hangisidir?', ['Ramsar Sözleşmesi', 'Montreal Protokolü', 'Kyoto Protokolü', 'Lozan Antlaşması', 'OPEC Sözleşmesi'], 'Türkiye’de 14 Ramsar alanı (184.487 ha), 53 ulusal ve 9 mahallî sulak alan bulunmaktadır.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Orta', 'Aşağıdaki eşleştirmelerden hangisi su kaynaklarının "akış/hareket durumuna göre" sınıflandırmasına uygundur?', ['Lentik (durgun): göller · Lotik (akıcı): akarsular', 'Lentik: nehirler · Lotik: buzullar', 'Tuzlu: okyanus · Tatlı: buzul', 'Doğal: baraj · Yapay: deniz', 'Sıcak: gayzer · Soğuk: karstik'], 'Lentik durgun su kütlelerini, lotik akıcı su kütlelerini ifade eder.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Orta', 'Türkiye’de aşağıdaki göllerden hangisi oluşum kökeni bakımından karstik özellik taşır?', ['Salda Gölü', 'Van Gölü', 'Büyükçekmece Gölü', 'Atatürk Baraj Gölü', 'Tortum Gölü'], 'Göller Yöresi’ndeki Salda ve Avlan gibi göller karstik çözünmeyle oluşmuştur.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Temel', 'Dünyadaki sıvı yüzey tatlı sularının yaklaşık %20’sini tek başına barındıran derin tektonik göl hangisidir?', ['Baykal Gölü', 'Tuz Gölü', 'Lut Gölü', 'Çad Gölü', 'Aral Gölü'], 'Rusya’daki Baykal Gölü 1.740 m derinlikle dünyanın en derin gölüdür.'],
    ['u3-t1', 'COĞ.11.3.1', 1, 'Orta', 'Kuzey Anadolu Fayı ve Ege kırık hatları boyunca sıcak su (termal) kaynaklarının yaygın olması hangi kaynak türüyle ilgilidir?', ['Fay kaynağı', 'Buzul kaynağı', 'Karstik voklüz', 'Vadi kaynağı', 'Yağmur göleti'], 'Derin fay hatları yer altındaki sıcak suların yüzeye ulaşmasını sağlar.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', 'Aşağıdaki akarsulardan hangisi hem "sınıraşan" hem de Türkiye–Yunanistan arasında "sınır oluşturan" sudur?', ['Meriç', 'Fırat', 'Kızılırmak', 'Sakarya', 'Yeşilırmak'], 'Meriç Bulgaristan’da doğar ve Türkiye–Yunanistan sınırını çizerek Ege’ye dökülür.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', 'Türkiye’nin 1982 BM Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi gerekçesi nedir?', ['Ege Denizi’nin çok adalı yarı kapalı yapısı nedeniyle 12 mil kuralının açık denizlere çıkışı engelleyecek olması', 'Türkiye’nin deniz kıyısının bulunmaması', 'Karadeniz’e hiç akarsu dökülmemesi', 'Akdeniz’de deniz ticaretinin olmaması', 'Sözleşmenin yalnızca okyanus devletlerini kapsaması'], 'Türkiye Ege’nin özel coğrafyasında hakkaniyet ilkesini savunmaktadır.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', 'Esas hattan 200 deniz miline kadar ilan edilebilen; su sütunu ve tabandaki canlı-cansız tüm kaynaklar üzerinde ekonomik hak tanıyan deniz yetki alanı hangisidir?', ['Münhasır Ekonomik Bölge (MEB)', 'İç sular', 'Bitişik bölge (24 nm)', 'Açık deniz', 'Akarsu havzası'], 'MEB 200 nm’ye kadar ekonomik egemenlik sağlarken Bitişik Bölge 24 nm’ye kadar gümrük/güvenlik denetim alanıdır.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'İleri', 'Kıta Sahanlığı ile Münhasır Ekonomik Bölge (MEB) arasındaki temel hukuki fark hangisidir?', ['Kıta sahanlığı doğal uzantı gereği ilan edilmese de vardır; MEB ise ilan edilmelidir.', 'Kıta sahanlığı yalnızca balıkçılığı kapsar.', 'MEB sadece göllerde uygulanır.', 'Kıta sahanlığı 3 mil ile sınırlıdır.', 'İkisi de yalnızca ada devletlerine özgüdür.'], 'Kıta sahanlığı doğuştan (ab initio) vardır; MEB ilan gerektirir.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Temel', 'Mersin Anamur Alaköprü Barajı’ndan alınan tatlı suyun Akdeniz altından askılı boru hattıyla KKTC Geçitköy Barajı’na taşındığı proje hangisidir?', ['KKTC Su Temin Projesi', 'GAP Sulama Projesi', 'KOP Projesi', 'Melen Su Projesi', 'Ilısu Barajı Projesi'], 'Dünyada türünün ilk örneği olan bu proje Türkiye’nin su diplomasisinin sembolüdür.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Temel', 'Türkiye’de tam ulusal egemenlik altında sayılan ve esas hattın kara tarafında kalan deniz alanı hangisidir?', ['İç sular (Marmara Denizi, koy ve körfezler)', 'Açık deniz', 'Uluslararası boğaz ötesi', 'Okyanus tabanı', '200 mil dışı bölge'], 'Marmara Denizi ve koy/körfezler Türkiye’nin iç sularıdır.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', 'Aşağıdaki akarsulardan hangisi Lübnan’da doğup Suriye üzerinden geçerek Hatay’dan Akdeniz’e dökülür?', ['Asi Nehri', 'Çoruh Nehri', 'Fırat Nehri', 'Aras Nehri', 'Sakarya Nehri'], 'Asi Nehri dışarıdan doğup Türkiye’den denize dökülen sınıraşan bir sudur.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', '2019 yılında imzalanan Türkiye–Libya Anlaşması Doğu Akdeniz’de neyi tescillemiştir?', ['Türkiye’nin batı deniz yetki alanı sınırlarını', 'Karadeniz’de balıkçılık yasağını', 'Ege’deki nehir rejimlerini', 'Kızıldeniz tuzluluk oranını', 'Van Gölü su seviyesini'], 'Anlaşma BM nezdinde Doğu Akdeniz deniz yetki alanı sınırlarını belirlemiştir.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Temel', 'Vakıf çeşmeleri, sebiller, şadırvanlar ve Mimar Sinan’ın Mağlova Kemeri Türkiye’deki su kaynaklarının hangi etkisine örnektir?', ['Sosyokültürel ve tarihî su kültürü', 'Jeopolitik deniz sınırı', 'Tektonik deprem dalgası', 'Petrol arıtma', 'Maden çıkarma'], 'Türk-İslam medeniyetinde su mimarisi zengin bir sosyokültürel miras yaratmıştır.'],
    ['u3-t2', 'COĞ.11.3.2', 1, 'Orta', 'Türkiye’nin dağlık ve engebeli yapısının akarsularına kazandırdığı en önemli ekonomik avantaj hangisidir?', ['Yüksek hidroelektrik enerji (HES) potansiyeli', 'Tüm akarsularda büyük okyanus gemisi ulaşımı', 'Yıl boyu donmuş akarsu yüzeyi', 'Gelgit santrallerinin yaygınlığı', 'Tatlı su balıklarının yok olması'], 'Yüksek eğim ve akış hızı hidroelektrik enerji üretimini avantajlı kılar.'],

    // ==================== TEST 2 (10 u3-t1 + 10 u3-t2 = 20) ====================
    ['u3-t1', 'COĞ.11.3.1', 2, 'Temel', 'Dünya üzerindeki toplam su varlığının yaklaşık yüzde kaçı tuzlu sudur?', ['%97,5', '%68,7', '%30,1', '%50,0', '%12,5'], 'Okyanus ve denizler toplam su varlığının yaklaşık %97,5’ini oluşturur.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Orta', 'Erişilebilir yüzey tatlı suları (akarsu, tatlı göl, bataklık) tüm dünya tatlı su varlığının yaklaşık yüzde kaçıdır?', ['%1,2', '%68,7', '%30,1', '%90,0', '%45,0'], 'Yüzey tatlı suları sınırlıdır; korunması hayati önem taşır.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Temel', 'Türkiye’nin en büyük tatlı su gölü aşağıdakilerden hangisidir?', ['Beyşehir Gölü', 'Van Gölü', 'Tuz Gölü', 'Burdur Gölü', 'Acıgöl'], 'Beyşehir Gölü Türkiye’nin en büyük tatlı su gölüdür.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Orta', 'Sınırlarımız içindeki en uzun akarsu ile toplam uzunluğu en fazla olan akarsu sırasıyla hangileridir?', ['Kızılırmak – Fırat', 'Sakarya – Meriç', 'Fırat – Gediz', 'Dicle – Kızılırmak', 'Seyhan – Aras'], 'Kızılırmak (1.355 km) ülke içindeki en uzun, Fırat (2.800 km) toplamda en uzun akarsudur.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Orta', 'Aşağıdakilerden hangisi Türkiye’deki Ramsar sulak alanlarından biri DEĞİLDİR?', ['Atatürk Baraj Gölü', 'Kızılırmak Deltası', 'Göksu Deltası', 'Manyas (Kuş) Gölü', 'Sultan Sazlığı'], 'Atatürk Baraj Gölü yapay bir rezervuar olup Ramsar listesinde değildir.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Orta', 'Ekvatoral iklimde akan Amazon ve Kongo nehirlerinin akım rejimlerinin yıl boyu düzenli olmasının temel nedeni nedir?', ['Yıl boyunca düzenli ve bol yağış almaları', 'Kışın tamamen donmaları', 'Çöl kuşağından geçmeleri', 'Sadece kar erimesiyle beslenmeleri', 'Üzerlerinde hiç bitki örtüsü olmaması'], 'Düzenli yağış rejimi akarsu debisinin yıl boyu yüksek ve dengeli olmasını sağlar.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Temel', 'İki geçirimsiz tabaka arasındaki basınçlı yer altı suyunun sondajla yüzeye çıkarıldığı kaynak hangisidir?', ['Artezyen', 'Gayzer', 'Fay', 'Karstik', 'Yamaç'], 'Artezyen kuyuları çanak yapılı havzalarda basınçla yüzeye çıkar.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Orta', 'Toros Dağları’nda (Akdeniz Bölgesi) karstik (voklüz) kaynakların bol su vermesinin ana sebebi nedir?', ['Çözünebilir kireçtaşı tabakalarında geniş yer altı kanallarının bulunması', 'Bölgenin yıl boyu donmuş olması', 'Aktif yanardağların lav püskürtmesi', 'Hiç yağış düşmemesi', 'Arazinin tamamen kilden oluşması'], 'Karstik kireçtaşı yapısı bol su depolayıp güçlü kaynaklarla boşaltır.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'İleri', 'Çad Gölü’ndeki su kaybının bölge halkı üzerindeki en ciddi sosyoekonomik sonucu nedir?', ['Balıkçılık/tarım çöküşü, gıda krizi ve göç hareketlerinin artması', 'Nüfusun hızla zenginleşip göle göç etmesi', 'Deniz ticaretinin iki katına çıkması', 'Bölgede orman alanlarının beş katına çıkması', 'Enerji üretiminin tamamen bedava olması'], 'Göl ekosistemi çöktüğünde geçim kaynakları tükenir ve insani krizler doğar.'],
    ['u3-t1', 'COĞ.11.3.1', 2, 'Temel', 'Aşağıdakilerden hangisi yapay (beşerî) bir su kütlesidir?', ['Yusufeli Baraj Gölü', 'Sapanca Gölü', 'Tuz Gölü', 'Nemrut Krater Gölü', 'Salda Gölü'], 'Baraj rezervuarları ve insan yapımı kanallar yapay su kütleleridir.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Temel', 'Türkiye’nin toplam deniz kıyısı uzunluğu yaklaşık ne kadardır?', ['8.333 km', '1.200 km', '2.500 km', '18.000 km', '450 km'], 'Üç tarafı denizlerle çevrili Türkiye’nin kıyı uzunluğu ~8.333 km’dir.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Orta', 'Türkiye Karadeniz ve Akdeniz’de kaç deniz mili kara suyu uygulamaktadır?', ['12 deniz mili', '3 deniz mili', '6 deniz mili', '200 deniz mili', '1 deniz mili'], 'Türkiye Karadeniz ve Akdeniz’de 12 mil, Ege Denizi’nde 6 mil kara suyu uygular.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Orta', 'Aşağıdaki akarsulardan hangisi Türkiye ile Ermenistan arasındaki sınırı oluşturan akarsudur?', ['Arpaçay ve Aras', 'Susurluk', 'Gediz', 'Bakırçay', 'Göksu'], 'Arpaçay ve Aras’ın bir kesimi siyasi sınır çizer.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Temel', 'Fırat ve Dicle nehirlerinin Türkiye’den doğup Suriye ve Irak üzerinden Basra Körfezi’ne dökülmesi onları hangi sınıfa sokar?', ['Sınıraşan sular', 'İç sular', 'Kapalı havza akarsuları', 'Buzul nehirleri', 'Yapay kanallar'], 'Birden fazla ülke sınırını kesen akarsulara sınıraşan su denir.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Orta', 'Nil Havzası’nda Etiyopya’nın inşa ettiği Büyük Rönesans Barajı aşağıdaki ülkelerden hangileriyle su paylaşım tartışması doğurmuştur?', ['Mısır ve Sudan', 'Norveç ve İsveç', 'Şili ve Peru', 'Kanada ve Meksika', 'Japonya ve Kore'], 'Aşağı havza ülkeleri olan Mısır ve Sudan su miktarı açısından doğrudan etkilenmektedir.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Orta', 'Türkiye’nin Mavi Vatan vizyonu aşağıdaki denizlerden hangilerini kapsar?', ['Karadeniz, Marmara Denizi, Ege Denizi ve Doğu Akdeniz', 'Yalnızca Hazar Denizi', 'Sadece Kızıldeniz', 'Yalnızca Atlas Okyanusu', 'Büyük Okyanus kıyıları'], 'Mavi Vatan Türkiye’nin çevre denizlerindeki egemenlik ve hak alanlarının bütünüdür.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'İleri', 'Türkiye’nin sınıraşan sular konusunda benimsediği uluslararası ilke hangisidir?', ['Hakça, makul ve optimum kullanım', 'Aşağı havzaya hiç su bırakmama', 'Suyun yalnızca bir ülkeye ait olması', 'Baraj yapımının tamamen yasaklanması', 'Su paylaşımında verilerin gizlenmesi'], 'Türkiye bilimsel veriye ve karşılıklı faydaya dayalı hakça kullanımı savunur.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Temel', 'Çoruh Nehri ve Köprüçay gibi akarsularda yapılan rafting sporu su kaynaklarının hangi etkisine örnektir?', ['Sosyokültürel ve turizm etkisi', 'Jeolojik fay hareketi', 'Kara suyu daralması', 'Maden çıkarma', 'Okyanus asitlenmesi'], 'Su sporları turizm ve toplumsal kültürel yaşamı besler.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'Orta', 'Türkiye–Bulgaristan sınırını oluşturan küçük akarsu aşağıdakilerden hangisidir?', ['Mutlu Dere', 'Yeşilırmak', 'Seyhan', 'Ceyhan', 'Büyük Menderes'], 'Mutlu Dere Trakya’da Türkiye–Bulgaristan sınırının bir bölümünü oluşturur.'],
    ['u3-t2', 'COĞ.11.3.2', 2, 'İleri', 'İstanbul ve Çanakkale Boğazları’nın küresel ticaret ve Türkiye ekonomisi için stratejik önemi nereden gelir?', ['Karadeniz’e kıyısı olan ülkelerin açık denizlere tek deniz çıkışı olmasından', 'İçlerinde hiç gemi geçmemesinden', 'Sadece tarımsal sulama için kullanılmasından', 'Buzullar nedeniyle yıl boyu kapalı olmasından', 'Sadece iç göl taşımacılığına hizmet etmesinden'], 'Türk Boğazları enerji, tahıl ve ticaret taşımacılığında hayati geçiş noktalarıdır.'],

    // ==================== TEST 3 (10 u3-t1 + 10 u3-t2 = 20) ====================
    ['u3-t1', 'COĞ.11.3.1', 3, 'Temel', 'Dünya yüzeyinin yaklaşık yüzde kaçı sularla kaplıdır?', ['%71', '%29', '%50', '%90', '%42'], 'Dünya’nın %71’i sularla, %29’u karalarla kaplıdır.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Türkiye’de buzul ve sirk göllerine aşağıdaki dağların hangisinde rastlanmaz?', ['İzmir Bozdağlar etekleri (düşük kıyı)', 'Kaçkar Dağları', 'Cilo (Buzul) Dağı', 'Ağrı Dağı', 'Aladağlar yüksek kesimleri'], 'Buzul gölleri yüksek zirvelerde görülür; alçak kıyı kesimlerinde oluşmaz.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Su döngüsünde yağmur ve kar sularının geçirimli toprak/kayaçlardan yer altına inerek akiferleri beslemesine ne denir?', ['Sızma (infiltrasyon)', 'Buharlaşma', 'Yoğuşma', 'Kırağılaşma', 'Süblimleşme'], 'Sızma yer altı tatlı su rezervlerinin yenilenmesini sağlar.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Tuz Gölü ve Burdur Gölü’nün tatlı su gölü olmamasının ortak temel coğrafi nedeni nedir?', ['Dışarıya akışlarının (gideğenlerinin) olmaması ve kapalı havzada yer almaları', 'Çok yüksek yağış almaları', 'Denize doğrudan bağlı olmaları', 'Buzul erimesiyle beslenmeleri', 'Karadeniz kıyısında bulunmaları'], 'Gideğeni olmayan kapalı havza göllerinde buharlaşma mineral birikimini artırır.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Temel', 'Dünyadaki debisi (akımı) en yüksek akarsu aşağıdakilerden hangisidir?', ['Amazon Nehri', 'Nil Nehri', 'Fırat Nehri', 'Meriç Nehri', 'Tuna Nehri'], 'Ekvatoral yağmur ormanlarından beslenen Amazon debide dünyada ilk sıradadır.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Okyanusların küresel çevre dengesi açısından en önemli iki görevi hangisidir?', ['İklimi dengelemesi ve atmosferdeki CO₂’yi emip oksijen üretimine katkı sağlaması', 'Tüm tatlı suyu tek başına içme suyu yapması', 'Kara kütlelerini büyütmesi', 'Rüzgârların oluşumunu tamamen durdurması', 'Deprem dalgalarını başlatması'], 'Okyanuslar gezegenin başlıca ısı ve karbon düzenleyicileridir.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'İleri', 'Orta Asya’daki Aral Gölü ile Afrika’daki Çad Gölü arasındaki temel ortak sorun nedir?', ['Yanlış su yönetimi ve iklim etkisiyle göl alanlarının dramatik biçimde küçülmesi', 'Her ikisinin de aşırı büyüyerek şehirleri basması', 'Her ikisinin de aktif volkanik göl olması', 'Her ikisinde de hiç tarımsal sulama yapılmaması', 'Her ikisinin de kutup dairesi içinde bulunması'], 'İki göl de sürdürülemez havza kullanımının küresel uyarı örnekleridir.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Temel', 'Tatlı su kaynaklarının ikinci en büyük deposu (%30,1) aşağıdakilerden hangisidir?', ['Yer altı suları', 'Akarsular', 'Tatlı göller', 'Atmosfer buharı', 'Barajlar'], 'Buzullardan (%68,7) sonra en büyük tatlı su deposu yer altı sularıdır.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Büyükçekmece ve Küçükçekmece gölleri oluşum bakımından hangi gruba girer?', ['Kıyı set (lagün) gölü', 'Karstik göl', 'Volkanik krater gölü', 'Buzul gölü', 'Yapay baraj'], 'Koy ağızlarının kıyı oku ile kapanmasıyla lagünler oluşur.'],
    ['u3-t1', 'COĞ.11.3.1', 3, 'Orta', 'Sulak alanların kurutulması aşağıdakilerden hangisine yol açmaz?', ['Göçmen kuş sayısının ve biyoçeşitliliğin artmasına', 'Bölgesel nem dengesinin bozulmasına', 'Taşkınları doğal emme kapasitesinin düşmesine', 'Yer altı su beslenmesinin azalmasına', 'Mikroklima özelliğinin zayıflamasına'], 'Sulak alan kaybı biyoçeşitliliği artırıcı değil azaltıcı etki yapar.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Orta', 'Kıyı devletinin esas hattından başlayarak deniz tabanı ve altındaki petrol, doğal gaz ve maden haklarını ifade eden alan hangisidir?', ['Kıta sahanlığı', 'İç sular', 'Gideğen', 'Kapalı havza', 'Körfez kıyısı'], 'Kıta sahanlığı kara ülkesinin deniz altındaki doğal uzantısıdır.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Temel', 'Fırat ve Dicle üzerinde kurulu GAP barajlarının temel ekonomik amacı nedir?', ['Hidroelektrik üretimi ve geniş ovaların tarımsal sulaması', 'Kıyı turizmini sonlandırmak', 'Buzul erimesini artırmak', 'Sadece kış sporları yapmak', 'Deniz suyu tuzluluğunu ölçmek'], 'GAP enerji ve sulamayla bölgesel kalkınmayı hedefler.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Orta', 'Aşağıdakilerden hangisi Türkiye’deki deniz ve göllerin "çevresel" etkilerinden biridir?', ['Kıyılarda iklimi ılımanlaştırıp sulak alan biyoçeşitliliğini korumaları', 'Petrol rafinerilerini tek başına kurmaları', 'Kara sularını 200 mile çıkarmaları', 'Nüfus sayımını gerçekleştirmeleri', 'Kıyı kentlerinde kuraklığı %100 yapmaları'], 'Su kütleleri nemlilik ve sıcaklık dengesini sağlar.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Orta', 'KKTC Su Temin Projesi’nde kullanılan boru hattının mühendislik açısından ayırt edici özelliği nedir?', ['Deniz yüzeyinin ~250 m altından askılı olarak geçmesi', 'Sadece ahşap oluklardan yapılması', 'Hava balonlarıyla taşınması', 'Sadece kışın donduğunda kullanılması', 'Kara yolu tankerleriyle taşınması'], 'Askılı deniz altı boru hattı dünyada ilk uygulamalardan biridir.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'İleri', 'Sınıraşan bir akarsuyun yukarı havzasındaki devletin verimli ama sürdürülebilir baraj işletmesi yapması aşağı havza açısından ne sağlar?', ['Taşkınların dengelenmesi ve kurak dönemlerde düzenli su akışı', 'Aşağı havzada daima kuraklık oluşması', 'Suyun tamamen tuzlanmasını', 'Bütün balıkların anında yok olmasını', 'Nehrin yönünün kuzeye dönmesini'], 'Planlı havza iş birliği hem taşkın kontrolü hem su istikrarı sunar.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Temel', 'Türkiye’nin en yüksek kemer barajı olarak inşa edilen ve Çoruh Nehri üzerinde yer alan baraj hangisidir?', ['Yusufeli Barajı', 'Atatürk Barajı', 'Alaköprü Barajı', 'Hirfanlı Barajı', 'Demirköprü Barajı'], 'Çoruh Havzası’ndaki Yusufeli Barajı Türkiye’nin en yüksek barajıdır.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Orta', 'Türkiye’de su kaynaklarının "su güvenliği" açısından önemi aşağıdakilerden hangisiyle doğrudan bağlantılıdır?', ['Gıda güvenliği, enerji arzı ve ulusal bağımsızlık', 'Yalnızca futbol turnuvaları', 'Kıta kayması hızı', 'Sadece uzay gözlemleri', 'Tatil fotoğrafçılığı'], 'İçme suyu, tarım sulaması ve hidroelektrik stratejik güvenlik unsurudur.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Orta', 'Ege Denizi’nde 12 deniz mili kara suyu uygulanması durumunda ortaya çıkacak temel sonuç nedir?', ['Ege’nin yarıdan fazlası tek ülkenin egemenliğine girer ve açık deniz geçişleri daralır.', 'Türkiye’nin Ege’deki kıyısı iki katına çıkar.', 'Tüm adalar ortadan kalkar.', 'Akdeniz ve Karadeniz kurur.', 'Hiçbir ülke etkilenmez.'], 'Bu coğrafi kısıt Türkiye’nin BMDHS’ye taraf olmamasının ana nedenidir.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'Temel', 'Manyas Kuş Gölü ve Kızılırmak Deltası hangi tür ekosistem değerini temsil eder?', ['Göçmen kuşlar için uluslararası Ramsar sulak alanı', 'Kutup buzul alanı', 'Aktif volkan platosu', 'Çöl kumulu', 'Ağır sanayi limanı'], 'Delta ve göller kuş göç yollarının hayati duraklarıdır.'],
    ['u3-t2', 'COĞ.11.3.2', 3, 'İleri', 'Türkiye’nin üç tarafının denizlerle çevrili olması ancak doğusunda ve güneyinde sınıraşan nehirlerin bulunması hangi iki kavramı aynı anda stratejik kılar?', ['Mavi Vatan ve Su Diplomasisi', 'Buzul Erozyonu ve Çölleşme', 'Gelgit Enerjisi ve Gayzerler', 'Tundra ve Tayga', 'Polder ve Fiyort'], 'Hem deniz yetki alanları hem sınıraşan akarsular Türkiye’nin jeopolitik gündemidir.']
  ];

  rawMcqs.forEach((r, i) => {
    const slot = (i * 3 + 1) % 5;
    const opts = r[5].slice(1);
    opts.splice(slot, 0, r[5][0]);
    window.COG11.MCQ_BANK.push({
      id: 'q3-' + (i + 1),
      unitId: 'unite-3',
      topicId: r[0],
      outcome: r[1],
      testNo: r[2],
      difficulty: r[3],
      stem: r[4],
      options: opts,
      correct: slot,
      explanation: r[6]
    });
  });

  window.COG11.OPEN_BANK.push(
    {
      id: 'o3-1', unitId: 'unite-3', topicId: 'u3-t1', outcome: 'COĞ.11.3.1', points: 15, cognitiveLevel: 'Bilgi/Analiz',
      stem: 'Yeryüzündeki suyun tuzlu–tatlı oranlarını ve tatlı suyun başlıca depolarını (buzul, yer altı, yüzey) yazınız.',
      answer: 'Toplam suyun %97,5’i tuzlu, %2,5’i tatlı sudur. Tatlı suyun %68,7’si buzullarda, %30,1’i yer altı sularında, yalnızca %1,2’si akarsu/göl gibi yüzey tatlı sularındadır.',
      rubric: 'Tuzlu/tatlı oranı (5p), buzul/yer altı/yüzey dağılımı (10p).'
    },
    {
      id: 'o3-2', unitId: 'unite-3', topicId: 'u3-t1', outcome: 'COĞ.11.3.1', points: 15, cognitiveLevel: 'Analiz',
      stem: 'Çad Gölü’nün 1964–1990 döneminde 25.000 km²’den 2.000 km²’ye (~10 kat) küçülmesinin doğal ve beşerî nedenlerini yazıp 2 çözüm öneriniz.',
      answer: 'Doğal: İklim değişikliği, kuraklık ve yüksek buharlaşma. Beşerî: Gölü besleyen nehirlerin kontrolsüz sulamada kullanılması ve nüfus artışı (30+ mn insan etkileniyor). Çözümler: Damla sulamaya geçiş ve havza ülkeleri arasında ortak su yönetimi.',
      rubric: 'Doğal neden (5p), beşerî neden (5p), 2 çözüm önerisi (5p).'
    },
    {
      id: 'o3-3', unitId: 'unite-3', topicId: 'u3-t1', outcome: 'COĞ.11.3.1', points: 15, cognitiveLevel: 'Uygulama',
      stem: 'Yer altı suyu kaynaklarından 3 türünü yazarak Türkiye’de görülme durumlarını belirtiniz (ör. karstik, fay, artezyen, gayzer).',
      answer: 'Karstik (voklüz): Toroslar’da yaygındır. Fay (termal): Ege ve KAF kuşağında yaygındır. Artezyen: İç Anadolu ovalarında görülür. Gayzer: Aktif volkanizma gerektirdiği için Türkiye’de görülmez.',
      rubric: '3 doğru kaynak türü ve Türkiye durumu (5p × 3 = 15p).'
    },
    {
      id: 'o3-4', unitId: 'unite-3', topicId: 'u3-t2', outcome: 'COĞ.11.3.2', points: 20, cognitiveLevel: 'Değerlendirme',
      stem: 'Türkiye’nin 1982 BM Deniz Hukuku Sözleşmesi’ne (BMDHS) taraf olmamasının temel coğrafi gerekçesini açıklayınız ve Kıta Sahanlığı ile MEB farkını yazınız.',
      answer: 'Ege Denizi yarı kapalı ve çok adalıdır; 12 mil kara suyu kuralı Türkiye’nin açık denizlere çıkışını engelleyeceğinden taraf olunmamış, hakkaniyet ilkesi savunulmuştur. Kıta sahanlığı doğuştan vardır ve deniz tabanı/altını kapsar; MEB ilan edilir ve 200 mile kadar su sütunundaki canlı kaynakları da kapsar.',
      rubric: 'BMDHS gerekçesi (10p), Kıta Sahanlığı–MEB farkı (10p).'
    },
    {
      id: 'o3-5', unitId: 'unite-3', topicId: 'u3-t2', outcome: 'COĞ.11.3.2', points: 15, cognitiveLevel: 'Uygulama',
      stem: 'Sınıraşan sular ile sınır oluşturan sular arasındaki farkı Türkiye’den ikişer akarsu örneğiyle açıklayınız.',
      answer: 'Sınıraşan sular bir ülkede doğup başka ülkeden denize dökülür (Fırat, Dicle, Çoruh, Asi). Sınır oluşturan sular iki devlet arasındaki siyasi sınırı çizer (Meriç, Arpaçay, Mutlu Dere). Meriç iki özelliğe de sahiptir.',
      rubric: 'Tanım farkı (5p), sınıraşan 2 örnek (5p), sınır oluşturan 2 örnek (5p).'
    },
    {
      id: 'o3-6', unitId: 'unite-3', topicId: 'u3-t2', outcome: 'COĞ.11.3.2', points: 15, cognitiveLevel: 'Analiz',
      stem: 'Türkiye’deki su kaynaklarının çevresel, ekonomik, politik ve sosyokültürel etkilerine birer somut örnek veriniz.',
      answer: 'Çevresel: Kızılırmak Deltası (Ramsar). Ekonomik: Atatürk Barajı HES ve GAP sulaması. Politik: KKTC Su Temin Projesi ve Türkiye–Libya Anlaşması. Sosyokültürel: Vakıf çeşmeleri ve Çoruh rafting kültürü.',
      rubric: '4 boyutun her biri doğru örneklerle (toplam 15p).'
    }
  );
})();
