(function () {
  window.COG11 = window.COG11 || {};

  // Clean recognizable stylized Anatolian/Turkey outline SVG path (viewBox 0 0 800 390)
  const TURKEY_SVG_PATH =
    'M 64,104 L 110,92 L 152,102 L 185,112 L 210,98 L 248,96 L 288,82 L 348,80 L 408,76 L 468,94 L 538,108 L 604,110 L 664,96 L 708,88 L 732,106 L 748,144 L 742,188 L 756,226 L 736,262 L 686,272 L 630,278 L 570,274 L 516,280 L 486,314 L 468,316 L 462,286 L 414,274 L 368,288 L 328,314 L 284,306 L 244,296 L 204,312 L 166,294 L 122,298 L 96,266 L 106,232 L 88,200 L 104,168 L 88,148 L 62,134 Z';
  window.COG11.TURKEY_PATH = TURKEY_SVG_PATH;
  const CYPRUS_SVG_PATH =
    'M 366,348 L 412,340 L 444,332 L 434,344 L 414,358 L 380,360 L 362,354 Z';

  // ==================== LAB 1: MEKÂNSAL SORUN ÇÖZÜMLEME STÜDYOSU ====================
  function renderLab1(container) {
    const cases = [
      {
        id: 'ova',
        title: 'Alüvyal Ovalarda Sanayi & Konut Baskısı',
        location: 'Bursa Ovası · Çukurova · Gediz',
        branch: 'Toprak & Tarım Coğrafyası + Yerleşme Coğrafyası',
        dagilis: 'Marmara, Ege ve Akdeniz’in I. sınıf verimli kıyı/çöküntü ovalarında yoğunlaşır.',
        nedensellik: 'Düz arazi, ulaşım kolaylığı ve hızlı sanayi göçü nedeniyle imar baskısı artar; sonuçta tarım toprağı kaybı ve yüksek deprem zemin riski doğar.',
        baglanti: 'Gıda güvencesini azaltır, yer altı suyu sızmasını engeller ve kırsal geçimi zayıflatır.',
        cozum: 'Büyük Ova Koruma Alanı sınırlarının kesin uygulanması, OSB’lerin verimsiz yamaç/kıraç arazilere yönlendirilmesi.'
      },
      {
        id: 'sel',
        title: 'Kentsel Dere Yatağı Taşkınları',
        location: 'Batı & Doğu Karadeniz · İstanbul · Antalya',
        branch: 'Hidrografya + Klimatoloji + Afetler Coğrafyası',
        dagilis: 'Kısa boylu, dik eğimli kıyı havzalarında ve üstü kapatılan kent içi dere yataklarında görülür.',
        nedensellik: 'Aşırı sağanak yağış + beton/asfalt geçirimsiz yüzey artışı + dere yatağına yapılaşma.',
        baglanti: 'Üst havzadaki orman tahribatı yüzeysel akışı hızlandırarak aşağı mahallelerde taşkın şiddetini katlar.',
        cozum: 'Dere yataklarının açılması, sünger şehir parkları, yağmur suyu depolama havuzları ve erken uyarı radarları.'
      },
      {
        id: 'musilaj',
        title: 'Deniz Kirliliği ve Müsilaj',
        location: 'Marmara Denizi Kıyıları',
        branch: 'Hidrografya + Ekonomik Coğrafya + Biyocoğrafya',
        dagilis: 'Yarı kapalı ve akıntı değişimi yavaş Marmara Denizi havzasında yoğunlaşır.',
        nedensellik: 'Nüfus ve sanayi yoğunluğuna bağlı azot-fosfor deşarjı + küresel ısınmayla deniz suyu sıcaklığı artışı.',
        baglanti: 'Balıkçılık gelirlerini düşürür, kıyı turizmini ve deniz tabanı biyoçeşitliliğini tehdit eder.',
        cozum: 'İleri biyolojik atık su arıtma tesislerinin zorunlu kılınması, havza koruma eylem planı ve ekolojik izleme.'
      },
      {
        id: 'obruk',
        title: 'Kuraklık ve Obruk Oluşumu',
        location: 'Konya Kapalı Havzası (Karapınar)',
        branch: 'Jeomorfoloji + Hidrografya + Tarım Coğrafyası',
        dagilis: 'Karstik kireçtaşı tabakalarının bulunduğu İç Anadolu güneyinde yoğunlaşır.',
        nedensellik: 'Yarı kurak iklimde yüksek su isteyen ürünlerin ekilmesi ve ruhsatsız kuyularla aşırı yer altı suyu çekimi.',
        baglanti: 'Tarım arazileri, kara yolları ve kırsal yerleşmeler doğrudan çökme tehlikesi altına girer.',
        cozum: 'Havzaya uygun az su isteyen ürün deseni, basınçlı damla sulama ve yer altı suyu çekim denetimi.'
      },
      {
        id: 'isi',
        title: 'Kentsel Isı Adası ve Hava Kirliliği',
        location: 'Büyük Metropoller (İstanbul, Ankara, İzmir)',
        branch: 'Klimatoloji + Yerleşme Coğrafyası',
        dagilis: 'Yüksek yoğunluklu betonlaşmış kent merkezleri ve çanak biçimli ovalarda yoğunlaşır.',
        nedensellik: 'Yeşil alan azlığı, yoğun motorlu taşıt trafiği, koyu asfalt yüzeyler ve rüzgâr koridorlarını kesen yüksek bloklar.',
        baglanti: 'Yazın klima enerji tüketimini artırır, yaşlı ve çocuklarda sıcak çarpması ve solunum hastalıklarını tetikler.',
        cozum: 'Rüzgâr koridoru planlaması, yeşil çatı/cephe, kent ormanları ve elektrikli raylı toplu taşıma.'
      }
    ];

    let selected = cases[0];

    function draw() {
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>1. Ünite Laboratuvarı — Mekânsal Sorun Çözümleme Stüdyosu</h2>
              <p>Bir mekânsal sorun vakası seçin; coğrafyanın 3 temel ilkesi (Dağılış, Nedensellik, Bağlantı) ve çözüm planını tahtada adım adım inceleyin.</p>
            </div>
          </div>
          <div class="layer-toggles">
            ${cases.map(c => `<button type="button" class="layer-chip ${c.id === selected.id ? 'active' : ''}" data-case="${c.id}">${c.title}</button>`).join('')}
          </div>
          <div class="lab-grid">
            <div class="info-panel" style="gap:14px">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center">
                <h3 style="font-size:1.28rem">${selected.title}</h3>
                <span class="meta-pill">${selected.location}</span>
              </div>
              <div class="callout-box tip">
                <h4>Sorumlu Coğrafya Uzmanlık Alanı</h4>
                <p><strong>${selected.branch}</strong></p>
              </div>
              <div class="callout-grid">
                <div class="callout-box" style="background:var(--surface)">
                  <h4>1. Dağılış İlkesi (Nerede?)</h4>
                  <p>${selected.dagilis}</p>
                </div>
                <div class="callout-box" style="background:var(--surface)">
                  <h4>2. Nedensellik İlkesi (Neden–Sonuç?)</h4>
                  <p>${selected.nedensellik}</p>
                </div>
              </div>
              <div class="callout-box example">
                <h4>3. Bağlantı İlkesi (Diğer Sistemlere Etkisi)</h4>
                <p>${selected.baglanti}</p>
              </div>
            </div>
            <div class="info-panel" style="background:var(--teal-soft);border-color:rgba(13,105,119,0.28)">
              <h3>Coğrafi Çözüm ve Eylem Planı</h3>
              <p style="font-size:0.94rem;color:var(--ink)">${selected.cozum}</p>
              <hr style="border:none;border-top:1px solid var(--border);margin:4px 0" />
              <small style="color:var(--ink-secondary)"><strong>Sınıf Tartışma Sorusu:</strong> Bu sorunun çözümü için kendi ilçenizde veya okul çevrenizde hangi somut önlem alınabilir?</small>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-case]').forEach(btn => {
        btn.addEventListener('click', () => {
          selected = cases.find(c => c.id === btn.dataset.case) || cases[0];
          draw();
        });
      });
    }
    draw();
  }

  // ==================== LAB 2: ETKİLEŞİMLİ WEB CBS LABORATUVARI ====================
  function renderLab2(container) {
    const regions = [
      { id: 'TR1', name: 'İstanbul (TR1)', x: 162, y: 112, pop: 15.7, rain: 815, density: 2976, area: 5461, color: '#be5430' },
      { id: 'TR2', name: 'Batı Marmara (TR2)', x: 115, y: 126, pop: 3.8, rain: 680, density: 88, area: 43225, color: '#d48640' },
      { id: 'TR3', name: 'Ege (TR3)', x: 145, y: 215, pop: 10.9, rain: 690, density: 121, area: 90251, color: '#c46a3b' },
      { id: 'TR4', name: 'Doğu Marmara (TR4)', x: 222, y: 138, pop: 8.6, rain: 740, density: 175, area: 49150, color: '#b8502e' },
      { id: 'TR5', name: 'Batı Anadolu (TR5)', x: 315, y: 196, pop: 8.4, rain: 390, density: 113, area: 74580, color: '#d9a441' },
      { id: 'TR6', name: 'Akdeniz (TR6)', x: 330, y: 274, pop: 11.1, rain: 850, density: 123, area: 89808, color: '#0d6977' },
      { id: 'TR7', name: 'Orta Anadolu (TR7)', x: 425, y: 198, pop: 4.2, rain: 410, density: 46, area: 91800, color: '#d9b566' },
      { id: 'TR8', name: 'Batı Karadeniz (TR8)', x: 365, y: 115, pop: 4.7, rain: 1020, density: 63, area: 74350, color: '#267652' },
      { id: 'TR9', name: 'Doğu Karadeniz (TR9)', x: 560, y: 125, pop: 2.7, rain: 1480, density: 77, area: 35200, color: '#1b5e3f' },
      { id: 'TRA', name: 'Kuzeydoğu Anadolu (TRA)', x: 660, y: 148, pop: 2.2, rain: 520, density: 31, area: 71000, color: '#5c7f99' },
      { id: 'TRB', name: 'Ortadoğu Anadolu (TRB)', x: 650, y: 215, pop: 4.0, rain: 540, density: 49, area: 81500, color: '#476d8a' },
      { id: 'TRC', name: 'Güneydoğu Anadolu (TRC)', x: 580, y: 262, pop: 9.4, rain: 470, density: 124, area: 75700, color: '#c48332' }
    ];

    const state = {
      layers: { ibbs: true, rivers: true, faults: false, cities: true },
      query: 'all',
      selectedRegion: regions[0],
      customPins: []
    };

    function passesQuery(r) {
      if (state.query === 'pop5') return r.pop >= 8;
      if (state.query === 'rain750') return r.rain >= 750;
      if (state.query === 'dense') return r.density >= 120;
      return true;
    }

    function draw() {
      const visibleRegions = regions.filter(passesQuery);
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>2. Ünite Laboratuvarı — Etkileşimli Web CBS Stüdyosu (İBBS Düzey-1)</h2>
              <p>Katmanları açıp kapatın, öz nitelik tablosundan canlı sorgulama yapın ve haritaya tıklayarak kendi nokta detayınızı ekleyin!</p>
            </div>
          </div>

          <div class="layer-toggles">
            <button type="button" class="layer-chip ${state.layers.ibbs ? 'active' : ''}" data-layer="ibbs">Katman 1: İBBS Bölgeleri (Alan)</button>
            <button type="button" class="layer-chip ${state.layers.rivers ? 'active' : ''}" data-layer="rivers">Katman 2: Ana Akarsular (Çizgi)</button>
            <button type="button" class="layer-chip ${state.layers.faults ? 'active' : ''}" data-layer="faults">Katman 3: Deprem Fayları (Çizgi)</button>
            <button type="button" class="layer-chip ${state.layers.cities ? 'active' : ''}" data-layer="cities">Katman 4: Bölge Merkezleri (Nokta)</button>
            <select id="gis-query-select" style="padding:6px 12px;border-radius:999px;border:1px solid var(--teal);background:var(--surface);font-size:0.8rem;font-weight:700">
              <option value="all" ${state.query === 'all' ? 'selected' : ''}>Sorgu: Tüm İBBS Bölgeleri (12)</option>
              <option value="pop5" ${state.query === 'pop5' ? 'selected' : ''}>Sorgu: Nüfusu ≥ 8 Milyon Olanlar</option>
              <option value="rain750" ${state.query === 'rain750' ? 'selected' : ''}>Sorgu: Yıllık Yağışı ≥ 750 mm Olanlar</option>
              <option value="dense" ${state.query === 'dense' ? 'selected' : ''}>Sorgu: Nüfus Yoğunluğu ≥ 120 kişi/km²</option>
            </select>
            ${state.customPins.length ? `<button type="button" class="btn btn-sm" id="gis-clear-pins">Noktalarımı Temizle (${state.customPins.length})</button>` : ''}
          </div>

          <div class="lab-grid">
            <div class="map-stage">
              <svg id="gis-svg" viewBox="0 0 800 390" style="background:linear-gradient(180deg,#d8eef4 0%,#e7f3f7 100%);cursor:crosshair">
                <text x="340" y="44" fill="#0d6977" font-size="13" font-weight="700" opacity="0.7" letter-spacing="4">KARADENİZ</text>
                <text x="195" y="346" fill="#0d6977" font-size="13" font-weight="700" opacity="0.7" letter-spacing="4">AKDENİZ</text>
                <text x="26" y="232" fill="#0d6977" font-size="12" font-weight="700" opacity="0.7" transform="rotate(-90 26 232)">EGE DENİZİ</text>

                <!-- Base Anatolia Polygon -->
                <path d="${TURKEY_SVG_PATH}" fill="${state.layers.ibbs ? '#f6efe0' : '#ebe6db'}" stroke="#6a6050" stroke-width="2" />
                <path d="${CYPRUS_SVG_PATH}" fill="#f6efe0" stroke="#6a6050" stroke-width="1.5" />
                <text x="382" y="374" fill="#415263" font-size="10" font-weight="700">KKTC</text>

                <!-- Rivers Layer (Line) -->
                ${state.layers.rivers ? `
                  <g stroke="#1b8ab3" stroke-width="2.4" fill="none" opacity="0.85">
                    <path d="M 480,150 Q 430,210 385,170 T 418,86" />
                    <path d="M 225,175 Q 250,150 245,98" />
                    <path d="M 615,155 Q 555,215 548,278" />
                    <path d="M 642,205 Q 672,240 692,272" />
                    <path d="M 468,145 Q 485,112 480,96" />
                  </g>
                ` : ''}

                <!-- Faults Layer (Line) -->
                ${state.layers.faults ? `
                  <g stroke="#c4342d" stroke-width="2.6" stroke-dasharray="7 4" fill="none">
                    <path d="M 102,135 Q 250,118 420,130 T 668,164" />
                    <path d="M 476,288 Q 545,232 630,178" />
                    <path d="M 122,204 Q 178,214 218,238" />
                  </g>
                ` : ''}

                <!-- IBBS Bubbles / Polygons -->
                ${state.layers.ibbs ? regions.map(r => {
                  const active = passesQuery(r);
                  const isSel = state.selectedRegion.id === r.id;
                  const rad = 14 + Math.sqrt(r.pop) * 4.2;
                  return `
                    <g class="gis-region-node" data-rid="${r.id}" style="cursor:pointer;opacity:${active ? 1 : 0.2}">
                      <circle cx="${r.x}" cy="${r.y}" r="${rad}" fill="${r.color}" fill-opacity="${isSel ? 0.85 : 0.55}" stroke="${isSel ? '#111' : '#fff'}" stroke-width="${isSel ? 2.6 : 1.5}" />
                      ${state.layers.cities ? `<circle cx="${r.x}" cy="${r.y}" r="3.5" fill="#fff" />` : ''}
                      <text x="${r.x}" y="${r.y + rad + 11}" text-anchor="middle" font-size="10" font-weight="700" fill="#162432">${r.id}</text>
                    </g>
                  `;
                }).join('') : ''}

                <!-- User Custom Pins -->
                ${state.customPins.map((p, idx) => `
                  <g>
                    <circle cx="${p.x}" cy="${p.y}" r="7" fill="#c4342d" stroke="#fff" stroke-width="2" />
                    <text x="${p.x + 10}" y="${p.y + 4}" font-size="10.5" font-weight="700" fill="#c4342d">Detay #${idx + 1}</text>
                  </g>
                `).join('')}

                <!-- Compass & Scale -->
                <g transform="translate(752,38)">
                  <circle cx="0" cy="0" r="18" fill="rgba(255,255,255,0.85)" stroke="#0d6977" stroke-width="1.2" />
                  <polygon points="0,-13 4,2 0,-1 -4,2" fill="#be5430" />
                  <text x="0" y="13" text-anchor="middle" font-size="9" font-weight="800" fill="#162432">K</text>
                </g>
                <g transform="translate(26,368)">
                  <rect x="0" y="-8" width="90" height="5" fill="#162432" />
                  <rect x="45" y="-8" width="45" height="5" fill="#fff" stroke="#162432" stroke-width="1" />
                  <text x="0" y="6" font-size="9" fill="#162432" font-weight="600">0</text>
                  <text x="40" y="6" font-size="9" fill="#162432" font-weight="600">150</text>
                  <text x="80" y="6" font-size="9" fill="#162432" font-weight="600">300 km</text>
                </g>
              </svg>
              <small style="display:block;margin-top:8px;color:var(--ink-muted)">İpucu: Bir bölge dairesine tıklayarak öz nitelik verilerini görün; haritada boş bir noktaya tıklayarak kendi CBS nokta detayınızı ekleyin.</small>
            </div>

            <div class="info-panel">
              <h3>Öz Nitelik Tablosu (${visibleRegions.length} / 12 Kayıt)</h3>
              <div class="callout-box tip" style="padding:10px 12px">
                <strong>Seçili Detay: ${state.selectedRegion.name}</strong>
                <div style="font-size:0.84rem;margin-top:4px">
                  Nüfus: <strong>${state.selectedRegion.pop} Milyon</strong> · Yoğunluk: <strong>${state.selectedRegion.density} kişi/km²</strong> · Ort. Yağış: <strong>${state.selectedRegion.rain} mm</strong>
                </div>
              </div>
              <div class="data-table-wrap" style="max-height:240px;overflow-y:auto">
                <table class="data-table">
                  <thead>
                    <tr><th>Kod</th><th>İBBS Bölgesi</th><th>Nüfus (Mn)</th><th>Yağış (mm)</th></tr>
                  </thead>
                  <tbody>
                    ${visibleRegions.map(r => `
                      <tr data-rid="${r.id}" style="cursor:pointer;${r.id === state.selectedRegion.id ? 'background:var(--teal-soft);font-weight:700' : ''}">
                        <td>${r.id}</td><td>${r.name.split(' (')[0]}</td><td>${r.pop}</td><td>${r.rain}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-layer]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.layer;
          state.layers[k] = !state.layers[k];
          draw();
        });
      });

      const qSel = container.querySelector('#gis-query-select');
      if (qSel) {
        qSel.addEventListener('change', () => {
          state.query = qSel.value;
          draw();
        });
      }

      const clearBtn = container.querySelector('#gis-clear-pins');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          state.customPins = [];
          draw();
        });
      }

      container.querySelectorAll('[data-rid]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const found = regions.find(r => r.id === el.dataset.rid);
          if (found) {
            state.selectedRegion = found;
            draw();
          }
        });
      });

      const svg = container.querySelector('#gis-svg');
      if (svg) {
        svg.addEventListener('click', (e) => {
          if (e.target.closest('.gis-region-node')) return;
          const pt = svg.createSVGPoint();
          pt.x = e.clientX;
          pt.y = e.clientY;
          const ctm = svg.getScreenCTM();
          if (!ctm) return;
          const svgP = pt.matrixTransform(ctm.inverse());
          state.customPins.push({ x: Math.round(svgP.x), y: Math.round(svgP.y) });
          draw();
        });
      }
    }
    draw();
  }

  // ==================== LAB 3: SU KAYNAKLARI & MAVİ VATAN ATLASI ====================
  function renderLab3(container) {
    const items = [
      { id: 'mavivatan', label: 'Mavi Vatan & Doğu Akdeniz MEB', x: 265, y: 342, type: 'Politik', color: '#0d6977', detail: 'Türkiye’nin Karadeniz, Marmara, Ege ve Doğu Akdeniz’deki deniz yetki alanlarının bütünüdür. 2019 Türkiye–Libya Deniz Yetki Alanları Anlaşması Doğu Akdeniz’deki batı sınırımızı BM nezdinde tescillemiştir.' },
      { id: 'kktc', label: 'KKTC Su Temin Projesi', x: 382, y: 318, type: 'Politik / Ekonomik', color: '#be5430', detail: 'Mersin Anamur Alaköprü Barajı’ndan yıllık 75 milyon m³ tatlı su, Akdeniz’in 250 m altından 80 km’lik askılı boru hattıyla KKTC Geçitköy Barajı’na ulaştırılır.' },
      { id: 'firat', label: 'Fırat & Dicle (GAP – Atatürk Barajı)', x: 565, y: 245, type: 'Sınıraşan / Enerji', color: '#1b8ab3', detail: 'Türkiye’de doğup Suriye ve Irak üzerinden Basra Körfezi’ne dökülen sınıraşan sulardır. Atatürk, Keban, Karakaya ve Ilısu barajlarıyla tarımsal sulama ve hidroelektrik üretiminin bel kemiğidir.' },
      { id: 'meric', label: 'Meriç Nehri', x: 86, y: 112, type: 'Sınır Oluşturan & Sınıraşan', color: '#267652', detail: 'Bulgaristan’da doğup Türkiye–Yunanistan sınırını çizerek Ege’ye dökülür. Hem sınıraşan hem sınır oluşturan sudur; Ergene Havzası’nda çeltik (pirinç) tarımını besler.' },
      { id: 'van', label: 'Van Gölü (Sodalı)', x: 695, y: 205, type: 'Doğal Göl', color: '#6e4786', detail: '3.713 km² ile Türkiye’nin en büyük gölüdür. Kapalı havzada yer alır, sodalı-tuzlu yapısıyla yalnızca inci kefali yaşar; feribot ulaşımı ve turizm açısından önemlidir.' },
      { id: 'beysehir', label: 'Beyşehir Gölü (Tatlı Su)', x: 295, y: 246, type: 'Tatlı Su Gölü', color: '#0e7490', detail: 'Türkiye’nin en büyük tatlı su gölüdür. Konya Ovası sulaması, içme suyu, tatlı su balıkçılığı ve millî park biyoçeşitliliği açısından kritiktir.' },
      { id: 'kizilirmak', label: 'Kızılırmak & Deltası (Ramsar)', x: 432, y: 112, type: 'En Uzun Ulusal Akarsu', color: '#267652', detail: '1.355 km ile tamamen Türkiye sınırları içindeki en uzun akarsudur. Samsun’daki Bafra/Kızılırmak Deltası UNESCO geçici listesinde ve Ramsar korumasında önemli sulak alandır.' },
      { id: 'coruh', label: 'Çoruh Nehri & Yusufeli Barajı', x: 625, y: 120, type: 'Sınıraşan / HES', color: '#a8751f', detail: 'Türkiye’nin en hızlı akan nehirlerindendir. Üzerindeki Yusufeli Barajı 275 m gövde yüksekliğiyle Türkiye’nin en yüksek kemer barajıdır; ayrıca rafting sporunun merkezidir.' }
    ];

    let active = items[0];

    function draw() {
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>3. Ünite Laboratuvarı — Türkiye Su Kaynakları & Mavi Vatan Atlası</h2>
              <p>Haritadaki su kaynaklarına ve deniz yetki bölgelerine tıklayarak çevresel, ekonomik, politik ve sosyokültürel etkilerini keşfedin.</p>
            </div>
          </div>
          <div class="lab-grid">
            <div class="map-stage">
              <svg viewBox="0 0 800 390" style="background:linear-gradient(180deg,#bce3ee 0%,#d9f0f6 100%)">
                <!-- Mavi Vatan Maritime Shaded Zones -->
                <path d="M 150,20 L 740,20 L 720,96 L 604,110 L 408,76 L 185,112 L 150,80 Z" fill="#0d6977" fill-opacity="0.18" />
                <path d="M 140,300 L 462,286 L 486,320 L 444,358 L 280,382 L 140,375 Z" fill="#0d6977" fill-opacity="0.22" />
                <path d="${TURKEY_SVG_PATH}" fill="#f5eedf" stroke="#5f5849" stroke-width="2" />
                <path d="${CYPRUS_SVG_PATH}" fill="#f5eedf" stroke="#5f5849" stroke-width="1.6" />

                <!-- Rivers -->
                <g stroke="#1b8ab3" stroke-width="2.6" fill="none">
                  <path d="M 480,150 Q 430,210 385,170 T 425,84" />
                  <path d="M 620,152 Q 558,215 548,280" />
                  <path d="M 642,202 Q 674,240 692,272" />
                  <path d="M 610,132 Q 635,118 655,96" />
                  <path d="M 88,92 L 82,132" />
                </g>
                <!-- KKTC Water Pipeline -->
                <path d="M 358,300 Q 378,325 392,344" stroke="#be5430" stroke-width="3" stroke-dasharray="5 3" fill="none" />

                <!-- Lakes -->
                <ellipse cx="695" cy="205" rx="22" ry="13" fill="#2c84a8" />
                <ellipse cx="362" cy="208" rx="14" ry="19" fill="#6fb4cc" />
                <ellipse cx="295" cy="246" rx="11" ry="8" fill="#1b8ab3" />

                <!-- Interactive Markers -->
                ${items.map(it => {
                  const sel = it.id === active.id;
                  return `
                    <g data-water="${it.id}" style="cursor:pointer">
                      <circle cx="${it.x}" cy="${it.y}" r="${sel ? 12 : 8.5}" fill="${it.color}" stroke="#fff" stroke-width="2.2" />
                      <text x="${it.x}" y="${it.y - 14}" text-anchor="middle" font-size="10.2" font-weight="800" fill="#132332">${it.label.split(' (')[0]}</text>
                    </g>
                  `;
                }).join('')}
              </svg>
            </div>

            <div class="info-panel">
              <span class="meta-pill" style="align-self:flex-start;background:var(--teal-soft);color:var(--teal)">${active.type}</span>
              <h3>${active.label}</h3>
              <p>${active.detail}</p>
              <hr style="border:none;border-top:1px solid var(--border);margin:6px 0" />
              <strong style="font-size:0.86rem">Yeryüzündeki Tatlı Su Gerçeği (%2,5)</strong>
              <div class="metric-bar-row">
                <div class="metric-bar-head"><span>Buzullar & Kalıcı Karlar</span><span>%68,7</span></div>
                <div class="metric-track"><div class="metric-fill" style="width:68.7%;background:#0e7490"></div></div>
              </div>
              <div class="metric-bar-row">
                <div class="metric-bar-head"><span>Yer Altı Suları (Akiferler)</span><span>%30,1</span></div>
                <div class="metric-track"><div class="metric-fill" style="width:30.1%;background:#267652"></div></div>
              </div>
              <div class="metric-bar-row">
                <div class="metric-bar-head"><span>Erişilebilir Yüzey Suları (Göl/Akarsu)</span><span>%1,2</span></div>
                <div class="metric-track"><div class="metric-fill" style="width:4%;background:#be5430"></div></div>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-water]').forEach(el => {
        el.addEventListener('click', () => {
          active = items.find(i => i.id === el.dataset.water) || items[0];
          draw();
        });
      });
    }
    draw();
  }

  // ==================== LAB 4: YERLEŞME DESENLERİ & ETKİ ALANI ====================
  function renderLab4(container) {
    const patterns = [
      {
        id: 'izgara', name: 'Düzenli (Izgara / Planlı)',
        example: 'Barselona (Eixample), New York (Manhattan), Atakum',
        desc: 'Düz topoğrafyada birbirini dik kesen cadde ve yapı adalarından oluşur. Ulaşım ve altyapı planlaması çok verimlidir.',
        svg: '<rect x="18" y="18" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="72" y="18" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="126" y="18" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="18" y="62" width="42" height="32" rx="3" fill="#0d6977" opacity=".85"/><rect x="72" y="62" width="42" height="32" rx="3" fill="#267652" opacity=".8"/><rect x="126" y="62" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="18" y="106" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="72" y="106" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/><rect x="126" y="106" width="42" height="32" rx="3" fill="#be5430" opacity=".8"/>'
      },
      {
        id: 'kumelenmis', name: 'Kümelenmiş (Toplu)',
        example: 'İç Anadolu & Güneydoğu Anadolu köyleri, Konya',
        desc: 'Su kaynağının kısıtlı ve arazinin düz olduğu yerlerde evler pınar, kuyu veya meydan etrafında sıkı kümelenir.',
        svg: '<circle cx="95" cy="78" r="10" fill="#1b8ab3"/><circle cx="75" cy="64" r="8" fill="#be5430"/><circle cx="114" cy="66" r="8" fill="#be5430"/><circle cx="72" cy="90" r="8" fill="#be5430"/><circle cx="116" cy="92" r="8" fill="#be5430"/><circle cx="94" cy="54" r="7" fill="#be5430"/><circle cx="95" cy="102" r="7" fill="#be5430"/><circle cx="58" cy="78" r="6" fill="#d48640"/><circle cx="132" cy="78" r="6" fill="#d48640"/>'
      },
      {
        id: 'daginik', name: 'Rassal / Dağınık',
        example: 'Doğu Karadeniz (Rize, Trabzon, Artvin), Alp köyleri',
        desc: 'Engebeli yamaçlar, bol su kaynakları ve parçalı tarım arazileri nedeniyle konutlar birbirinden uzak konumlanır.',
        svg: '<path d="M10,120 Q50,35 95,85 T180,55" fill="none" stroke="#267652" stroke-width="2" opacity=".4"/><circle cx="28" cy="34" r="6.5" fill="#be5430"/><circle cx="148" cy="30" r="6.5" fill="#be5430"/><circle cx="88" cy="62" r="6.5" fill="#be5430"/><circle cx="38" cy="104" r="6.5" fill="#be5430"/><circle cx="155" cy="116" r="6.5" fill="#be5430"/><circle cx="105" cy="126" r="6.5" fill="#be5430"/>'
      },
      {
        id: 'cizgisel', name: 'Çizgisel (Hat Boyu)',
        example: 'Amasya (Yeşilırmak Vadisi), Nil Vadisi, Karadeniz kıyıları',
        desc: 'Yerleşmeler bir akarsu vadisi, kıyı şeridi veya ana kara yolu ekseni boyunca uzunlamasına dizilir.',
        svg: '<path d="M12,126 Q92,76 178,28" stroke="#1b8ab3" stroke-width="9" fill="none" opacity=".75"/><circle cx="32" cy="100" r="6.5" fill="#be5430"/><circle cx="62" cy="82" r="6.5" fill="#be5430"/><circle cx="94" cy="64" r="6.5" fill="#be5430"/><circle cx="126" cy="46" r="6.5" fill="#be5430"/><circle cx="54" cy="112" r="6.5" fill="#d48640"/><circle cx="92" cy="92" r="6.5" fill="#d48640"/><circle cx="132" cy="70" r="6.5" fill="#d48640"/>'
      },
      {
        id: 'dairesel', name: 'Dairesel / Işınsal',
        example: 'Paris, Moskova, Konya (Ova merkezi)',
        desc: 'Merkezî İş Alanı (MİA) çevresinde eş merkezli çevre yolları ve dışa açılan ışınsal bulvarlarla büyür.',
        svg: '<circle cx="95" cy="78" r="54" fill="none" stroke="#0d6977" stroke-width="2" stroke-dasharray="4 3"/><circle cx="95" cy="78" r="32" fill="none" stroke="#0d6977" stroke-width="2"/><line x1="95" y1="20" x2="95" y2="136" stroke="#be5430" stroke-width="2"/><line x1="37" y1="78" x2="153" y2="78" stroke="#be5430" stroke-width="2"/><line x1="54" y1="37" x2="136" y2="119" stroke="#be5430" stroke-width="1.6"/><line x1="136" y1="37" x2="54" y2="119" stroke="#be5430" stroke-width="1.6"/><circle cx="95" cy="78" r="12" fill="#be5430"/>'
      }
    ];

    const cities = [
      { name: 'İstanbul', scale: 'Küresel', func: 'Finans, Ticaret, Ulaşım, Kültür', country: 'Türkiye' },
      { name: 'Mekke & Medine', scale: 'Küresel', func: 'Dinî Merkez', country: 'Suudi Arabistan' },
      { name: 'New York & Londra', scale: 'Küresel', func: 'Küresel Finans & Borsa', country: 'ABD / İngiltere' },
      { name: 'Cenevre', scale: 'Küresel', func: 'Diplomasi & Uluslararası Örgütler', country: 'İsviçre' },
      { name: 'İzmir & Gaziantep', scale: 'Bölgesel', func: 'Sanayi, Liman, Ticaret', country: 'Türkiye' },
      { name: 'Ankara & Kayseri', scale: 'Bölgesel', func: 'İdari, Savunma, Sanayi, Eğitim', country: 'Türkiye' },
      { name: 'Bayburt & Ardahan', scale: 'Yerel', func: 'Tarım, Hayvancılık, Yerel Hizmet', country: 'Türkiye' }
    ];

    let selPat = patterns[0];
    let scaleFilter = 'Tümü';

    function draw() {
      const filteredCities = scaleFilter === 'Tümü' ? cities : cities.filter(c => c.scale === scaleFilter);
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>4. Ünite Laboratuvarı — Mekânsal Desen & Etki Alanı Çözümleyicisi</h2>
              <p>Yerleşme desenlerini görsel şemalarla inceleyin, ardından şehirleri Yerel / Bölgesel / Küresel etki alanına göre filtreleyin.</p>
            </div>
          </div>
          <div class="layer-toggles">
            ${patterns.map(p => `<button type="button" class="layer-chip ${p.id === selPat.id ? 'active' : ''}" data-pat="${p.id}">${p.name}</button>`).join('')}
          </div>
          <div class="lab-grid">
            <div class="info-panel" style="display:flex;flex-direction:row;gap:18px;align-items:center;flex-wrap:wrap">
              <svg viewBox="0 0 190 156" style="width:210px;flex-shrink:0;background:var(--surface);border:1px solid var(--border);border-radius:10px">${selPat.svg}</svg>
              <div style="flex:1;min-width:220px">
                <h3>${selPat.name}</h3>
                <p style="margin:8px 0">${selPat.desc}</p>
                <div class="callout-box example" style="padding:10px 12px"><strong>Örnekler:</strong> ${selPat.example}</div>
              </div>
            </div>
            <div class="info-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
                <h3>Etki Alanı Sınıflandırıcı</h3>
                <div style="display:flex;gap:4px">
                  ${['Tümü', 'Küresel', 'Bölgesel', 'Yerel'].map(sc => `<button type="button" class="btn btn-sm ${scaleFilter === sc ? 'btn-primary' : ''}" data-scale="${sc}">${sc}</button>`).join('')}
                </div>
              </div>
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead><tr><th>Şehir</th><th>Ölçek</th><th>Baskın Fonksiyon</th></tr></thead>
                  <tbody>
                    ${filteredCities.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.scale}</td><td>${c.func}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-pat]').forEach(btn => {
        btn.addEventListener('click', () => {
          selPat = patterns.find(p => p.id === btn.dataset.pat) || patterns[0];
          draw();
        });
      });
      container.querySelectorAll('[data-scale]').forEach(btn => {
        btn.addEventListener('click', () => {
          scaleFilter = btn.dataset.scale;
          draw();
        });
      });
    }
    draw();
  }

  // ==================== LAB 5: STRATEJİK MADENLER, ENERJİ KORİDORU & SANAYİ YER SEÇİMİ ====================
  function renderLab5(container) {
    const sites = [
      { id: 'bor', name: 'Bor Havzaları (Kırka · Bigadiç · Emet)', x: 225, y: 174, cat: 'Maden', color: '#a8751f', info: 'Dünya bor rezervinin ~%73’ü Türkiye’de! Bor karbür savunma zırhı, roket yakıtı, cam, seramik ve lityum geri kazanımında kullanılır.' },
      { id: 'nte', name: 'Eskişehir Beylikova (NTE)', x: 268, y: 162, cat: 'Maden', color: '#be5430', info: '694 milyon tonluk dev Nadir Toprak Elementleri sahası — elektrikli araç motoru, rüzgâr türbini, uydu ve savunma elektroniğinin kalbidir.' },
      { id: 'sakarya', name: 'Sakarya Gaz Sahası (Karadeniz)', x: 295, y: 55, cat: 'Enerji', color: '#0d6977', info: '710+ milyar m³ yerli doğal gaz rezervi Filyos işleme tesisiyle ulusal şebekeye bağlanmıştır.' },
      { id: 'akkuyu', name: 'Akkuyu Nükleer Güç Santrali', x: 356, y: 292, cat: 'Enerji', color: '#6e4786', info: 'Mersin Gülnar’da kurulan Türkiye’nin ilk nükleer santrali; tam kapasitede Türkiye elektriğinin yaklaşık %10’unu karbon salımsız üretecektir.' },
      { id: 'karapinar', name: 'Karapınar GES (Konya)', x: 350, y: 242, cat: 'Enerji', color: '#d49428', info: 'Avrupa’nın en büyük güneş enerjisi santrallerinden biri (1.350 MW); yüksek güneşlenme ve tarıma elverişsiz çorak arazi değerlendirmesidir.' },
      { id: 'guleman', name: 'Elazığ Guleman (Krom)', x: 582, y: 214, cat: 'Maden', color: '#267652', info: 'Paslanmaz çelik ve savunma sanayisi için stratejik yüksek tenörlü krom yatakları.' },
      { id: 'gabar', name: 'Şırnak Gabar Petrol Sahası', x: 696, y: 256, cat: 'Enerji', color: '#162432', info: 'Yüksek kaliteli yerli petrol üretimiyle Türkiye’nin enerji dışa bağımlılığını azaltan stratejik keşif.' }
    ];

    const factoryScenarios = [
      { product: 'Şeker Pancarı Fabrikası', options: ['Konya / Eskişehir Ovası (Ham madde yakını)', 'Doğu Karadeniz Kıyısı', 'Yüksek Dağ Zirvesi'], correct: 0, why: 'Şeker pancarı çabuk bozulduğu için üretim alanının hemen yanına kurulur.' },
      { product: 'Büyük Demir-Çelik Tesisi (Kömürle Eritme)', options: ['Zonguldak – Karabük – Ereğli (Enerji yakını)', 'Antalya Turizm Kıyısı', 'Hakkâri Yaylası'], correct: 0, why: 'Yüksek ısı gerektirdiği için taş kömürü havzasına (enerjiye) yakın kurulur.' },
      { product: 'İthal Petrol Rafinerisi', options: ['İzmir Aliağa / Kocaeli Tüpraş (Liman ulaşımı)', 'Tunceli Dağları', 'Iğdır Ovası'], correct: 0, why: 'Ham petrol gemilerle ithal edildiği için derin liman (deniz ulaşımı) şarttır.' }
    ];

    let activeSite = sites[0];
    let showPipelines = true;
    const answers = {};

    function draw() {
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>5. Ünite Laboratuvarı — Stratejik Madenler, Enerji Koridoru & Sanayi Yer Seçimi</h2>
              <p>Türkiye’nin stratejik madenlerini ve enerji boru hatlarını haritada inceleyin; aşağıda sanayi kuruluş yeri karar simülasyonunu çözün.</p>
            </div>
            <button type="button" class="layer-chip ${showPipelines ? 'active' : ''}" id="toggle-pipes">TANAP / TürkAkım / BTC Boru Hatları</button>
          </div>
          <div class="lab-grid">
            <div class="map-stage">
              <svg viewBox="0 0 800 390" style="background:linear-gradient(180deg,#dcecf2 0%,#eef5f8 100%)">
                <path d="${TURKEY_SVG_PATH}" fill="#f7f1e3" stroke="#655c4e" stroke-width="2" />
                <path d="${CYPRUS_SVG_PATH}" fill="#f7f1e3" stroke="#655c4e" stroke-width="1.5" />
                ${showPipelines ? `
                  <g fill="none" stroke-width="3">
                    <path d="M 725,112 Q 520,168 310,162 T 78,108" stroke="#be5430" />
                    <path d="M 725,126 Q 600,210 472,282" stroke="#162432" stroke-dasharray="6 4" />
                    <path d="M 290,26 Q 210,75 135,104" stroke="#0d6977" />
                  </g>
                  <g font-size="10" font-weight="800">
                    <text x="450" y="152" fill="#be5430">TANAP (Doğal Gaz)</text>
                    <text x="530" y="255" fill="#162432">BTC (Ham Petrol)</text>
                    <text x="148" y="60" fill="#0d6977">TürkAkım</text>
                  </g>
                ` : ''}
                ${sites.map(s => `
                  <g data-site="${s.id}" style="cursor:pointer">
                    <circle cx="${s.x}" cy="${s.y}" r="${activeSite.id === s.id ? 12 : 8.5}" fill="${s.color}" stroke="#fff" stroke-width="2.2" />
                    <text x="${s.x}" y="${s.y - 14}" text-anchor="middle" font-size="10" font-weight="800" fill="#162432">${s.name.split(' (')[0]}</text>
                  </g>
                `).join('')}
              </svg>
            </div>
            <div class="info-panel">
              <span class="meta-pill" style="align-self:flex-start">${activeSite.cat}</span>
              <h3>${activeSite.name}</h3>
              <p>${activeSite.info}</p>
              <hr style="border:none;border-top:1px solid var(--border);margin:6px 0" />
              <strong style="font-size:0.9rem">Sanayi Kuruluş Yeri Simülasyonu</strong>
              ${factoryScenarios.map((sc, idx) => `
                <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px">
                  <div style="font-weight:700;font-size:0.84rem;margin-bottom:6px">${idx + 1}. ${sc.product} nereye kurulmalı?</div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px">
                    ${sc.options.map((opt, oi) => {
                      const picked = answers[idx] === oi;
                      const cls = picked ? (oi === sc.correct ? 'btn-emerald' : 'btn-terracotta') : '';
                      return `<button type="button" class="btn btn-sm ${cls}" data-fsim="${idx}:${oi}">${opt}</button>`;
                    }).join('')}
                  </div>
                  ${answers[idx] !== undefined ? `<small style="display:block;margin-top:6px;color:var(--teal)"><strong>Açıklama:</strong> ${sc.why}</small>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const pBtn = container.querySelector('#toggle-pipes');
      if (pBtn) pBtn.addEventListener('click', () => { showPipelines = !showPipelines; draw(); });

      container.querySelectorAll('[data-site]').forEach(el => {
        el.addEventListener('click', () => {
          activeSite = sites.find(s => s.id === el.dataset.site) || sites[0];
          draw();
        });
      });

      container.querySelectorAll('[data-fsim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [idx, oi] = btn.dataset.fsim.split(':').map(Number);
          answers[idx] = oi;
          draw();
        });
      });
    }
    draw();
  }

  // ==================== LAB 6: 9 GEZEGEN SINIRI RADARI & CANLI SU AYAK İZİ ====================
  function renderLab6(container) {
    const boundaries = [
      { name: 'İklim Değişikliği', status: 'Aşıldı', val: 92, color: '#b83333', note: 'CO₂ 420+ ppm; küresel ısınma 1,5°C sınırına dayandı.' },
      { name: 'Biyoçeşitlilik', status: 'Aşıldı (Kritik)', val: 98, color: '#991b1b', note: 'Tür yok oluş hızı doğal eşik değerin çok üzerinde.' },
      { name: 'Arazi Değişimi', status: 'Aşıldı', val: 82, color: '#c45732', note: 'Orman örtüsü küresel güvenli eşik olan %75’in altına indi.' },
      { name: 'Tatlı Su Değişimi', status: 'Aşıldı', val: 78, color: '#d48640', note: 'Yüzey ve yer altı suyu dengesi birçok havzada bozuldu.' },
      { name: 'Azot & Fosfor', status: 'Aşıldı (Kritik)', val: 95, color: '#991b1b', note: 'Aşırı gübreleme göl/deniz ötrofikasyonu ve müsilaj yaratıyor.' },
      { name: 'Kimyasal & Plastik', status: 'Aşıldı', val: 88, color: '#b83333', note: 'Mikroplastik ve sentetik maddeler tüm ekosistemlere ulaştı.' },
      { name: 'Okyanus Asitlenmesi', status: 'Sınırda', val: 65, color: '#a8751f', note: 'CO₂ emilimi mercan resiflerini ve kabuklu canlıları zorluyor.' },
      { name: 'Aerosol Yüklemesi', status: 'Bölgesel Risk', val: 52, color: '#2b7a78', note: 'Küresel güvenli eşikte, Güney Asya’da bölgesel aşım var.' },
      { name: 'Ozon Tabakası', status: 'Güvenli (İyileşiyor)', val: 38, color: '#267652', note: 'Montreal Protokolü sayesinde küresel iş birliğiyle iyileşiyor!' }
    ];

    let selB = boundaries[0];
    const calc = { showerMin: 8, tapOpen: 2, meatMeals: 4, laundryWeek: 3, dripAware: true };

    function computeWater() {
      const directDaily = calc.showerMin * 10 + calc.tapOpen * 12 + (calc.laundryWeek * 55) / 7 + 45;
      const virtualDaily = 1400 + calc.meatMeals * 320;
      return { direct: Math.round(directDaily), virtual: Math.round(virtualDaily), total: Math.round(directDaily + virtualDaily) };
    }

    function polarToCartesian(cx, cy, r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }

    function wedgePath(cx, cy, r, startA, endA) {
      const s = polarToCartesian(cx, cy, r, endA);
      const e = polarToCartesian(cx, cy, r, startA);
      const largeArc = endA - startA <= 180 ? 0 : 1;
      return `M ${cx} ${cy} L ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${e.x.toFixed(1)} ${e.y.toFixed(1)} Z`;
    }

    function draw() {
      const w = computeWater();
      const statusTxt = w.total < 2400 ? 'Tasarruflu Düzey (Harika!)' : w.total < 3400 ? 'Orta Düzey (Geliştirilebilir)' : 'Yüksek Su Ayak İzi (Tasarruf Gerekli)';
      const statusCol = w.total < 2400 ? 'var(--emerald)' : w.total < 3400 ? 'var(--ochre)' : 'var(--crimson)';

      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>6. Ünite Laboratuvarı — 9 Gezegen Sınırı Radarı & Canlı Su Ayak İzi Hesaplayıcısı</h2>
              <p>Sol tarafta 9 gezegen sınırı dilimlerine tıklayarak risk durumunu görün; sağ tarafta günlük su ayak izinizi canlı hesaplayın.</p>
            </div>
          </div>
          <div class="lab-grid">
            <div class="map-stage">
              <svg viewBox="0 0 480 420" style="max-width:460px;margin:0 auto">
                <!-- Wedges -->
                ${boundaries.map((b, i) => {
                  const a1 = i * 40;
                  const a2 = a1 + 38.5;
                  const r = 42 + (b.val / 100) * 110;
                  const mid = polarToCartesian(240, 210, 178, a1 + 19);
                  const isSel = b.name === selB.name;
                  return `
                    <g data-bidx="${i}" style="cursor:pointer">
                      <path d="${wedgePath(240, 210, r, a1, a2)}" fill="${b.color}" fill-opacity="${isSel ? 0.92 : 0.68}" stroke="#fff" stroke-width="${isSel ? 2.5 : 1.2}" />
                      <text x="${mid.x.toFixed(1)}" y="${mid.y.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#162432">${i + 1}. ${b.name.split(' ')[0]}</text>
                    </g>
                  `;
                }).join('')}
                <!-- Safe operating space ring -->
                <circle cx="240" cy="210" r="102" fill="none" stroke="#267652" stroke-width="2.4" stroke-dasharray="5 3" />
                <circle cx="240" cy="210" r="34" fill="#ffffff" stroke="#0d6977" stroke-width="2" />
                <text x="240" y="207" text-anchor="middle" font-size="9" font-weight="800" fill="#267652">GÜVENLİ</text>
                <text x="240" y="219" text-anchor="middle" font-size="9" font-weight="800" fill="#267652">SINIR</text>
              </svg>
              <div class="callout-box alert" style="margin-top:10px">
                <h4>${selB.name} — ${selB.status}</h4>
                <p>${selB.note}</p>
              </div>
            </div>

            <div class="info-panel">
              <h3>Canlı Günlük Su Ayak İzi Hesaplayıcısı</h3>
              <div class="calc-slider-group">
                <label><span>Duş Süresi (dk/gün)</span><strong>${calc.showerMin} dk</strong></label>
                <input type="range" min="3" max="25" value="${calc.showerMin}" data-calc="showerMin" />
              </div>
              <div class="calc-slider-group">
                <label><span>Diş/El Yıkarken Musluk Açık (dk/gün)</span><strong>${calc.tapOpen} dk</strong></label>
                <input type="range" min="0" max="10" value="${calc.tapOpen}" data-calc="tapOpen" />
              </div>
              <div class="calc-slider-group">
                <label><span>Haftalık Kırmızı Et Öğünü (Sanal Su)</span><strong>${calc.meatMeals} öğün</strong></label>
                <input type="range" min="0" max="14" value="${calc.meatMeals}" data-calc="meatMeals" />
              </div>
              <div class="calc-slider-group">
                <label><span>Haftalık Çamaşır/Bulaşık Makinesi</span><strong>${calc.laundryWeek} kez</strong></label>
                <input type="range" min="1" max="10" value="${calc.laundryWeek}" data-calc="laundryWeek" />
              </div>
              <div style="background:var(--surface);border:2px solid ${statusCol};border-radius:10px;padding:12px 14px">
                <div style="font-size:0.8rem;color:var(--ink-muted)">Tahmini Toplam Su Ayak İziniz</div>
                <div style="font-size:1.55rem;font-family:var(--font-serif);font-weight:800;color:${statusCol}">${w.total.toLocaleString('tr-TR')} Litre / Gün</div>
                <div style="font-size:0.82rem;margin-top:4px">Doğrudan kullanım: <strong>${w.direct} L</strong> · Dolaylı (gıda/üretim): <strong>${w.virtual} L</strong></div>
                <div style="font-size:0.82rem;font-weight:700;color:${statusCol};margin-top:4px">${statusTxt}</div>
                <small style="display:block;margin-top:4px;color:var(--ink-muted)">Türkiye ortalaması ~3.500–4.000 L/gün (kişi başı yıllık su potansiyelimiz 1.300 m³ → Su Stresi!).</small>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-bidx]').forEach(el => {
        el.addEventListener('click', () => {
          selB = boundaries[Number(el.dataset.bidx)];
          draw();
        });
      });
      container.querySelectorAll('[data-calc]').forEach(inp => {
        inp.addEventListener('input', () => {
          calc[inp.dataset.calc] = Number(inp.value);
          draw();
        });
      });
    }
    draw();
  }

  // ==================== LAB 7: KÜLTÜREL HİNTERLAND & ÖRNEK ÜLKELER ====================
  function renderLab7(container) {
    const regions = [
      { id: 'balkan', name: 'Balkanlar', x: 245, y: 120, heritage: 'Mostar Köprüsü (Bosna), Üsküp Taşköprü, Prizren Sinan Paşa Camii', orgs: 'TİKA, Yunus Emre Enstitüsü, YTB, Maarif Vakfı', link: '500 yılı aşkın ortak Osmanlı mirası, vakıf şehirleri, Türkçe söz varlığı ve eğitim köprüleri.' },
      { id: 'kafkas', name: 'Kafkaslar', x: 475, y: 132, heritage: 'Bakü İçerişehir, Şuşa, Gence, Ahıska mirası', orgs: 'TDT, TÜRKSOY, TİKA', link: 'Azerbaycan ile "Tek millet, iki devlet" kardeşliği, Bakü–Tiflis–Kars demir yolu ve TANAP/BTC enerji köprüsü.' },
      { id: 'turkistan', name: 'Türkistan (Orta Asya)', x: 610, y: 130, heritage: 'Hoca Ahmet Yesevi Türbesi (Kazakistan), Semerkant & Buhara (Özbekistan)', orgs: 'TDT, TÜRKSOY, TİKA, Uluslararası Türk Akademisi', link: 'Türk dilinin ve medeniyetinin ana yurdu; Orta Koridor ticareti ve ortak alfabe/kültür birliği.' },
      { id: 'kktc', name: 'KKTC', x: 356, y: 205, heritage: 'Lefkoşa Selimiye Camii, Girne Kalesi, Büyük Han', orgs: 'TİKA, YTB, KKTC Su Temin Projesi', link: 'Doğu Akdeniz’de ayrılmaz tarihî, kültürel ve stratejik kardeş coğrafya.' },
      { id: 'ortadogu', name: 'Orta Doğu', x: 465, y: 245, heritage: 'Kudüs (Mescid-i Aksa), Şam, Bağdat, Hicaz Demiryolu mirası', orgs: 'TİKA, YEE, Kızılay', link: 'Ortak İslam medeniyeti, bilim, vakıf ve tarihî ticaret yolları.' },
      { id: 'afrika', name: 'Afrika', x: 310, y: 305, heritage: 'Sevakin Adası (Sudan), Trablus, Tunus, Somali & Etiyopya projeleri', orgs: 'TİKA, Türkiye Maarif Vakfı, THY, YTB Bursları', link: 'Eşit ortaklık temelinde eğitim, tarım, hastane inşası, restorasyon ve insani kalkınma.' }
    ];

    const comparisons = [
      { id: 'tarim', label: 'Tarım: Hollanda vs Türkiye', bars: [{ name: 'Hollanda (41 bin km²)', val: 95, txt: '~120+ Milyar $ Tarım İhracatı (Dünya 2.’si)', col: '#be5430' }, { name: 'Türkiye (783 bin km²)', val: 38, txt: '~35+ Milyar $ (Fındık, İncir, Kayısı, Kiraz 1.’si)', col: '#0d6977' }], note: 'Hollanda küçük alanına rağmen akıllı seracılık, kooperatifçilik ve tohum teknolojisiyle birim alandan rekor gelir elde eder.' },
      { id: 'sanayi', label: 'Sanayi: Almanya vs Mısır', bars: [{ name: 'Almanya (Ruhr + AB + Endüstri 4.0)', val: 94, txt: 'Otomotiv, Makine, Kimya (Yüksek Teknoloji)', col: '#1f5a85' }, { name: 'Mısır (Nil Deltası + Süveyş Bölgesi)', val: 58, txt: 'Tekstil, Gıda, Petrokimya, İnşaat (Genç İş Gücü)', col: '#be5430' }], note: 'Almanya taş kömürü (Ruhr), nehir/demir yolu ağı ve mesleki eğitimle yüksek katma değerli ağır sanayide liderdir. Mısır ise Süveyş Kanalı’nın küresel lojistik konumu, genç iş gücü ve Nil Deltası pazarıyla sanayileşmesini hızlandırmaktadır.' },
      { id: 'maden', label: 'Madencilik: Avustralya', bars: [{ name: 'Avustralya Lityum Payı', val: 85, txt: 'Dünya 1.’si (~%45+ üretim)', col: '#267652' }, { name: 'Avustralya Demir Cevheri Payı', val: 78, txt: 'Dünya 1.’si (~%37 üretim)', col: '#a8751f' }], note: 'Yaşlı Prekambriyen kalkanı sayesinde metalik madenlerde küresel liderdir; otonom modern madencilik uygular.' },
      { id: 'enerji', label: 'Enerji: Rusya vs Suudi Arabistan', bars: [{ name: 'Rusya Çeşitlendirilmiş Enerji Gücü', val: 95, txt: 'Doğal Gaz + Petrol + Kömür + Nükleer + HES', col: '#0d6977' }, { name: 'Suudi Arabistan Fosil & Güneş Gücü', val: 94, txt: 'OPEC Lideri Petrol (Gavar) + Vizyon 2030 Güneş', col: '#a8751f' }], note: 'Rusya Sibirya/Yamal gazı ve geniş boru hattı ağıyla çok çeşitli enerji kaynaklarına sahiptir. Suudi Arabistan ise düşük maliyetli dev petrol rezervleri ve Hürmüz Boğazı ihracatıyla öne çıkarken Vizyon 2030 kapsamında güneş enerjisine yönelmektedir.' }
    ];

    let activeReg = regions[0];
    let activeComp = comparisons[0];

    function draw() {
      container.innerHTML = `
        <div class="lab-shell">
          <div class="section-head" style="margin-bottom:4px">
            <div>
              <h2>7. Ünite Laboratuvarı — Türkiye Kültürel Hinterlandı & Örnek Ülkeler Atlası</h2>
              <p>Türkiye’den yayılan kültürel etkileşim bölgelerine tıklayın ve örnek ülkelerin sektörel verilerini grafiklerle karşılaştırın.</p>
            </div>
          </div>
          <div class="lab-grid">
            <div class="map-stage">
              <svg viewBox="0 0 760 360" style="background:linear-gradient(180deg,#f5efe2 0%,#eae1cd 100%)">
                <!-- Stylized Connection Arcs from Anatolia (375,165) -->
                ${regions.map(r => `
                  <path d="M 375,165 Q ${(375 + r.x) / 2},${Math.min(165, r.y) - 35} ${r.x},${r.y}" fill="none" stroke="${activeReg.id === r.id ? '#be5430' : '#0d6977'}" stroke-width="${activeReg.id === r.id ? 3.2 : 1.8}" stroke-dasharray="${activeReg.id === r.id ? '' : '5 4'}" opacity="0.85" />
                `).join('')}

                <!-- Turkey Center Hub -->
                <circle cx="375" cy="165" r="24" fill="#be5430" stroke="#fff" stroke-width="3" />
                <text x="375" y="169" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">TÜRKİYE</text>

                <!-- Hinterland Nodes -->
                ${regions.map(r => {
                  const sel = r.id === activeReg.id;
                  return `
                    <g data-hreg="${r.id}" style="cursor:pointer">
                      <circle cx="${r.x}" cy="${r.y}" r="${sel ? 16 : 12}" fill="${sel ? '#0d6977' : '#2f5d6b'}" stroke="#fff" stroke-width="2.5" />
                      <text x="${r.x}" y="${r.y + 28}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#162432">${r.name}</text>
                    </g>
                  `;
                }).join('')}
              </svg>
              <div class="callout-box example" style="margin-top:10px">
                <h4>${activeReg.name} — Kültürel Etkileşim Özeti</h4>
                <p><strong>Ortak Miras:</strong> ${activeReg.heritage}</p>
                <p style="margin-top:4px"><strong>Etkin Kurumlar:</strong> ${activeReg.orgs}</p>
                <p style="margin-top:4px">${activeReg.link}</p>
              </div>
            </div>

            <div class="info-panel">
              <h3>Örnek Ülkeler Karşılaştırma Grafiği</h3>
              <div class="layer-toggles" style="margin-bottom:6px">
                ${comparisons.map(c => `<button type="button" class="btn btn-sm ${c.id === activeComp.id ? 'btn-primary' : ''}" data-comp="${c.id}">${c.label}</button>`).join('')}
              </div>
              ${activeComp.bars.map(b => `
                <div class="metric-bar-row">
                  <div class="metric-bar-head"><span>${b.name}</span><span>${b.txt}</span></div>
                  <div class="metric-track"><div class="metric-fill" style="width:${b.val}%;background:${b.col}"></div></div>
                </div>
              `).join('')}
              <div class="callout-box tip" style="margin-top:6px">
                <h4>Coğrafi Çıkarım</h4>
                <p>${activeComp.note}</p>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-hreg]').forEach(el => {
        el.addEventListener('click', () => {
          activeReg = regions.find(r => r.id === el.dataset.hreg) || regions[0];
          draw();
        });
      });
      container.querySelectorAll('[data-comp]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeComp = comparisons.find(c => c.id === btn.dataset.comp) || comparisons[0];
          draw();
        });
      });
    }
    draw();
  }

  window.COG11.LAB_RENDERERS = {
    'lab-1': renderLab1,
    'lab-2': renderLab2,
    'lab-3': renderLab3,
    'lab-4': renderLab4,
    'lab-5': renderLab5,
    'lab-6': renderLab6,
    'lab-7': renderLab7
  };
})();
