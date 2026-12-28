/* Kitap Modülü: 0. Giriş (s.1–13), İçindekiler (s.7–8), Kitabın Tanıtımı (s.9–13), Kitap Sonu (s.266–277) */
(function () {
  window.COG11 = window.COG11 || {};
  const C = window.COG11;
  const SCHOOL = 'Habibullah Üstün Kız Anadolu İmam Hatip Lisesi';

  // Gerçek sayfa numaralı içindekiler
  const TOC = [
    { id: 'tanitim', title: 'Kitabın Tanıtımı', page: 9, kind: 'guide' },
    { unit: 1, title: 'Coğrafyanın Doğası', page: 14, end: 29, items: [['1.1. Coğrafyanın Doğası ve Mekânsal Sorunlar', 18, 'lesson'], ['Ölçme ve Değerlendirme', 26, 'quiz']] },
    { unit: 2, title: 'Mekânsal Bilgi Teknolojileri', page: 30, end: 51, items: [['2.1. Mekânsal Bilgi Teknolojileri ve Web CBS', 33, 'lesson'], ['Ölçme ve Değerlendirme', 47, 'quiz']] },
    { unit: 3, title: 'Doğal Sistemler ve Süreçler', page: 52, end: 81, items: [['3.1. Su Kaynakları ve Su Döngüsü', 56, 'lesson'], ['3.2. Türkiye’nin Su Kaynakları ve Mavi Vatan', 69, 'lesson'], ['Ölçme ve Değerlendirme', 76, 'quiz']] },
    { unit: 4, title: 'Beşerî Sistemler ve Süreçler', page: 82, end: 109, items: [['4.1. Yerleşme Desenleri ve Mekânsal Hiyerarşi', 85, 'lesson'], ['4.2. Yerleşmelerin Etki Alanları', 95, 'lesson'], ['Ölçme ve Değerlendirme', 103, 'quiz']] },
    { unit: 5, title: 'Ekonomik Faaliyetler ve Etkileri', page: 110, end: 175, items: [['5.1. Tarım ve Gıda Güvencesi', 114, 'lesson'], ['5.2. Sürdürülebilir Tarım', 122, 'lesson'], ['5.3. Stratejik ve Kritik Madenler', 138, 'lesson'], ['5.4. Enerji Kaynakları ve Koridorları', 147, 'lesson'], ['5.5. Sanayileşmenin Mekânsal Etkileri', 156, 'lesson'], ['Ölçme ve Değerlendirme', 166, 'quiz']] },
    { unit: 6, title: 'Afetler ve Sürdürülebilir Çevre', page: 176, end: 225, items: [['6.1. Gezegen Sınırları', 179, 'lesson'], ['6.2. Küresel İklim Değişikliği ve Uyum', 188, 'lesson'], ['6.3. Türkiye’de Suyun Sürdürülebilir Kullanımı', 197, 'lesson'], ['Ölçme ve Değerlendirme', 216, 'quiz']] },
    { unit: 7, title: 'Bölgeler, Ülkeler ve Küresel Bağlantılar', page: 226, end: 265, items: [['7.1. Kültürel Hinterland', 230, 'lesson'], ['7.2. Hollanda Tarımı', 233, 'lesson'], ['7.3. Almanya ve Mısır Sanayileşmesi', 238, 'lesson'], ['7.4. Avustralya Madenciliği', 246, 'lesson'], ['7.5. Rusya ve Suudi Arabistan Enerji', 250, 'lesson'], ['Ölçme ve Değerlendirme', 260, 'quiz']] },
    { id: 'sozluk', title: 'Sözlük', page: 266, kind: 'back' },
    { id: 'kaynakca', title: 'Kaynakça', page: 269, kind: 'back' },
    { id: 'karekod', title: 'Cevap Anahtarı Karekodu · Görsel, Genel Ağ ve E-İçerik Kaynakçası Karekodu', page: 274, kind: 'back' },
    { id: 'harita-idare', title: 'Türkiye’nin Mülki İdare Bölümleri ile Kara ve Deniz Komşuları Haritası', page: 275, kind: 'back' },
    { id: 'harita-turk', title: 'Türk Dünyası Haritası', page: 276, kind: 'back' },
    { id: 'harita-genel', title: 'Haritalar', page: 277, kind: 'back' }
  ];
  C.BOOK_TOC = TOC;

  const store = { tab: 'intro', pageSeen: {} };
  try { store.pageSeen = JSON.parse(localStorage.getItem('cog11_pages_v1') || '{}'); } catch (e) {}
  const markPage = (p) => { store.pageSeen[p] = 1; try { localStorage.setItem('cog11_pages_v1', JSON.stringify(store.pageSeen)); } catch (e) {} };

  function openUnit(num, tab) {
    C.openUnitTab(num, tab);
  }

  function locate(page) {
    if (page <= 6) return { tab: 'intro' };
    if (page <= 8) return { tab: 'toc' };
    if (page <= 13) return { tab: 'guide' };
    for (const e of TOC) {
      if (e.unit && page >= e.page && page <= e.end) {
        let tab = 'lesson';
        (e.items || []).forEach((it) => { if (page >= it[1]) tab = it[2]; });
        if (page < (e.items[0] ? e.items[0][1] : 0)) tab = 'lesson';
        return { unit: e.unit, tab };
      }
    }
    if (page >= 266 && page <= 268) return { tab: 'back', sub: 'sozluk' };
    if (page >= 269 && page <= 273) return { tab: 'back', sub: 'kaynakca' };
    if (page === 274) return { tab: 'back', sub: 'karekod' };
    if (page === 275) return { tab: 'back', sub: 'harita-idare' };
    if (page === 276) return { tab: 'back', sub: 'harita-turk' };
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
      <div class="intro-card"><h3>Atatürk’ün Gençliğe Hitabesi</h3>
      <div class="poem">Ey Türk gençliği! Birinci vazifen, Türk istiklâlini, Türk Cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir.<br><br>Mevcudiyetinin ve istikbalinin yegâne temeli budur. Bu temel, senin en kıymetli hazinendir. İstikbalde dahi, seni bu hazineden mahrum etmek isteyecek dâhilî ve haricî bedhahların olacaktır. Bir gün, istiklâl ve Cumhuriyeti müdafaa mecburiyetine düşersen, vazifeye atılmak için içinde bulunacağın vaziyetin imkân ve şeraitini düşünmeyeceksin! Bu imkân ve şerait, çok namüsait bir mahiyette tezahür edebilir. İstiklâl ve Cumhuriyetine kastedecek düşmanlar, bütün dünyada emsali görülmemiş bir galibiyetin mümessili olabilirler… Ey Türk istikbalinin evlâdı! İşte, bu ahval ve şerait içinde dahi vazifen, Türk istiklâl ve Cumhuriyetini kurtarmaktır! Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur!<br><br><em>Mustafa Kemal ATATÜRK</em></div></div>
      <div class="intro-card"><h3>Bu Uygulama Hakkında</h3><p>${SCHOOL} · Coğrafya Öğretmeni <strong>Salih GÖKMEN</strong> için hazırlanmış; MEB Türkiye Yüzyılı Maarif Modeli 11. Sınıf Coğrafya programının (7 ünite, 138 ders saati) <strong>sayfa planına uygun</strong> etkileşimli ders uygulamasıdır. İçerikler müfredata uygun özgün anlatımla hazırlanmıştır; birebir ders kitabı metni değildir.</p></div>`;
  }

  function renderGuide() {
    const cards = [
      ['🏁', 'Ünite Kapağı & Ünitede Sizden Beklenenler', 'Her ünite; amaçlar, kazanımlar ve ders saatiyle açılır. Uygulamada ünite başlığı ve bilgi çubuğu bu bölümü oluşturur.'],
      ['🔑', 'Anahtar Kavramlar', 'Ünitenin temel kavramları etiket kartları ve Sözlük ekranında bulunur.'],
      ['💭', 'Başlarken / Konuya Başlarken', 'Hazırlık ve merak uyandırma soruları; konu başında “Öğrenme Çıktısı” kutusu.'],
      ['📖', 'Konu Anlatımı, Bilgi Kutuları, Şekil/Grafik/Harita İncelemeleri', 'Büyütülebilir kartlar: köşedeki ⤢ tutamacı ile tahtaya yansıtın.'],
      ['✏️', 'Uygulama, Etkinlik ve Çalışma Yaprağı', 'Eşleştirme, doğru/yanlış ve açık uçlu alanlar; cevaplar cihazda saklanır.'],
      ['📋', 'Performans Görevi, Rubrik, Kontrol Listesi, Öz/Akran/Grup Değerlendirme', 'Analitik dereceli puanlama anahtarı ve değerlendirme formları Etkinlikler sekmesindedir.'],
      ['📝', 'Ünite Ölçme ve Değerlendirme', 'Çoktan seçmeli, açık uçlu ve yapılandırılmış sorular; A4 PDF olarak yazdırılabilir.'],
      ['📱', 'Karekod ve E-İçerik', 'Cevap anahtarı ve kaynakça kısayolları “Kitap Sonu” bölümündedir.']
    ];
    return `<div class="guide-grid">${cards.map((c) => `<div class="intro-card guide-card"><div class="guide-ico">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('')}</div>
      <div class="intro-card"><h3>Akıllı Tahtada Nasıl Kullanılır?</h3><ul class="lesson-bullets"><li>Herhangi bir kartın <b>sağ alt köşesindeki ⤢ tutamacını</b> sürükleyin ya da dokunun: kart tam ekran sunuma geçer.</li><li>Kapatmak için sağ üstteki <b>Küçült / Geri Dön</b> düğmesine, koyu arka plana dokunun veya ESC’ye basın.</li><li>Her konunun altındaki <b>Pekiştirme Soruları</b> bölümünde <b>Tahtaya Yansıt</b> ile soru dev puntolarla açılır.</li><li>Üst menüden <b>Tahta Modu</b>’nu açarak yazıları büyütün, kalem ve fosforlu işaretleyiciyi kullanın.</li></ul></div>`;
  }

  function mapIdare() {
    return `<div class="map-card"><svg viewBox="0 0 800 460" class="book-map" style="background:#d6ecf3">
      <path d="${C.TURKEY_PATH || ''}" fill="#f5eedf" stroke="#5f5849" stroke-width="2"/>
      <g font-size="13" font-weight="700" fill="#16506b">
      <text x="300" y="60">KARADENİZ</text><text x="60" y="330">EGE DENİZİ</text><text x="300" y="420">AKDENİZ</text></g>
      <g font-size="12" fill="#7a3a1d" font-weight="700">
      <text x="14" y="80">Yunanistan</text><text x="60" y="28">Bulgaristan</text><text x="580" y="52">Gürcistan</text><text x="650" y="96">Ermenistan</text><text x="690" y="146">Nahçıvan</text><text x="705" y="196">İran</text><text x="600" y="262">Irak</text><text x="470" y="278">Suriye</text></g>
      <text x="390" y="200" font-size="14" fill="#444" text-anchor="middle">TÜRKİYE · 81 İl</text></svg>
      <p class="map-note">Şematik harita: kara komşuları (8) ve çevre denizleri. İl sınırları ve plaka kodları için “Etkileşimli Harita” bölümündeki Web CBS laboratuvarını kullanın.</p></div>`;
  }

  function mapTurk() {
    const P = [['Türkiye', 35, 39], ['Azerbaycan', 48, 40.5], ['Kazakistan', 67, 48], ['Özbekistan', 64, 41], ['Türkmenistan', 58, 39], ['Kırgızistan', 74.5, 41.5], ['KKTC', 33.4, 35.2]];
    const x = (lon) => 40 + ((lon - 20) / 70) * 720, y = (lat) => 40 + ((56 - lat) / 26) * 340;
    return `<div class="map-card"><svg viewBox="0 0 800 420" class="book-map" style="background:#eaf3e2">
      <g stroke="#b9c9a8" stroke-width="1">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${40 + i * 102.8}" y1="40" x2="${40 + i * 102.8}" y2="380"/>`).join('')}${[0, 1, 2, 3].map((i) => `<line x1="40" y1="${40 + i * 113}" x2="760" y2="${40 + i * 113}"/>`).join('')}</g>
      <path d="M ${x(35)},${y(39)} ${P.slice(1, 6).map((p) => `L ${x(p[1])},${y(p[2])}`).join(' ')}" stroke="#be5430" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
      ${P.map((p) => `<circle cx="${x(p[1])}" cy="${y(p[2])}" r="9" fill="#be5430" stroke="#fff" stroke-width="2"/><text x="${x(p[1])}" y="${y(p[2]) - 14}" text-anchor="middle" font-size="13" font-weight="700" fill="#162432">${p[0]}</text>`).join('')}
      <text x="400" y="408" text-anchor="middle" font-size="12" fill="#555">Boylam 20°D – 90°D · Enlem 30°K – 56°K (şematik konumlar)</text></svg>
      <p class="map-note">Ortak dil, tarih ve kültür bağı bulunan Türk devletleri ve toplulukları; ulaştırma koridorları ve kültürel hinterland (TİKA, Yunus Emre Enstitüsü, TÜRKSOY) tartışması için başlangıç haritasıdır.</p></div>`;
  }

  function renderBack(sub) {
    sub = sub || 'sozluk';
    const tabs = [['sozluk', 'Sözlük (s.266)'], ['kaynakca', 'Kaynakça (s.269)'], ['karekod', 'Karekod (s.274)'], ['harita-idare', 'Mülki İdare Haritası (s.275)'], ['harita-turk', 'Türk Dünyası (s.276)'], ['harita-genel', 'Haritalar (s.277)']];
    let body = '';
    if (sub === 'sozluk') body = `<div class="intro-card"><p>Tüm ünitelerin kavramları arama ve ünite filtresiyle Sözlük ekranındadır.</p><button class="btn btn-primary" data-nav="glossary">Sözlüğü Aç →</button></div>`;
    else if (sub === 'kaynakca') body = `<div class="intro-card"><h3>Kaynakça</h3><ul class="lesson-bullets"><li>MEB Talim ve Terbiye Kurulu Başkanlığı, Türkiye Yüzyılı Maarif Modeli 11. Sınıf Coğrafya Dersi Öğretim Programı (tymm.meb.gov.tr).</li><li>TÜİK, MTA, TKGM, DSİ, AFAD, MGM, Ticaret Bakanlığı ve ilgili kurumların açık veri portalları.</li><li>BM, FAO, IPCC, IEA, Dünya Bankası ve UNESCO yayınları.</li></ul><p class="map-note">Uygulamadaki anlatımlar, programdaki kazanımlara göre özgün hazırlanmıştır.</p></div>`;
    else if (sub === 'karekod') body = `<div class="intro-card"><h3>Karekod ve E-İçerik Kısayolları</h3><p>Resmî karekod bağlantıları ders kitabında basılıdır; kısayollar:</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-primary" target="_blank" rel="noopener" href="https://tymm.meb.gov.tr">MEB TYMM Programlar</a><a class="btn" target="_blank" rel="noopener" href="https://ogmmateryal.eba.gov.tr">OGM Materyal</a><a class="btn" target="_blank" rel="noopener" href="https://www.eba.gov.tr">EBA</a><button class="btn" data-nav="exams-hub">Cevap anahtarlı testler</button></div></div>`;
    else if (sub === 'harita-idare') body = mapIdare();
    else if (sub === 'harita-turk') body = mapTurk();
    else body = `<div class="intro-card"><h3>Haritalar (s. 277)</h3><p>Her ünitenin etkileşimli harita laboratuvarı, kitap sonu harita ekinin yerini alır:</p><button class="btn btn-primary" data-nav="labs-hub">Etkileşimli Harita Laboratuvarları →</button></div>`;
    return `<div class="tabs-bar">${tabs.map((t) => `<button class="tab-btn ${t[0] === sub ? 'active' : ''}" data-back="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;
  }

  C.renderBook = function (main, st) {
    const tab = st.bookTab || 'intro';
    const tabs = [['intro', 'Ön Sayfalar (s.1–6)'], ['toc', 'İçindekiler (s.7–8)'], ['guide', 'Kitabın Tanıtımı (s.9–13)'], ['back', 'Kitap Sonu (s.266–277)']];
    let body = '';
    if (tab === 'intro') body = renderIntro();
    else if (tab === 'toc') body = `<div class="toc-card"><div class="toc-jump"><label>Sayfaya git: <input type="number" id="page-jump" min="1" max="277" placeholder="1–277"></label><button class="btn btn-primary" id="page-jump-go">Git</button><span class="map-note">Yeşil sayfa numaraları ziyaret ettikleriniz.</span></div>${tocHTML()}</div>`;
    else if (tab === 'guide') body = renderGuide();
    else body = renderBack(st.bookSub);

    main.innerHTML = `<div class="section-head"><div><span class="kicker">0. GİRİŞ · ${SCHOOL.toUpperCase()}</span><h2>11. Sınıf Coğrafya Ders Kitabı</h2><p>Türkiye Yüzyılı Maarif Modeli · 7 Ünite · 138 Ders Saati · 277 sayfa planı</p></div></div>
      <div class="tabs-bar">${tabs.map((t) => `<button class="tab-btn ${t[0] === tab ? 'active' : ''}" data-btab="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;

    main.querySelectorAll('[data-btab]').forEach((b) => b.addEventListener('click', () => { st.bookTab = b.dataset.btab; C.rerender(); }));
    main.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => { st.bookSub = b.dataset.back; C.rerender(); }));
    main.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => C.navigate(b.dataset.nav)));
    const go = (page) => {
      page = Number(page); if (!page || page < 1 || page > 277) return;
      markPage(page);
      const loc = locate(page);
      if (loc.unit) C.openUnitTab(loc.unit, loc.tab);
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
