(function () {
  window.COG11 = window.COG11 || {};

  const STORAGE_KEY = 'cog11_habibullah_state_v2';
  const LEGACY_STORAGE_KEY = 'cog11_habibullah_state_v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const appState = {
    view: 'home', // 'home' | 'unit' | 'labs-hub' | 'exams-hub' | 'mock-exams' | 'glossary' | 'book'
    unitId: 'unite-1',
    unitTab: 'lesson', // 'lesson' | 'lab' | 'activities' | 'quiz'
    quizTestNo: 1, // 1 | 2 | 3 | 'all'
    topicIndex: 0,
    track: 4, // 4 or 2 weekly hours
    completedTopics: {},
    quizAnswers: {},
    activityState: {},
    darkMode: false,
    smartboardMode: false,
    fontScale: 16
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.completedTopics) appState.completedTopics = parsed.completedTopics;
      if (parsed.quizAnswers) appState.quizAnswers = parsed.quizAnswers;
      if (parsed.activityState) appState.activityState = parsed.activityState;
      if (parsed.darkMode) appState.darkMode = Boolean(parsed.darkMode);
      if (parsed.smartboardMode) appState.smartboardMode = Boolean(parsed.smartboardMode);
      if (parsed.track === 2 || parsed.track === 4) appState.track = parsed.track;
    } catch (_) {}
  }

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedTopics: appState.completedTopics,
          quizAnswers: appState.quizAnswers,
          activityState: appState.activityState,
          darkMode: appState.darkMode,
          smartboardMode: appState.smartboardMode,
          track: appState.track
        })
      );
    } catch (_) {}
  }

  function applyDisplayModes() {
    document.body.classList.toggle('dark-mode', appState.darkMode);
    document.body.classList.toggle('smartboard-mode', appState.smartboardMode);
    const basePx = appState.smartboardMode ? Math.max(19, appState.fontScale) : appState.fontScale;
    document.documentElement.style.setProperty('--base-size', basePx + 'px');

    const sbBtn = document.getElementById('btn-smartboard-mode');
    if (sbBtn) sbBtn.classList.toggle('active-mode', appState.smartboardMode);

    const dock = document.getElementById('smartboard-dock');
    if (dock) dock.classList.toggle('hidden', !appState.smartboardMode);

    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.innerHTML = `<span data-icon="${appState.darkMode ? 'sun' : 'moon'}"></span>`;
      window.COG11.hydrateIcons(themeBtn);
    }

    document.querySelectorAll('.track-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.track) === appState.track);
    });
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.add('hidden');
  }

  function updateProgressUI() {
    const units = window.COG11.UNITS || [];
    const allTopics = units.flatMap((u) => u.topics.filter((t) => appState.track === 4 || t.in2Hour));
    const done = allTopics.filter((t) => appState.completedTopics[t.id]).length;
    const pct = allTopics.length ? Math.round((done / allTopics.length) * 100) : 0;

    const pctEl = document.getElementById('sidebar-progress-pct');
    const fillEl = document.getElementById('sidebar-progress-fill');
    const metaEl = document.getElementById('sidebar-progress-meta');
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';
    if (metaEl) metaEl.textContent = `${done} / ${allTopics.length} öğrenme çıktısı tamamlandı`;
  }

  function renderSidebar() {
    const units = window.COG11.UNITS || [];
    const list = document.getElementById('unit-nav-list');
    if (!list) return;

    list.innerHTML = units
      .map((u) => {
        const active = appState.view === 'unit' && appState.unitId === u.id;
        const hrs = appState.track === 4 ? u.hours4 : u.hours2;
        const visibleTopics = u.topics.filter((t) => appState.track === 4 || t.in2Hour);
        const doneCount = visibleTopics.filter((t) => appState.completedTopics[t.id]).length;
        return `
          <button type="button" class="unit-nav-btn ${active ? 'active' : ''}" data-open-unit="${u.id}">
            <span class="unit-num-badge" style="background:${u.color}">${u.number}</span>
            <span class="unit-nav-meta">
              <strong>${u.shortTitle}</strong>
              <small>${u.pages} · ${hrs} Saat · ${doneCount}/${visibleTopics.length}</small>
            </span>
          </button>
        `;
      })
      .join('');

    list.querySelectorAll('[data-open-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.view = 'unit';
        appState.unitId = btn.dataset.openUnit;
        appState.unitTab = 'lesson';
        appState.topicIndex = 0;
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('#primary-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', appState.view === btn.dataset.view);
    });

    updateProgressUI();
  }

  // ==================== HOME VIEW ====================
  function renderHome(main) {
    const units = window.COG11.UNITS || [];
    const totalHours = units.reduce((acc, u) => acc + (appState.track === 4 ? u.hours4 : u.hours2), 0);
    const totalOutcomes = units.reduce(
      (acc, u) => acc + u.topics.filter((t) => appState.track === 4 || t.in2Hour).length,
      0
    );

    main.innerHTML = `
      <section class="atlas-hero">
        <div class="atlas-hero-grid">
          <div class="atlas-hero-body">
            <span class="kicker">MEB 2026–2027 · TÜRKİYE YÜZYILI MAARİF MODELİ</span>
            <h1>11. Sınıf Coğrafya Etkileşimli Ders, Harita ve Sınav Atlası</h1>
            <p>
              <strong>Habibullah Üstün Kız Anadolu İmam Hatip Lisesi</strong> için <strong>Salih Gökmen</strong> rehberliğinde hazırlanmış;
              ders kitabının 7 ünitesini, tüm konu anlatımlarını, etkileşimli harita/CBS laboratuvarlarını, etkinlikleri ve yazdırılabilir A4 tarama testlerini tek çatı altında toplayan çevrimdışı uyumlu öğrenme ortamı.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" id="hero-start-u1">
                <span data-icon="compass"></span> 1. Üniteden Başla
              </button>
              <button type="button" class="btn btn-terracotta" id="hero-open-exams">
                <span data-icon="printer"></span> A4 Tarama Testi Yazdır
              </button>
              <button type="button" class="btn" id="hero-open-labs">
                <span data-icon="map"></span> Etkileşimli Harita & CBS
              </button>
            </div>
          </div>
          <div class="atlas-hero-visual">
            <img src="./images/unit3.jpg" alt="11. Sınıf Coğrafya Türkiye Su Kaynakları ve Mavi Vatan İllüstrasyonu" />
            <div class="hero-caption-bar">
              <span>Cep · Bilgisayar · MEB Pardus Akıllı Tahta (ETAP)</span>
              <strong>%100 Çevrimdışı Hazır</strong>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-strip" aria-label="Müfredat Özeti">
        <div class="stat-tile">
          <strong>7 Ünite</strong>
          <span>${totalOutcomes} Öğrenme Çıktısı</span>
          <small>${appState.track} Saatlik Program · ${totalHours} Ders Saati</small>
        </div>
        <div class="stat-tile">
          <strong>7 Stüdyo</strong>
          <span>Etkileşimli Harita & CBS</span>
          <small>Mavi Vatan, Web CBS, 9 Gezegen Sınırı...</small>
        </div>
        <div class="stat-tile">
          <strong>${(window.COG11.MCQ_BANK || []).length + (window.COG11.OPEN_BANK || []).length} Soru</strong>
          <span>${(window.COG11.MCQ_BANK || []).length} Test + ${(window.COG11.OPEN_BANK || []).length} Açık Uçlu</span>
          <small>3×20 ünite testi, 8 MEB senaryo, 3 deneme</small>
        </div>
        <div class="stat-tile">
          <strong>Pardus ETAP</strong>
          <span>Tahta Modu & Kalem</span>
          <small>Büyük yazı, çizim katmanı, tam ekran</small>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>Tüm 11. Sınıf Coğrafya Üniteleri (Sayfa 14–282)</h2>
          <p>Üzerine tıklayarak konu anlatımı, konu sonu ödev kâğıdı, etkileşimli harita/laboratuvar, etkinlikler ve 3×20 ünite testlerine geçin.</p>
        </div>
      </div>

      <section class="units-grid">
        ${units
          .map((u) => {
            const hrs = appState.track === 4 ? u.hours4 : u.hours2;
            const visibleTopics = u.topics.filter((t) => appState.track === 4 || t.in2Hour);
            const uMcqCount = (window.COG11.MCQ_BANK || []).filter((q) => q.unitId === u.id).length;
            return `
              <article class="unit-card" data-card-unit="${u.id}">
                <div class="unit-card-img">
                  <img src="${u.image}" alt="${u.title}" loading="lazy" />
                  <span class="unit-card-badge" style="background:${u.color}">${u.number}. Ünite · ${hrs} Saat</span>
                  <span class="unit-card-pages">${u.pages}</span>
                </div>
                <div class="unit-card-body">
                  <h3>${u.title}</h3>
                  <p>${u.summary}</p>
                  <div class="unit-card-topics">
                    ${visibleTopics
                      .map((t) => `<span class="topic-chip ${t.in2Hour ? 'track2-badge' : ''}">${t.code}: ${t.title.split(':')[0]}</span>`)
                      .join('')}
                  </div>
                  <div class="unit-card-foot">
                    <span>${visibleTopics.length} Konu · Lab + Ödev + ${uMcqCount} Test</span>
                    <strong style="color:var(--teal)">İncele →</strong>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </section>
    `;

    main.querySelector('#hero-start-u1').addEventListener('click', () => {
      appState.view = 'unit';
      appState.unitId = 'unite-1';
      appState.unitTab = 'lesson';
      appState.topicIndex = 0;
      renderAll();
    });
    main.querySelector('#hero-open-exams').addEventListener('click', () => {
      appState.view = 'exams-hub';
      renderAll();
    });
    main.querySelector('#hero-open-labs').addEventListener('click', () => {
      appState.view = 'labs-hub';
      renderAll();
    });
    main.querySelectorAll('[data-card-unit]').forEach((card) => {
      card.addEventListener('click', () => {
        appState.view = 'unit';
        appState.unitId = card.dataset.cardUnit;
        appState.unitTab = 'lesson';
        appState.topicIndex = 0;
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ==================== UNIT DETAIL VIEW ====================
  function renderUnit(main) {
    const units = window.COG11.UNITS || [];
    const unit = units.find((u) => u.id === appState.unitId) || units[0];
    const visibleTopics = unit.topics.filter((t) => appState.track === 4 || t.in2Hour);
    if (appState.topicIndex >= visibleTopics.length) appState.topicIndex = 0;

    const unitMcqTotal = (window.COG11.MCQ_BANK || []).filter((q) => q.unitId === unit.id).length;

    main.innerHTML = `
      <section class="unit-banner">
        <div class="unit-banner-media">
          <img src="${unit.image}" alt="${unit.title}" />
          <div class="unit-banner-overlay">
            <span class="unit-card-badge toc-click" id="banner-toc-badge" title="İçindekiler sayfasına dön" style="position:static;align-self:flex-start;background:${unit.color};cursor:pointer">${unit.number}. ÜNİTE · ${unit.pages} ↩</span>
            <h1 id="banner-toc-title" title="İçindekiler sayfasına dön" style="cursor:pointer">${unit.title}</h1>
            <p>${unit.summary}</p>
          </div>
        </div>
        <div class="unit-meta-bar">
          <div class="unit-meta-tags">
            <span class="meta-pill">4 Saatlik: ${unit.hours4} Ders Saati</span>
            <span class="meta-pill">2 Saatlik: ${unit.hours2} Ders Saati</span>
            <span class="meta-pill">${unit.skills[0]}</span>
          </div>
          <button type="button" class="btn btn-sm toc-badge" id="btn-back-toc" title="İçindekiler sayfasına dön">📑 İçindekiler</button>
          <button type="button" class="btn btn-sm btn-primary" id="unit-quick-print">
            <span data-icon="printer"></span> ${unit.number}. Ünite Tarama Testi (A4 PDF)
          </button>
        </div>
      </section>

      <div class="tabs-bar" role="tablist">
        <button type="button" class="tab-btn ${appState.unitTab === 'lesson' ? 'active' : ''}" data-utab="lesson">
          <span data-icon="book"></span> Konu Anlatımı (${visibleTopics.length})
        </button>
        <button type="button" class="tab-btn ${appState.unitTab === 'lab' ? 'active' : ''}" data-utab="lab">
          <span data-icon="map"></span> Etkileşimli Harita / Lab
        </button>
        <button type="button" class="tab-btn ${appState.unitTab === 'activities' ? 'active' : ''}" data-utab="activities">
          <span data-icon="layers"></span> Etkinlikler & Performans
        </button>
        <button type="button" class="tab-btn ${appState.unitTab === 'quiz' ? 'active' : ''}" data-utab="quiz">
          <span data-icon="award"></span> Ünite Testi (${unitMcqTotal} Soru)
        </button>
      </div>

      <div id="unit-tab-stage"></div>
    `;

    const backToToc = () => { appState.bookTab = 'toc'; window.COG11.navigate('book'); };
    main.querySelector('#btn-back-toc').addEventListener('click', backToToc);
    main.querySelector('#banner-toc-badge').addEventListener('click', backToToc);
    main.querySelector('#banner-toc-title').addEventListener('click', backToToc);
    if (window.COG11.markPage) { const mp = { 1: 14, 2: 30, 3: 52, 4: 82, 5: 110, 6: 176, 7: 226 }; window.COG11.markPage(mp[unit.number]); }
    main.querySelector('#unit-quick-print').addEventListener('click', () => {
      window.COG11.openPrintWithPreset('p-u' + unit.number);
    });

    main.querySelectorAll('[data-utab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.unitTab = btn.dataset.utab;
        renderUnit(main);
        window.COG11.hydrateIcons(main);
      });
    });

    const stage = main.querySelector('#unit-tab-stage');
    if (appState.unitTab === 'lesson') renderUnitLesson(stage, unit, visibleTopics);
    else if (appState.unitTab === 'lab') {
      const labFn = window.COG11.LAB_RENDERERS[unit.labId];
      if (labFn) labFn(stage);
    } else if (appState.unitTab === 'activities') renderUnitActivities(stage, unit);
    else if (appState.unitTab === 'quiz') renderUnitQuiz(stage, unit);
  }

  function renderUnitLesson(stage, unit, visibleTopics) {
    const topic = visibleTopics[appState.topicIndex] || visibleTopics[0];
    const isDone = Boolean(appState.completedTopics[topic.id]);

    stage.innerHTML = `
      ${
        visibleTopics.length > 1
          ? `
            <div class="subtopic-pills">
              ${visibleTopics
                .map(
                  (t, i) => `
                    <button type="button" class="subtopic-pill ${i === appState.topicIndex ? 'active' : ''}" data-tidx="${i}">
                      ${appState.completedTopics[t.id] ? '✓ ' : ''}${t.code} · ${t.title}
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : ''
      }

      <article class="lesson-article" data-unit-id="${unit.id}" data-topic-id="${topic.id}">
        <div class="lesson-header">
          <div>
            <span class="lesson-code">${topic.code} · Ders Kitabı ${topic.pages} ${topic.in2Hour ? '· 2 ve 4 Saatlik Program' : '· 4 Saatlik Program'}</span>
            <h2>${topic.title}</h2>
          </div>
          <button type="button" class="btn ${isDone ? 'btn-emerald' : ''}" id="btn-mark-done">
            <span data-icon="check"></span> ${isDone ? 'Tamamlandı' : 'Konuyu Tamamlandı İşaretle'}
          </button>
        </div>

        <div class="outcome-box">
          <strong>MEB Öğrenme Çıktısı & Süreç Bileşenleri</strong>
          <div><strong>${topic.outcome}</strong></div>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:0.86rem;color:var(--ink-secondary)">
            ${topic.processSteps.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        ${topic.sections
          .map(
            (sec) => `
              <section class="lesson-section">
                <h3>${sec.heading}</h3>
                ${(sec.paragraphs || []).map((p) => `<p>${p}</p>`).join('')}
                ${sec.bullets ? `<ul class="lesson-bullets">${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
                ${
                  sec.table
                    ? `
                      <div class="data-table-wrap" style="margin-top:12px">
                        <table class="data-table">
                          <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                          <tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
                        </table>
                      </div>
                    `
                    : ''
                }
              </section>
            `
          )
          .join('')}

        <div class="callout-grid">
          <div class="callout-box tip">
            <h4><span data-icon="sparkle"></span> Sınav ve Yazılı İpucu</h4>
            <p>${topic.examTip}</p>
          </div>
          <div class="callout-box example">
            <h4><span data-icon="compass"></span> Türkiye’den Somut Örnek</h4>
            <p>${topic.turkeyExample}</p>
          </div>
          <div class="callout-box alert">
            <h4><span data-icon="map"></span> Dünyadan Karşılaştırma</h4>
            <p>${topic.worldExample}</p>
          </div>
        </div>

        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);margin-bottom:8px">ÜNİTE ANAHTAR KAVRAMLARI</div>
          <div class="keywords-row">
            ${unit.keywords.map((k) => `<span class="keyword-tag">${k}</span>`).join('')}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:14px;border-top:1px solid var(--border)">
          <button type="button" class="btn" id="btn-go-lab"><span data-icon="map"></span> Bu Ünitenin Etkileşimli Haritasına Geç</button>
          <button type="button" class="btn btn-primary" id="btn-go-act">Etkinlikler & Performans Görevine Geç →</button>
        </div>
      </article>
      <div id="topic-homework-host"></div>
    `;

    if (window.COG11.renderTopicHomework) {
      window.COG11.renderTopicHomework(stage.querySelector('#topic-homework-host'), unit, topic);
    }

    stage.querySelectorAll('[data-tidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.topicIndex = Number(btn.dataset.tidx);
        renderUnitLesson(stage, unit, visibleTopics);
        window.COG11.hydrateIcons(stage);
      });
    });

    stage.querySelector('#btn-mark-done').addEventListener('click', () => {
      appState.completedTopics[topic.id] = !appState.completedTopics[topic.id];
      persist();
      renderSidebar();
      renderUnitLesson(stage, unit, visibleTopics);
      window.COG11.hydrateIcons(stage);
    });

    stage.querySelector('#btn-go-lab').addEventListener('click', () => {
      appState.unitTab = 'lab';
      renderAll();
    });

    stage.querySelector('#btn-go-act').addEventListener('click', () => {
      appState.unitTab = 'activities';
      renderAll();
    });
  }

  function renderUnitActivities(stage, unit) {
    const act = unit.activities;
    const rightShuffled = act.matching
      .map((m, i) => ({ text: m.right, origIdx: i }))
      .sort((a, b) => a.text.localeCompare(b.text, 'tr'));

    if (!appState.activityState[unit.id]) {
      appState.activityState[unit.id] = { matched: {}, tfPicked: {}, ws: {}, checks: {}, grid: {} };
    }
    const uState = appState.activityState[unit.id];
    uState.matched = uState.matched || {};
    uState.tfPicked = uState.tfPicked || {};
    uState.ws = uState.ws || {};
    uState.checks = uState.checks || {};
    uState.grid = uState.grid || {};

    let selectedLeft = null;

    function escAttr(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function printWorksheet() {
      const ws = act.worksheet;
      if (!ws) return;
      const pt = document.getElementById('print-sheet');
      if (!pt) return;
      pt.innerHTML = `
        <div class="a4-paper">
          <div class="paper-header">
            <div class="paper-header-top">
              <div class="meb-line">T.C. MİLLÎ EĞİTİM BAKANLIĞI · 2026–2027 EĞİTİM ÖĞRETİM YILI</div>
              <div class="school-line">HABİBULLAH ÜSTÜN KIZ ANADOLU İMAM HATİP LİSESİ</div>
              <div class="exam-title-line">11. SINIF COĞRAFYA — ${escAttr(ws.title).toUpperCase('tr-TR')}</div>
            </div>
            <div class="paper-meta-grid">
              <div><strong>Adı Soyadı:</strong> ....................................</div>
              <div><strong>Sınıf / No:</strong> 11 / ___ &nbsp; <strong>No:</strong> .....</div>
              <div><strong>Tarih:</strong> ${new Date().toLocaleDateString('tr-TR')}</div>
            </div>
          </div>
          <p style="font-size:9.2pt;margin:8px 0 12px">${escAttr(ws.description)}</p>
          ${ws.fields
            .map(
              (f) => `
                <div style="margin-bottom:14px;border:1px solid #888;padding:8px 10px;border-radius:4px;break-inside:avoid">
                  <div style="font-weight:700;font-size:9.5pt;margin-bottom:6px">${escAttr(f.label)}</div>
                  <div style="min-height:64px;font-size:9.2pt;white-space:pre-wrap">${escAttr(uState.ws[f.id] || '') || '<div class="paper-write-line"></div><div class="paper-write-line"></div><div class="paper-write-line"></div>'}</div>
                </div>`
            )
            .join('')}
          <div class="paper-footer">
            <span><strong>Okul:</strong> Habibullah Üstün Kız AİHL</span>
            <span><strong>Öğretmen:</strong> Salih GÖKMEN</span>
          </div>
        </div>`;
      window.print();
    }

    function draw() {
      const doneMatch = Object.keys(uState.matched).length;
      const sg = act.structuredGrid;
      const ws = act.worksheet;
      const se = act.selfEval;

      stage.innerHTML = `
        <!-- Activity 1: Matching -->
        <div class="activity-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="activity-badge">Etkileşimli Eşleştirme · ${doneMatch}/${act.matching.length}</span>
            ${doneMatch > 0 ? '<button type="button" class="btn btn-sm" id="act-reset-match">Sıfırla</button>' : ''}
          </div>
          <h3>${act.matchingTitle}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:0.88rem">${act.matchingDesc}</p>
          <div class="match-grid">
            <div class="match-col">
              ${act.matching
                .map((m, i) => {
                  const isM = uState.matched[i];
                  const isS = selectedLeft === i;
                  return `<button type="button" class="match-btn ${isM ? 'matched' : isS ? 'selected' : ''}" data-mleft="${i}" ${isM ? 'disabled' : ''}>${i + 1}. ${m.left}</button>`;
                })
                .join('')}
            </div>
            <div class="match-col">
              ${rightShuffled
                .map((r) => {
                  const isM = uState.matched[r.origIdx];
                  return `<button type="button" class="match-btn ${isM ? 'matched' : ''}" data-mright="${r.origIdx}" ${isM ? 'disabled' : ''}>${isM ? '✓ ' : ''}${r.text}</button>`;
                })
                .join('')}
            </div>
          </div>
          ${doneMatch === act.matching.length ? '<div class="callout-box example" style="margin-top:12px"><strong>Tebrikler!</strong> Tüm eşleştirmeleri eksiksiz tamamladınız.</div>' : ''}
        </div>

        <!-- Activity 2: True / False -->
        <div class="activity-card">
          <span class="activity-badge">Kavram Kontrolü · ${act.trueFalse.length} Madde</span>
          <h3>${act.tfTitle}</h3>
          <div style="margin-top:12px">
            ${act.trueFalse
              .map((item, idx) => {
                const pick = uState.tfPicked[idx];
                const isDone = pick !== undefined;
                const isOk = pick === item.answer;
                return `
                  <div class="tf-row" style="flex-direction:column;align-items:stretch">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                      <span style="flex:1;font-size:0.9rem;font-weight:500">${idx + 1}. ${item.statement}</span>
                      <div class="tf-actions">
                        <button type="button" class="tf-btn ${isDone && pick === true ? (isOk ? 'correct' : 'incorrect') : ''}" data-tf="${idx}:true">Doğru</button>
                        <button type="button" class="tf-btn ${isDone && pick === false ? (isOk ? 'correct' : 'incorrect') : ''}" data-tf="${idx}:false">Yanlış</button>
                      </div>
                    </div>
                    ${isDone ? `<small style="color:${isOk ? 'var(--emerald)' : 'var(--crimson)'};font-weight:600">${item.explanation}</small>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        ${
          sg
            ? `
              <div class="grid-activity-card activity-card">
                <span class="activity-badge">Yapılandırılmış Grid (${sg.cells.length} Kutucuk)</span>
                <h3>${sg.title}</h3>
                <p style="margin:0 0 12px;font-size:0.88rem;color:var(--ink-secondary)">${sg.description}</p>
                <div class="${sg.cells.length > 9 ? 'grid-12' : 'grid-9'}">
                  ${sg.cells.map((c) => `<div class="grid-9-cell"><strong>${c.num}</strong><span>${c.label}</span></div>`).join('')}
                </div>
                <div style="margin-top:14px;display:grid;gap:12px">
                  ${sg.questions
                    .map((q, qi) => {
                      const qst = uState.grid[qi] || { picks: [], checked: false };
                      const rightSet = q.answers.slice().sort().join(',');
                      const pickSet = (qst.picks || []).slice().sort().join(',');
                      const isPerfect = qst.checked && rightSet === pickSet;
                      return `
                        <div class="grid-q-row">
                          <div style="font-weight:700;margin-bottom:6px">${q.prompt}</div>
                          <div class="grid-num-btns">
                            ${sg.cells
                              .map((c) => {
                                const on = (qst.picks || []).includes(c.num);
                                const isAns = q.answers.includes(c.num);
                                const cls = qst.checked ? (isAns && on ? 'ok' : isAns ? 'miss' : on ? 'bad' : '') : on ? 'sel' : '';
                                return `<button type="button" class="grid-num-btn ${cls}" data-gq="${qi}:${c.num}">${c.num}</button>`;
                              })
                              .join('')}
                            <button type="button" class="btn btn-sm btn-primary" data-gcheck="${qi}">Kontrol Et</button>
                          </div>
                          ${qst.checked ? `<small style="display:block;margin-top:6px;font-weight:600;color:${isPerfect ? 'var(--emerald)' : 'var(--terracotta)'}">${isPerfect ? '✅ Tam doğru!' : `Doğru kutucuklar: ${q.answers.join(', ')}.`} ${q.explanation}</small>` : ''}
                        </div>`;
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }

        ${
          ws
            ? `
              <div class="worksheet-card activity-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                  <span class="activity-badge">Dijital Doldurulabilir Çalışma Yaprağı</span>
                  <button type="button" class="btn btn-sm btn-primary" id="btn-print-ws">🖨️ Çalışma Yaprağını A4 Yazdır</button>
                </div>
                <h3>${ws.title}</h3>
                <p style="margin:0 0 12px;font-size:0.86rem;color:var(--ink-secondary)">${ws.description}</p>
                <div style="display:grid;gap:10px">
                  ${ws.fields
                    .map(
                      (f) => `
                        <label class="ws-field">
                          <span>${f.label}</span>
                          <textarea rows="3" data-ws-field="${f.id}" placeholder="${escAttr(f.placeholder)}">${escAttr(uState.ws[f.id] || '')}</textarea>
                        </label>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <!-- Activity 3: Open-Ended Textbook Questions -->
        <div class="activity-card">
          <span class="activity-badge">Ders Kitabı Açık Uçlu Tartışma & Örnek Cevaplar</span>
          <h3>Sınıf İçi Sorgulama ve Yazılıya Hazırlık Soruları</h3>
          <p style="margin:0 0 12px;font-size:0.86rem;color:var(--ink-secondary)">Sorunun üzerine tıklayarak örnek coğrafi cevabı açın (akıllı tahtada önce öğrencilerin görüşünü alıp sonra cevabı açabilirsiniz).</p>
          ${act.openQuestions
            .map(
              (oq, i) => `
                <details class="open-q-item">
                  <summary><span>${i + 1}. ${oq.question}</span><span style="color:var(--teal);font-size:0.8rem;white-space:nowrap">Cevabı Göster ▾</span></summary>
                  <div class="open-q-answer"><strong>Örnek Çözüm:</strong> ${oq.modelAnswer}</div>
                </details>
              `
            )
            .join('')}
        </div>

        <!-- Activity 4: Official Performance Task + Rubric -->
        <div class="activity-card">
          <span class="activity-badge">MEB Performans Görevi & Analitik Dereceli Puanlama Anahtarı</span>
          <h3>${act.performanceTask.title}</h3>
          <p style="font-size:0.9rem;color:var(--ink-secondary)">${act.performanceTask.description}</p>
          <div class="data-table-wrap" style="margin-top:12px">
            <table class="data-table">
              <thead>
                <tr><th>Ölçüt</th><th>Çok İyi (4 Puan)</th><th>İyi (3 Puan)</th><th>Geliştirilmeli (1–2 Puan)</th></tr>
              </thead>
              <tbody>
                ${act.performanceTask.rubric.map((r) => `<tr><td><strong>${r.criterion}</strong></td><td>${r.excellent}</td><td>${r.good}</td><td>${r.needsWork}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${
          se
            ? `
              <div class="activity-card">
                <span class="activity-badge">Kontrol Listesi / Öz–Akran–Grup Değerlendirme</span>
                <h3>${se.title}</h3>
                <div class="checklist-list">
                  ${se.items
                    .map(
                      (item, i) => `
                        <label class="checklist-item">
                          <input type="checkbox" data-se-chk="${i}" ${uState.checks[i] ? 'checked' : ''} />
                          <span>${item}</span>
                        </label>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
      `;

      const rstBtn = stage.querySelector('#act-reset-match');
      if (rstBtn) {
        rstBtn.addEventListener('click', () => { uState.matched = {}; selectedLeft = null; persist(); draw(); });
      }

      stage.querySelectorAll('[data-mleft]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLeft = Number(btn.dataset.mleft);
          draw();
        });
      });

      stage.querySelectorAll('[data-mright]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (selectedLeft === null) return;
          const rIdx = Number(btn.dataset.mright);
          if (rIdx === selectedLeft) {
            uState.matched[selectedLeft] = true;
            selectedLeft = null;
            persist();
            draw();
          } else {
            btn.classList.add('wrong-flash');
            setTimeout(() => btn.classList.remove('wrong-flash'), 450);
          }
        });
      });

      stage.querySelectorAll('[data-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [idx, val] = btn.dataset.tf.split(':');
          uState.tfPicked[Number(idx)] = val === 'true';
          persist();
          draw();
        });
      });

      stage.querySelectorAll('[data-gq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [qi, numStr] = btn.dataset.gq.split(':');
          const num = Number(numStr);
          uState.grid[qi] = uState.grid[qi] || { picks: [], checked: false };
          const arr = uState.grid[qi].picks;
          const pos = arr.indexOf(num);
          if (pos >= 0) arr.splice(pos, 1);
          else arr.push(num);
          uState.grid[qi].checked = false;
          persist();
          draw();
        });
      });

      stage.querySelectorAll('[data-gcheck]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qi = btn.dataset.gcheck;
          uState.grid[qi] = uState.grid[qi] || { picks: [], checked: false };
          uState.grid[qi].checked = true;
          persist();
          draw();
        });
      });

      stage.querySelectorAll('[data-ws-field]').forEach((ta) => {
        ta.addEventListener('input', () => {
          uState.ws[ta.dataset.wsField] = ta.value;
          persist();
        });
      });

      const wsPrintBtn = stage.querySelector('#btn-print-ws');
      if (wsPrintBtn) wsPrintBtn.addEventListener('click', printWorksheet);

      stage.querySelectorAll('[data-se-chk]').forEach((cb) => {
        cb.addEventListener('change', () => {
          uState.checks[cb.dataset.seChk] = cb.checked;
          persist();
        });
      });
    }
    draw();
  }

  function renderUnitQuiz(stage, unit) {
    const allUnitQs = (window.COG11.MCQ_BANK || []).filter((q) => q.unitId === unit.id);

    function draw() {
      const questions = appState.quizTestNo === 'all' ? allUnitQs : allUnitQs.filter((q) => q.testNo === Number(appState.quizTestNo));
      let answered = 0;
      let correct = 0;
      questions.forEach((q) => {
        if (appState.quizAnswers[q.id] !== undefined) {
          answered++;
          if (appState.quizAnswers[q.id] === q.correct) correct++;
        }
      });

      const testCounts = [1, 2, 3].map((n) => allUnitQs.filter((q) => q.testNo === n).length);
      const testLabel = appState.quizTestNo === 'all' ? `Tümü (${allUnitQs.length} Soru)` : `Test ${appState.quizTestNo} (${questions.length} Soru)`;

      stage.innerHTML = `
        <div class="quiz-test-tabs">
          <button type="button" class="tab-btn ${appState.quizTestNo === 1 ? 'active' : ''}" data-qtest="1">Test 1 (${testCounts[0]} Soru)</button>
          <button type="button" class="tab-btn ${appState.quizTestNo === 2 ? 'active' : ''}" data-qtest="2">Test 2 (${testCounts[1]} Soru)</button>
          <button type="button" class="tab-btn ${appState.quizTestNo === 3 ? 'active' : ''}" data-qtest="3">Test 3 (${testCounts[2]} Soru)</button>
          <button type="button" class="tab-btn ${appState.quizTestNo === 'all' ? 'active' : ''}" data-qtest="all">Tümü (${allUnitQs.length} Soru)</button>
        </div>

        <div class="activity-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0">${unit.number}. Ünite — ${testLabel}</h3>
            <small style="color:var(--ink-muted)">Cevaplanan: <strong>${answered}/${questions.length}</strong> · Doğru: <strong style="color:var(--emerald)">${correct}</strong> · Başarı: <strong>${answered ? Math.round((correct / answered) * 100) : 0}%</strong></small>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="quiz-reset">Bu Testi Sıfırla</button>
            <button type="button" class="btn btn-sm btn-primary" id="quiz-print-pdf">
              <span data-icon="printer"></span> Bu Testi A4 Yazdır
            </button>
          </div>
        </div>

        ${questions
          .map((q, idx) => {
            const pick = appState.quizAnswers[q.id];
            const locked = pick !== undefined;
            return `
              <div class="quiz-q-card">
                <div class="quiz-q-meta">
                  <span>Soru ${idx + 1} / ${questions.length} · <strong>${q.outcome}</strong></span>
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <span class="meta-pill">${q.difficulty}</span>
                    <button type="button" class="btn btn-sm" data-qproj="${idx}">📽 Tahtaya Yansıt</button>
                  </div>
                </div>
                <p class="quiz-stem">${q.stem}</p>
                <div class="quiz-options">
                  ${q.options
                    .map((opt, oi) => {
                      let cls = '';
                      if (locked) {
                        if (oi === q.correct) cls = 'correct';
                        else if (oi === pick) cls = 'wrong';
                      }
                      return `
                        <button type="button" class="quiz-opt ${cls}" data-qopt="${q.id}:${oi}" ${locked ? 'disabled' : ''}>
                          <span class="opt-letter">${LETTERS[oi]}</span>
                          <span>${opt}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                ${locked ? `<div class="quiz-explanation"><strong>Çözüm Açıklaması:</strong> ${q.explanation}</div>` : ''}
              </div>
            `;
          })
          .join('')}
      `;

      window.COG11.hydrateIcons(stage);

      stage.querySelectorAll('[data-qtest]').forEach((btn) => {
        btn.addEventListener('click', () => {
          appState.quizTestNo = btn.dataset.qtest === 'all' ? 'all' : Number(btn.dataset.qtest);
          draw();
        });
      });

      stage.querySelectorAll('[data-qopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [qid, oi] = btn.dataset.qopt.split(':');
          appState.quizAnswers[qid] = Number(oi);
          persist();
          draw();
        });
      });

      stage.querySelectorAll('[data-qproj]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.COG11.openProjector) {
            window.COG11.openProjector(questions, Number(btn.dataset.qproj));
          }
        });
      });

      stage.querySelector('#quiz-reset').addEventListener('click', () => {
        questions.forEach((q) => delete appState.quizAnswers[q.id]);
        persist();
        draw();
      });

      stage.querySelector('#quiz-print-pdf').addEventListener('click', () => {
        const pid = appState.quizTestNo === 'all' ? 'p-u' + unit.number : `p-u${unit.number}-t${appState.quizTestNo}`;
        window.COG11.openPrintWithPreset(pid);
      });
    }
    draw();
  }

  // ==================== LABS HUB ====================
  function renderLabsHub(main) {
    const units = window.COG11.UNITS || [];
    let selectedLabUnit = units[1]; // Start with Web CBS Lab or allow switching

    function draw() {
      main.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">ETKİLEŞİMLİ COĞRAFYA LABORATUVARI</span>
            <h2>7 Ünite · 7 Etkileşimli Harita, CBS ve Analiz Stüdyosu</h2>
            <p>Akıllı tahtada, bilgisayarda ve telefonda doğrudan dokunarak inceleyebileceğiniz etkileşimli uygulamalar.</p>
          </div>
        </div>
        <div class="layer-toggles" style="margin-bottom:18px">
          ${units
            .map(
              (u) => `
                <button type="button" class="layer-chip ${u.id === selectedLabUnit.id ? 'active' : ''}" data-hublab="${u.id}">
                  ${u.number}. ${u.shortTitle}
                </button>
              `
            )
            .join('')}
        </div>
        <div id="labs-hub-stage"></div>
      `;

      const stage = main.querySelector('#labs-hub-stage');
      const fn = window.COG11.LAB_RENDERERS[selectedLabUnit.labId];
      if (fn) fn(stage);

      main.querySelectorAll('[data-hublab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLabUnit = units.find((u) => u.id === btn.dataset.hublab) || units[0];
          draw();
        });
      });
    }
    draw();
  }

  // ==================== GLOSSARY VIEW ====================
  function renderGlossary(main) {
    const units = window.COG11.UNITS || [];
    const bookTerms = (window.COG11.TEXTBOOK_GLOSSARY || []).map((g) => ({
      term: g.term,
      def: g.def,
      unitId: 'book',
      unitNum: null,
      unitTitle: 'Kitap Sözlüğü (s. 266–268)'
    }));
    const unitTerms = units.flatMap((u) =>
      (u.glossary || []).map((g) => ({ ...g, unitNum: u.number, unitTitle: u.shortTitle, unitId: u.id }))
    );
    const seen = new Set();
    const allTerms = [];
    unitTerms.forEach((t) => {
      const k = t.term.toLocaleLowerCase('tr-TR');
      if (!seen.has(k)) {
        seen.add(k);
        allTerms.push(t);
      }
    });
    bookTerms.forEach((t) => {
      const k = t.term.toLocaleLowerCase('tr-TR');
      if (!seen.has(k)) {
        seen.add(k);
        allTerms.push(t);
      }
    });

    let filterText = '';
    let filterUnit = 'all';

    function draw() {
      const q = filterText.trim().toLocaleLowerCase('tr-TR');
      const sourceList = filterUnit === 'book' ? bookTerms : allTerms;
      const list = sourceList.filter((t) => {
        if (filterUnit !== 'all' && filterUnit !== 'book' && t.unitId !== filterUnit) return false;
        if (!q) return true;
        return t.term.toLocaleLowerCase('tr-TR').includes(q) || t.def.toLocaleLowerCase('tr-TR').includes(q);
      });

      main.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">TEMEL KAVRAMLAR ARŞİVİ</span>
            <h2>11. Sınıf Coğrafya Kavram Sözlüğü (${allTerms.length} Kavram)</h2>
            <p>MEB Türkiye Yüzyılı Maarif Modeli ünite kavramları ve ders kitabı sözlüğü (s. 266–268, ${bookTerms.length} kavram).</p>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">
          <input id="gloss-search" type="search" value="${filterText}" placeholder="Kavram ara (ör. Mavi Vatan, Bor, Gezegen Sınırı)..." style="flex:1;min-width:220px;padding:10px 14px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface)" />
          <select id="gloss-unit" style="padding:10px 14px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface)">
            <option value="all" ${filterUnit === 'all' ? 'selected' : ''}>Tüm Kavramlar (${allTerms.length})</option>
            <option value="book" ${filterUnit === 'book' ? 'selected' : ''}>Kitap Sözlüğü (s. 266–268)</option>
            ${units.map((u) => `<option value="${u.id}" ${filterUnit === u.id ? 'selected' : ''}>${u.number}. ${u.shortTitle}</option>`).join('')}
          </select>
        </div>

        <div class="glossary-grid">
          ${list
            .map(
              (t) => `
                <div class="glossary-card">
                  <strong>${t.term}</strong>
                  <p>${t.def}</p>
                  <small>${t.unitId === 'book' ? 'Kitap Sözlüğü · s. 266–268' : `${t.unitNum}. Ünite · ${t.unitTitle}`}</small>
                </div>
              `
            )
            .join('')}
        </div>
      `;

      const inp = main.querySelector('#gloss-search');
      inp.addEventListener('input', () => {
        filterText = inp.value;
        draw();
        const nextInp = main.querySelector('#gloss-search');
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
        }
      });

      main.querySelector('#gloss-unit').addEventListener('change', (e) => {
        filterUnit = e.target.value;
        draw();
      });
    }
    draw();
  }

  // ==================== GLOBAL SEARCH ====================
  function setupSearch() {
    const input = document.getElementById('global-search');
    const dropdown = document.getElementById('search-results');
    if (!input || !dropdown) return;

    const units = window.COG11.UNITS || [];
    const index = [];
    const seenTerms = new Set();
    units.forEach((u) => {
      index.push({ type: 'Ünite', title: `${u.number}. Ünite: ${u.title}`, sub: u.pages, view: 'unit', unitId: u.id, tab: 'lesson', tidx: 0 });
      u.topics.forEach((t, ti) => {
        index.push({ type: t.code, title: t.title, sub: `${u.number}. Ünite · ${t.pages}`, view: 'unit', unitId: u.id, tab: 'lesson', tidx: ti });
      });
      (u.glossary || []).forEach((g) => {
        seenTerms.add(g.term.toLocaleLowerCase('tr-TR'));
        index.push({ type: 'Kavram', title: g.term, sub: g.def.slice(0, 75) + '...', view: 'glossary' });
      });
    });
    (window.COG11.TEXTBOOK_GLOSSARY || []).forEach((g) => {
      const k = g.term.toLocaleLowerCase('tr-TR');
      if (!seenTerms.has(k)) {
        seenTerms.add(k);
        index.push({ type: 'Kitap Sözlüğü', title: g.term, sub: g.def.slice(0, 75) + '...', view: 'glossary' });
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLocaleLowerCase('tr-TR');
      if (q.length < 2) {
        dropdown.classList.add('hidden');
        return;
      }
      const matches = index
        .filter((it) => it.title.toLocaleLowerCase('tr-TR').includes(q) || it.sub.toLocaleLowerCase('tr-TR').includes(q) || it.type.toLocaleLowerCase('tr-TR').includes(q))
        .slice(0, 8);

      if (!matches.length) {
        dropdown.innerHTML = '<div style="padding:10px;font-size:0.84rem;color:var(--ink-muted)">Sonuç bulunamadı.</div>';
      } else {
        dropdown.innerHTML = matches
          .map(
            (m, i) => `
              <button type="button" class="search-result-item" data-sidx="${i}">
                <strong>${m.title}</strong>
                <small>${m.type} · ${m.sub}</small>
              </button>
            `
          )
          .join('');
        dropdown.querySelectorAll('[data-sidx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const m = matches[Number(btn.dataset.sidx)];
            appState.view = m.view;
            if (m.unitId) {
              appState.unitId = m.unitId;
              appState.unitTab = m.tab || 'lesson';
              appState.topicIndex = m.tidx || 0;
            }
            dropdown.classList.add('hidden');
            input.value = '';
            renderAll();
          });
        });
      }
      dropdown.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) dropdown.classList.add('hidden');
    });
  }

  function renderAll() {
    renderSidebar();
    const main = document.getElementById('main-content');
    if (!main) return;

    if (appState.view === 'home') renderHome(main);
    else if (appState.view === 'unit') renderUnit(main);
    else if (appState.view === 'labs-hub') renderLabsHub(main);
    else if (appState.view === 'exams-hub') window.COG11.renderPrintCenter(main);
    else if (appState.view === 'mock-exams' && window.COG11.renderMockExams) window.COG11.renderMockExams(main);
    else if (appState.view === 'glossary') renderGlossary(main);
    else if (appState.view === 'book') window.COG11.renderBook(main, appState);

    window.COG11.hydrateIcons(document);
  }

  window.COG11.navigate = function (view) {
    appState.view = view;
    closeMobileSidebar();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.COG11.rerender = function () { renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.COG11.openUnitTab = function (num, tab, topicIndex) {
    const u = (window.COG11.UNITS || []).find((x) => x.number === num);
    if (!u) return;
    const rawIdx = Math.max(0, Math.min(u.topics.length - 1, Number(topicIndex) || 0));
    const targetTopic = u.topics[rawIdx];
    if (targetTopic && !targetTopic.in2Hour && appState.track === 2) {
      appState.track = 4;
      applyDisplayModes();
      persist();
    }
    const visibleTopics = u.topics.filter((t) => appState.track === 4 || t.in2Hour);
    const visIdx = targetTopic ? Math.max(0, visibleTopics.findIndex((t) => t.id === targetTopic.id)) : 0;

    appState.view = 'unit';
    appState.unitId = u.id;
    appState.unitTab = tab === 'quiz' ? 'quiz' : tab === 'activities' ? 'activities' : tab === 'lab' ? 'lab' : 'lesson';
    appState.topicIndex = visIdx;
    closeMobileSidebar();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function boot() {
    loadPersisted();
    applyDisplayModes();
    window.COG11.hydrateIcons(document);
    window.COG11.initWhiteboard();
    setupSearch();

    // Primary nav
    document.querySelectorAll('#primary-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.view = btn.dataset.view;
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Topbar actions
    document.getElementById('btn-home').addEventListener('click', () => window.COG11.navigate('home'));
    document.getElementById('btn-print-hub').addEventListener('click', () => window.COG11.navigate('exams-hub'));

    document.getElementById('btn-menu-toggle').addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('sidebar-backdrop');
      const isOpen = sb.classList.toggle('open');
      bd.classList.toggle('hidden', !isOpen);
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    document.querySelectorAll('.track-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.track = Number(btn.dataset.track);
        appState.topicIndex = 0;
        persist();
        applyDisplayModes();
        renderAll();
      });
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      appState.darkMode = !appState.darkMode;
      persist();
      applyDisplayModes();
    });

    document.getElementById('btn-smartboard-mode').addEventListener('click', () => {
      appState.smartboardMode = !appState.smartboardMode;
      appState.fontScale = appState.smartboardMode ? 20 : 16;
      persist();
      applyDisplayModes();
    });

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    // Smartboard quick dock
    document.getElementById('dock-font-up').addEventListener('click', () => {
      appState.fontScale = Math.min(26, appState.fontScale + 2);
      applyDisplayModes();
    });
    document.getElementById('dock-font-down').addEventListener('click', () => {
      appState.fontScale = Math.max(14, appState.fontScale - 2);
      applyDisplayModes();
    });
    document.getElementById('dock-top').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // PWA Service Worker & Native Install Prompt (Mobile & Desktop)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
    });

    const installBtn = document.getElementById('btn-install-pwa');
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice.catch(() => {});
          deferredPrompt = null;
          return;
        }
        alert(
          'Masaüstü / Ana Ekran İkonu Kurulumu:\n\n' +
          '• Android (Chrome): Sağ üst menü (⋮) → "Ana ekrana ekle / Uygulamayı yükle"\n' +
          '• iPhone / iPad (Safari): Alt Paylaş simgesi → "Ana Ekrana Ekle"\n' +
          '• Bilgisayar (Chrome / Edge): Adres çubuğundaki "Yükle" simgesi veya klasördeki windows-masaustu-ikonu-kur.bat\n' +
          '• MEB Pardus Akıllı Tahta: Klasördeki pardus-masaustu-ikonu-kur.sh dosyasını çalıştırın.'
        );
      });
    }

    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
