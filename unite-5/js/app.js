(() => {
  'use strict';

  const DATA = window.U5_DATA;
  const STORAGE_KEYS = {
    school: 'u5_school_name',
    teacher: 'u5_teacher_name',
    theme: 'u5_theme',
    smartboard: 'u5_smartboard',
    fontScale: 'u5_font_scale'
  };

  const DEFAULTS = {
    school: 'Habibullah Üstün Kız AİHL',
    teacher: 'Coğrafya Öğretmeni - Salih Gökmen'
  };

  const ROUTES = [
    { id: 'overview', label: 'Ünite Giriş & Başlarken', short: 'Giriş' },
    { id: 'sec51', label: '5.1. Tarımsal Faaliyetler ve Gıda Güvencesi', short: '5.1 Tarım' },
    { id: 'sec52', label: '5.2. Tarım Uygulamalarında Sürdürülebilirlik', short: '5.2 Sürdürülebilirlik' },
    { id: 'sec53', label: '5.3. Stratejik ve Kritik Madenler', short: '5.3 Madenler' },
    { id: 'sec54', label: '5.4. Enerji Kaynakları', short: '5.4 Enerji' },
    { id: 'sec55', label: '5.5. Sanayileşmenin Mekânsal Etkileri', short: '5.5 Sanayi' },
    { id: 'eval', label: 'Ölçme ve Değerlendirme (33 Soru)', short: '33 Soru' },
    { id: 'tests', label: 'Konu Tarama Testleri (50 Soru)', short: 'Tarama Testleri' },
    { id: 'reinforce', label: 'Konu Pekiştirme & Hap Bilgiler', short: 'Pekiştirme' }
  ];

  const state = {
    route: 'overview',
    subtab: null,
    history: [],
    cropGroup: 'Tümü',
    mineralFilter: 'Tümü',
    activeTestId: 'test-51',
    quizAnswers: {},
    tfAnswers: {},
    allAnswersOpen: false,
    zoomScale: 1,
    fontScale: Number(localStorage.getItem(STORAGE_KEYS.fontScale)) || 1
  };

  /* ---------- Helpers ---------- */
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const trLower = (s) => String(s ?? '').toLocaleLowerCase('tr-TR');

  const nl2br = (s) => esc(s).replace(/\n/g, '<br>');

  function cardWrap({ id = '', kicker = '', title = '', meta = [], body = '' }) {
    const metaHtml = meta.length
      ? `<div class="card-meta">${meta.map((m) => `<span class="meta-chip">${esc(m)}</span>`).join('')}</div>`
      : '';
    return `
      <section class="card" ${id ? `id="${esc(id)}"` : ''} data-zoomable="card" data-zoom-title="${esc(title || kicker)}">
        <div class="card-header">
          <div class="card-title-group">
            ${kicker ? `<span class="card-kicker">${esc(kicker)}</span>` : ''}
            ${title ? `<h2 class="card-title">${esc(title)}</h2>` : ''}
            ${metaHtml}
          </div>
          <div class="card-actions">
            <button type="button" class="card-tool-btn" data-action="zoom-card" title="Büyüt">🔍 Büyüt</button>
            <button type="button" class="card-tool-btn" data-action="fs-card" title="Tam Ekran Sunum">⛶ Tam Ekran</button>
          </div>
        </div>
        <div class="card-body">${body}</div>
        <button type="button" class="zoom-handle" title="Tutup çekerek veya tıklayarak büyüt" aria-label="Büyütmek için sürükleyin veya tıklayın">⤢</button>
      </section>
    `;
  }

  function figureHtml(src, caption, dark = false) {
    return `
      <figure class="figure-box" data-zoomable="image" data-zoom-src="${esc(src)}" data-zoom-title="${esc(caption)}">
        <div class="figure-img-wrap ${dark ? 'dark-media' : ''}">
          <img src="${esc(src)}" alt="${esc(caption)}" loading="lazy" />
        </div>
        <figcaption class="figure-caption">
          <span>${esc(caption)}</span>
          <span class="figure-badge">🔍 Büyüt / ⛶</span>
        </figcaption>
      </figure>
    `;
  }

  function qaItemHtml(question, answer, badge = '') {
    return `
      <div class="qa-block">
        <div class="qa-q-row">
          <div class="qa-question">${badge ? `<span class="meta-chip" style="margin-right:6px">${esc(badge)}</span>` : ''}${esc(question)}</div>
          <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Cevabı Göster</button>
        </div>
        <div class="qa-answer hidden">
          <div class="qa-answer-label">Örnek Cevap / Çözüm</div>
          <div>${nl2br(answer)}</div>
        </div>
      </div>
    `;
  }

  function tableHtml(headers, rows) {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function hapBoxHtml(items, title = 'Hap Bilgiler — Sınav ve Akılda Kalıcılık Özeti') {
    return cardWrap({
      kicker: 'HIZLI ÖZET',
      title,
      body: `
        <div class="hap-box">
          <ul class="hap-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        </div>
      `
    });
  }

  function selfEvalTableHtml(items, scale = ['Her Zaman (3)', 'Bazen (2)', 'Hiçbir Zaman (1)'], namePrefix = 'se') {
    return `
      <div class="table-wrap">
        <table class="data-table eval-radio-table">
          <thead>
            <tr>
              <th>Değerlendirme Ölçütleri</th>
              ${scale.map((s) => `<th>${esc(s)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${items
              .map(
                (it, idx) => `
              <tr>
                <td><strong>${idx + 1}.</strong> ${esc(it)}</td>
                ${scale
                  .map(
                    (_, sIdx) =>
                      `<td><input type="radio" name="${esc(namePrefix)}-${idx}" value="${sIdx}" aria-label="${esc(scale[sIdx])}" /></td>`
                  )
                  .join('')}
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ---------- View Renderers ---------- */
  function renderOverview() {
    const d = DATA.overview;
    const hero = `
      <section class="hero-banner">
        <div>
          <div class="hero-kicker">11. SINIF COĞRAFYA · 5. ÜNİTE (${esc(d.pages)})</div>
          <h1>${esc(d.title)}</h1>
          <p class="hero-lead">${esc(d.heroLead)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn-primary" data-jump="sec51">5.1’den Başla →</button>
            <button type="button" class="btn-secondary" data-jump="eval">33 Değerlendirme Sorusu</button>
            <button type="button" class="btn-secondary" data-jump="tests">Konu Tarama Testleri</button>
          </div>
        </div>
        <div class="hero-visual">
          ${figureHtml(d.heroImage, '5. Ünite Kapak Görseli — Tarım, Madencilik, Enerji ve Sanayi (s. 111)')}
        </div>
      </section>
    `;

    const objectivesCard = cardWrap({
      id: 'ov-amaclar',
      kicker: 'ÜNİTE KAPAĞI · s. 110',
      title: 'Bu Ünitede Amaçlananlar ve Sizden İstenenler',
      body: `
        <div class="media-grid">
          <div class="info-box" style="margin:0">
            <div class="info-box-title">Bu Ünitede Amaçlanmaktadır</div>
            <ul style="margin:6px 0 0;padding-left:18px">${d.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
          </div>
          <div class="info-box" style="margin:0;border-left-color:var(--accent)">
            <div class="info-box-title" style="color:var(--accent)">Ünitede Sizden İstenmektedir</div>
            <ul style="margin:6px 0 0;padding-left:18px">${d.expectations.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
          </div>
        </div>
      `
    });

    const dirCard = cardWrap({
      id: 'ov-bolumler',
      kicker: 'ÜNİTE HARİTASI',
      title: 'Ana Ünite Bölümleri ve Modüller',
      body: `
        <div class="unit-cards-grid">
          ${d.sectionsDirectory
            .map(
              (s) => `
            <button type="button" class="unit-nav-card" data-jump="${esc(s.route)}">
              <div class="unc-top">
                <span class="unc-code">${esc(s.code)}</span>
                <span class="meta-chip">${esc(s.pages)}</span>
              </div>
              <div class="unc-title">${esc(s.title)}</div>
              <div class="unc-desc">${esc(s.desc)}</div>
            </button>
          `
            )
            .join('')}
        </div>
      `
    });

    const conceptsCard = cardWrap({
      id: 'ov-kavramlar',
      kicker: 'ANAHTAR KAVRAMLAR · s. 111',
      title: '5. Ünite Anahtar Kavramları (17 Kavram)',
      body: `
        <div class="concept-grid">
          ${d.keyConcepts.map((c) => `<div class="concept-card"><strong>${esc(c.term)}</strong><span>${esc(c.def)}</span></div>`).join('')}
        </div>
      `
    });

    const baslarkenCard = cardWrap({
      id: 'ov-baslarken',
      kicker: `BAŞLARKEN · ${d.baslarken.page}`,
      title: 'Ekonomide Sürdürülebilirlik Zihin Haritası ve Sorular',
      body: `
        <p>${esc(d.baslarken.intro)}</p>
        <div class="qa-block">
          <div class="qa-q-row">
            <div class="qa-question">2–3. Adım: "Ekonomide Sürdürülebilirlik" 6 Kutulu Zihin Haritası Örnek Dalları</div>
            <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Cevabı Göster</button>
          </div>
          <div class="qa-answer hidden">
            <div class="qa-answer-label">Örnek Zihin Haritası Dalları</div>
            <div class="concept-grid" style="margin-top:8px">
              ${d.baslarken.mindMapNodes.map((n, i) => `<div class="concept-card"><strong>Dal ${i + 1}</strong><span>${esc(n)}</span></div>`).join('')}
            </div>
          </div>
        </div>
        ${d.baslarken.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
      `
    });

    const kb = d.konuyaBaslarken;
    const kbCard = cardWrap({
      id: 'ov-konuya-baslarken',
      kicker: `KONUYA BAŞLARKEN · ${kb.page}`,
      title: kb.title,
      body: `
        <div class="media-grid">
          <div class="prose">${kb.paragraphs.slice(0, 3).map((p) => `<p>${p}</p>`).join('')}</div>
          <div>${figureHtml(kb.image, kb.imageCaption)}</div>
        </div>
        <div class="prose" style="margin-top:10px">${kb.paragraphs.slice(3).map((p) => `<p>${p}</p>`).join('')}</div>
        ${qaItemHtml(kb.question.q, kb.question.a, 'Tartışma Sorusu')}
      `
    });

    return `${hero}<div class="content-stack">${objectivesCard}${dirCard}${conceptsCard}${baslarkenCard}${kbCard}${hapBoxHtml(d.hapBilgiler)}</div>`;
  }

  function renderSec51(subtab) {
    const d = DATA.sec51;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 's51-konu') {
      content = [
        cardWrap({
          id: 's51-giris',
          kicker: '5.1 KONU ANLATIMI · s. 114',
          title: 'Tarımsal Faaliyetler ve Önemi',
          body: `<div class="prose">${d.introParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>`
        }),
        cardWrap({
          id: 's51-uyg1',
          kicker: `UYGULAMA · ${d.uygulama1.page}`,
          title: d.uygulama1.title,
          body: `
            <div class="concept-grid" style="margin-bottom:14px">
              ${d.uygulama1.definitions.map((def) => `<div class="concept-card"><strong>${esc(def.term)}</strong><span>${esc(def.text)}</span></div>`).join('')}
            </div>
            ${d.uygulama1.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's51-bilgi-kutusu',
          kicker: `BİLGİ KUTUSU · ${d.bilgiKutusu.page}`,
          title: d.bilgiKutusu.title,
          body: `<div class="info-box"><p style="margin:0">${esc(d.bilgiKutusu.text)}</p></div>`
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's51-etk1') {
      const haz = d.gelecekDerseHazirlik;
      const e1 = d.etkinlik1;
      content = [
        cardWrap({
          id: 's51-hazirlik',
          kicker: `GELECEK DERSE HAZIRLIK · ${haz.page}`,
          title: haz.title,
          body: `
            <div class="prose"><ol>${haz.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
            ${haz.questions.map((q, i) => qaItemHtml(q.q, q.a, `Hazırlık ${i + 1}`)).join('')}
          `
        }),
        cardWrap({
          id: 's51-etkinlik1',
          kicker: `1. ETKİNLİK · ${e1.page}`,
          title: e1.title,
          meta: e1.meta,
          body: `
            <p><strong>1. Adım:</strong> Derse hazırlık kapsamında topladığınız bilgileri çözümlemek için yukarıdaki dört temel sorunun cevaplarını tablo hâlinde değerlendiriniz.</p>
            ${qaItemHtml(e1.step2.q, e1.step2.a, '2. Adım')}
            <div class="info-box">
              <div class="info-box-title">3. Adım &amp; Öz Değerlendirme Soruları</div>
              <p>Elde ettiğiniz sonuçları sınıf arkadaşlarınızla paylaşınız ve aşağıdaki soruları yanıtlayınız:</p>
              <ul>${e1.selfEval.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's51-etk2') {
      const e2 = d.etkinlik2;
      content = [
        cardWrap({
          id: 's51-etkinlik2',
          kicker: `2. ETKİNLİK · ${e2.page}`,
          title: e2.title,
          meta: e2.meta,
          body: `
            <div class="info-box">
              <div class="info-box-title">Tartışma Önermesi</div>
              <p style="font-size:1.05rem;font-weight:700;margin:0">${esc(e2.statement)}</p>
            </div>
            <div class="prose"><ul>${e2.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div class="media-grid">
              <div class="concept-card">
                <strong>Dünya Verileri (BM)</strong>
                <div class="prose" style="margin-top:6px">${e2.worldText.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
              </div>
              <div class="concept-card">
                <strong>Türkiye Verileri (TÜİK)</strong>
                <div class="prose" style="margin-top:6px">${e2.turkeyText.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
              </div>
            </div>
            <div class="media-grid cols-1" style="margin-top:14px">
              ${figureHtml(e2.figures[0].src, e2.figures[0].caption)}
            </div>
            <div class="media-grid">
              ${figureHtml(e2.figures[1].src, e2.figures[1].caption)}
              ${figureHtml(e2.figures[2].src, e2.figures[2].caption)}
            </div>
            ${e2.debateAnswers.map((a) => qaItemHtml(a.q, a.a, 'Görüş Özeti')).join('')}
          `
        }),
        cardWrap({
          id: 's51-etk2-ozdeg',
          kicker: 'ÖZ DEĞERLENDİRME FORMU · s. 120',
          title: '2. Etkinlik Öz Değerlendirme Formu',
          body: selfEvalTableHtml(e2.selfEvalItems, ['Her Zaman (3)', 'Bazen (2)', 'Hiçbir Zaman (1)'], 'e512')
        })
      ].join('');
    } else if (active === 's51-konum-israf') {
      const tk = d.turkiyeKonum;
      const gi = d.gidaIsrafi;
      const cy = d.calismaYapragi51;
      content = [
        cardWrap({
          id: 's51-tr-konum',
          kicker: `COĞRAFİ KONUM · ${tk.page}`,
          title: tk.title,
          body: `
            <div class="media-grid">
              <div>${figureHtml(tk.image, tk.imageCaption)}</div>
              <div class="prose">${tk.paragraphs.slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            </div>
            <div class="prose" style="margin-top:10px"><p>${esc(tk.paragraphs[2])}</p></div>
            <div class="info-box">
              <div class="info-box-title">Gıda Güvencesi ve Tedarik Zinciri İçin Alınabilecek Önlemler</div>
              <ul>${tk.measures.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
            </div>
          `
        }),
        cardWrap({
          id: 's51-gida-israfi',
          kicker: `UYGULAMA · ${gi.page}`,
          title: gi.title,
          body: `
            <div class="media-grid cols-1">${figureHtml(gi.image, gi.imageCaption)}</div>
            ${tableHtml(gi.tableHeaders, gi.tableRows)}
            <div class="prose" style="margin-top:12px">${gi.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            ${gi.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's51-calisma-yapragi',
          kicker: `ÇALIŞMA YAPRAĞI · ${cy.page}`,
          title: cy.title,
          body: cy.questions.map((q) => qaItemHtml(q.q, q.a)).join('')
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's51-tr-ekonomi') {
      const tt = d.turkiyeTarim;
      const groups = ['Tümü', 'Tahıllar', 'Baklagiller', 'Endüstri Bitkileri', 'Meyveler ve Zeytin', 'Sebzeler'];
      const filtered = state.cropGroup === 'Tümü' ? tt.crops : tt.crops.filter((c) => c.group === state.cropGroup);
      content = [
        cardWrap({
          id: 's51-tr-makro',
          kicker: `TÜRKİYE TARIMI · ${tt.page}`,
          title: tt.title,
          body: `
            <div class="prose">${tt.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            <div class="media-grid">
              ${tt.macroCharts
                .map(
                  (c) => `
                <div>
                  ${figureHtml(c.src, c.caption)}
                  <div class="info-box" style="margin-top:8px"><small>${esc(c.note)}</small></div>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="info-box">
              <div class="info-box-title">Bitkisel Üretimde Sürdürülebilirlik (s. 126)</div>
              <p style="margin:0">${esc(tt.bitkiselIntro)}</p>
            </div>
          `
        }),
        `<div class="card" style="padding:14px 18px">
          <div style="font-weight:800;margin-bottom:6px">Bitkisel Ürün Grubu Filtresi (Harita 5.1–5.13 &amp; Grafik 5.3–5.15)</div>
          <div class="filter-pills">
            ${groups
              .map(
                (g) => `<button type="button" class="filter-pill ${state.cropGroup === g ? 'active' : ''}" data-crop-group="${esc(g)}">${esc(g)}</button>`
              )
              .join('')}
          </div>
        </div>`,
        ...filtered.map((crop) =>
          cardWrap({
            id: `crop-${trLower(crop.name).replace(/[^a-z0-9]+/g, '-')}`,
            kicker: `${crop.group.toUpperCase()} · ${crop.page}`,
            title: crop.name,
            body: `
              <div class="prose"><p>${esc(crop.text)}</p></div>
              ${
                crop.map && crop.chart
                  ? `<div class="media-grid">${figureHtml(crop.map, crop.mapCap)}${figureHtml(crop.chart, crop.chartCap)}</div>`
                  : crop.map
                  ? `<div class="media-grid cols-1">${figureHtml(crop.map, crop.mapCap)}</div>`
                  : ''
              }
            `
          })
        ),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's51-hayvan') {
      const hy = d.hayvansalUretim;
      const u133 = hy.uygulama133;
      content = [
        cardWrap({
          id: 's51-hayvan-giris',
          kicker: `HAYVANSAL ÜRETİM · ${hy.page}`,
          title: 'Hayvansal Üretim ve Sürdürülebilir Hayvancılık',
          body: `<div class="prose">${hy.introParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>`
        }),
        ...hy.branches.map((br) =>
          cardWrap({
            id: `hayvan-${trLower(br.name).replace(/[^a-z0-9]+/g, '-')}`,
            kicker: `HAYVANCILIK & SU ÜRÜNLERİ · ${br.page}`,
            title: br.name,
            body: `
              <div class="media-grid">
                <div class="prose"><p>${esc(br.text)}</p></div>
                <div>${figureHtml(br.map, br.mapCap)}</div>
              </div>
            `
          })
        ),
        cardWrap({
          id: 's51-uyg-133',
          kicker: `UYGULAMA · ${u133.page}`,
          title: u133.title,
          body: `
            <div class="prose"><p>${esc(u133.text)}</p></div>
            <div class="media-grid">
              ${u133.charts.map((c) => figureHtml(c.src, c.caption)).join('')}
            </div>
            ${qaItemHtml(u133.question.q, u133.question.a, 'Grafik Yorumu')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">BÖLÜM ${esc(d.code)} · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderSec52(subtab) {
    const d = DATA.sec52;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 's52-konu') {
      const g53 = d.gorsel53;
      content = [
        cardWrap({
          id: 's52-giris',
          kicker: '5.2 KONU ANLATIMI · s. 122',
          title: 'Sürdürülebilir Tarım ve Tarım 4.0',
          body: `
            <div class="prose">${d.introParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
            <div class="media-grid cols-1">${figureHtml(d.gorsel52.src, d.gorsel52.caption)}</div>
            <div class="timeline-row">
              ${d.gorsel52.stages
                .map(
                  (st, i) => `
                <div class="timeline-step">
                  <div class="timeline-head" style="background:${['#6b8e23', '#1d758c', '#c87f17', '#a62c39'][i]}">${esc(st.name)}<br><small>${esc(st.period)}</small></div>
                  <div class="timeline-body"><ul style="margin:0;padding-left:16px">${st.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
                </div>
              `
                )
                .join('')}
            </div>
          `
        }),
        cardWrap({
          id: 's52-olcutler',
          kicker: `GÖRSEL 5.3 · ${g53.page}`,
          title: `${g53.title} ve Gıda Üretme Kabiliyeti`,
          body: `
            <div class="prose"><p>${d.criteriaParagraph}</p></div>
            <div class="criteria-3col">
              <div class="criteria-col" style="border-top:4px solid #0f4c5c">
                <h4>Ekonomik Ölçütler</h4>
                <ul>${g53.ekonomik.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="criteria-col" style="border-top:4px solid #c45d23">
                <h4>Sosyal Ölçütler</h4>
                <ul>${g53.sosyal.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="criteria-col" style="border-top:4px solid #1f6f4a">
                <h4>Çevresel Ölçütler</h4>
                <ul>${g53.cevresel.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
            </div>
            ${d.uygulama123.questions.map((q) => qaItemHtml(q.q, q.a, 'Uygulama (s. 123)')).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's52-etk1') {
      const e1 = d.etkinlik1;
      content = [
        cardWrap({
          id: 's52-etkinlik1',
          kicker: `1. ETKİNLİK · ${e1.page}`,
          title: e1.title,
          meta: e1.meta,
          body: `
            <div class="media-grid">
              <div class="concept-card">
                <strong>Organik Tarım</strong>
                <div class="prose" style="margin-top:6px">${e1.organikParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
              </div>
              <div class="concept-card">
                <strong>İyi Tarım Uygulamaları (İTU)</strong>
                <div class="prose" style="margin-top:6px">${e1.iyiTarimParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
              </div>
            </div>
            <div class="media-grid" style="margin-top:14px">
              <div>${figureHtml(e1.chart.src, e1.chart.caption)}</div>
              <div>
                <h3 style="margin:0 0 8px;font-size:1rem">${esc(e1.ituTable.title)}</h3>
                ${tableHtml(e1.ituTable.headers, e1.ituTable.rows)}
              </div>
            </div>
            ${e1.stepsQA.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's52-etk1-ozdeg',
          kicker: 'ÖZ DEĞERLENDİRME FORMU · s. 125',
          title: '1. Etkinlik Öz Değerlendirme Formu',
          body: selfEvalTableHtml(e1.selfEvalItems, ['Evet', 'Kısmen', 'Hayır'], 'e521')
        })
      ].join('');
    } else if (active === 's52-etk2') {
      const sh = d.etkinlik2SixHats;
      content = [
        cardWrap({
          id: 's52-alti-sapka-ornekler',
          kicker: `2. ETKİNLİK · ${sh.page}`,
          title: sh.title,
          meta: sh.meta,
          body: `
            <div class="prose"><ul>${sh.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div class="media-grid cols-3" style="margin-top:14px">
              ${sh.cases
                .map(
                  (c) => `
                <div class="concept-card" style="display:flex;flex-direction:column;gap:10px">
                  ${figureHtml(c.image, c.name)}
                  <strong>${esc(c.name)}</strong>
                  <span style="line-height:1.55">${esc(c.text)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          `
        }),
        cardWrap({
          id: 's52-alti-sapka-gruplar',
          kicker: 'ALTI ŞAPKA DÜŞÜNME TEKNİĞİ · s. 135',
          title: 'Beyaz, Kırmızı, Siyah, Sarı, Yeşil ve Mavi Şapka Grupları',
          body: `
            <div class="hats-grid">
              ${sh.hats
                .map(
                  (h) => `
                <div class="hat-card" style="--hat-color:${esc(h.color)}">
                  <div class="hat-header">
                    <span class="hat-dot" aria-hidden="true"></span>
                    <strong>${esc(h.name)}</strong>
                  </div>
                  ${qaItemHtml(h.question, h.answer)}
                </div>
              `
                )
                .join('')}
            </div>
            <div style="margin-top:16px">
              <h3 style="margin:0 0 8px;font-size:1.05rem">Etkinlik Değerlendirme Soruları</h3>
              ${sh.evaluationQA.map((q) => qaItemHtml(q.q, q.a)).join('')}
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's52-uygulama') {
      const u = d.uygulama136;
      content = [
        cardWrap({
          id: 's52-agrivoltaik-hidroponik',
          kicker: `UYGULAMA · ${u.page}`,
          title: u.title,
          body: `
            <div class="media-grid">
              <div>
                ${figureHtml(u.agrivoltaik.image, u.agrivoltaik.name)}
                <h3 style="margin:12px 0 6px">${esc(u.agrivoltaik.name)}</h3>
                <div class="prose"><p>${esc(u.agrivoltaik.text)}</p></div>
              </div>
              <div>
                ${figureHtml(u.hidroponik.image, u.hidroponik.name)}
                <h3 style="margin:12px 0 6px">${esc(u.hidroponik.name)}</h3>
                <div class="prose"><p>${esc(u.hidroponik.text)}</p></div>
              </div>
            </div>
            <div style="margin-top:16px">
              ${u.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">BÖLÜM ${esc(d.code)} · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
        <button type="button" class="btn-secondary" data-jump="sec51" data-subtab="s51-tr-ekonomi">Türkiye Tarım Ürünleri (s. 126–133) →</button>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderSec53(subtab) {
    const d = DATA.sec53;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 's53-konu') {
      const bk = d.bilgiKutusu;
      content = [
        cardWrap({
          id: 's53-giris',
          kicker: '5.3 KONU ANLATIMI · s. 138',
          title: 'Stratejik ve Kritik Maden Kavramı',
          body: `
            <div class="prose">${d.introParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
            <div class="info-box">
              <div class="info-box-title">${esc(bk.title)} (${esc(bk.page)})</div>
              <p style="margin:0 0 8px">${esc(bk.intro)}</p>
              <div class="concept-grid">
                ${bk.items.map((it) => `<div class="concept-card"><strong>${esc(it.term)}</strong><span>${esc(it.def)}</span></div>`).join('')}
              </div>
            </div>
            <div class="media-grid cols-1" style="margin-top:14px">
              ${figureHtml(d.harita519.src, d.harita519.caption)}
            </div>
          `
        }),
        cardWrap({
          id: 's53-siniflandirma',
          kicker: `SINIFLANDIRMA ŞEMASI · ${d.classification.page}`,
          title: 'Stratejik, Kritik ve Hem Stratejik Hem Kritik Madenler',
          body: `
            <div class="media-grid">
              <div>${figureHtml(d.classification.image, d.classification.caption, true)}</div>
              <div style="display:flex;flex-direction:column;gap:12px">
                ${d.classification.groups
                  .map(
                    (g) => `
                  <div class="concept-card">
                    <strong>${esc(g.title)}</strong>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
                      ${g.items.map((m) => `<span class="meta-chip">${esc(m)}</span>`).join('')}
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's53-madenler') {
      const filters = ['Tümü', 'Bor', 'Kobalt', 'Krom', 'Molibden', 'Titanyum', 'Nikel', 'Niyobyum', 'Boksit (Alüminyum)', 'Çinko', 'Demir', 'Manganez'];
      const list = state.mineralFilter === 'Tümü' ? d.minerals : d.minerals.filter((m) => m.name === state.mineralFilter);
      content = [
        `<div class="card" style="padding:14px 18px">
          <div style="font-weight:800;margin-bottom:6px">11 Maden Hızlı Seçici (Görsel 5.5–5.15 &amp; Grafik 5.16–5.26 · s. 140–143)</div>
          <div class="filter-pills">
            ${filters
              .map(
                (f) => `<button type="button" class="filter-pill ${state.mineralFilter === f ? 'active' : ''}" data-mineral-filter="${esc(f)}">${esc(f)}</button>`
              )
              .join('')}
          </div>
        </div>`,
        ...list.map((m) =>
          cardWrap({
            id: `maden-${trLower(m.name).replace(/[^a-z0-9]+/g, '-')}`,
            kicker: `${m.category.toUpperCase()} · ${m.page}`,
            title: `${m.name} Madeni — Kullanım Alanları, Rezerv Dağılımı ve Türkiye Yatakları`,
            body: `
              <div class="prose"><p>${esc(m.text)}</p></div>
              <div class="info-box" style="margin:10px 0">
                <div class="info-box-title">Türkiye’deki Yatakları</div>
                <p style="margin:0">${esc(m.turkeySites)}</p>
              </div>
              <div class="media-grid">
                ${figureHtml(m.photo, m.photoCap)}
                ${figureHtml(m.chart, m.chartCap)}
              </div>
              ${tableHtml(['Ülke / Bölge', 'Dünya Rezerv Payı'], m.reserves)}
            `
          })
        ),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's53-nte') {
      const nte = d.nte;
      content = [
        cardWrap({
          id: 's53-nte-card',
          kicker: `ÖZEL BÖLÜM · ${nte.page}`,
          title: nte.title,
          body: `
            <div class="media-grid">
              <div>${figureHtml(nte.image, nte.imageCaption, true)}</div>
              <div>
                <div class="prose">${nte.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>
                <div class="info-box">
                  <div class="info-box-title">Öne Çıkan Sayısal Veriler</div>
                  <ul>
                    <li><strong>Eskişehir-Beylikova:</strong> ~694 milyon ton rezerv (tek alanda dünyanın 2. en büyük NTE kaynağı)</li>
                    <li><strong>Pilot Tesis Hedefi:</strong> Yıllık 10 bin ton üretim kapasitesi</li>
                    <li><strong>Sanayi Ölçekli Saflaştırma Tesisi:</strong> 570 bin tonluk tesis planlaması</li>
                    <li><strong>Yeni Sahalar:</strong> Sivas, Burdur ve Malatya çevresi</li>
                  </ul>
                </div>
                <h3 style="margin:14px 0 6px;font-size:1rem">17 Nadir Toprak Elementi (s. 144)</h3>
                <div class="nte-grid">
                  ${nte.elements
                    .map(
                      (el) => `
                    <div class="nte-tile">
                      <div class="num">${el.z}</div>
                      <div class="sym">${esc(el.sym)}</div>
                      <div class="name">${esc(el.name)}</div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's53-etk') {
      const em = d.etkinlikMaden;
      content = [
        cardWrap({
          id: 's53-etk-12',
          kicker: `ETKİNLİK · ${em.page}`,
          title: em.title,
          meta: em.meta,
          body: `
            <h3 style="margin:0 0 8px">1. Adım: Varsayımlar</h3>
            ${em.step1QA.map((q) => qaItemHtml(q.q, q.a)).join('')}
            <h3 style="margin:18px 0 8px">2. Adım: Harita ve Dünya Rezerv–Üretim Payı Tablosu</h3>
            <div class="media-grid cols-1">${figureHtml(em.mapImage, em.mapCaption)}</div>
            ${tableHtml(em.tableHeaders, em.tableRows)}
          `
        }),
        cardWrap({
          id: 's53-etk-3-zitpanel',
          kicker: '3. ADIM — SINIF İÇİ ZIT PANEL ÇALIŞMASI · s. 146',
          title: 'Zıt Panel Adımları, Örnek Sorular ve Karşılaştırma Tablosu',
          body: `
            <div class="prose"><ol>${em.zitPanelSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
            <div class="info-box">
              <div class="info-box-title">Zıt Panel İçin Örnek Sorgulayıcı Sorular</div>
              <ul>${em.samplePanelQuestions.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
            </div>
            ${em.comparisonQA.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's53-cy') {
      const cy = d.calismaYapragi53;
      content = [
        cardWrap({
          id: 's53-calisma-yapragi',
          kicker: `ÇALIŞMA YAPRAĞI · ${cy.page}`,
          title: cy.title,
          body: cy.questions.map((q) => qaItemHtml(q.q, q.a)).join('')
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">BÖLÜM ${esc(d.code)} · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderSec54(subtab) {
    const d = DATA.sec54;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 's54-konu-etk1') {
      const e1 = d.etkinlik1;
      content = [
        cardWrap({
          id: 's54-giris',
          kicker: '5.4 KONU ANLATIMI · s. 147',
          title: 'Enerji Kaynaklarının Tarihsel Değişimi ve Önemi',
          body: `<div class="prose">${d.introParagraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`
        }),
        cardWrap({
          id: 's54-etk1',
          kicker: `1. ETKİNLİK · ${e1.page}`,
          title: e1.title,
          meta: e1.meta,
          body: `
            <div class="media-grid">
              ${e1.charts.map((c) => figureHtml(c.src, c.caption)).join('')}
            </div>
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question">${esc(e1.compareTable.title)} (8 Enerji Kaynağı)</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Tablo Cevaplarını Göster</button>
              </div>
              <div class="qa-answer hidden">
                ${tableHtml(e1.compareTable.headers, e1.compareTable.rows)}
              </div>
            </div>
            <h3 style="margin:18px 0 8px">3. Adım: Küresel Enerji Dönüşümü (1900–2026) Tarih Şeridi</h3>
            <div class="timeline-row">
              ${e1.timeline
                .map(
                  (t) => `
                <div class="timeline-step">
                  <div class="timeline-head" style="background:${esc(t.color)}">${esc(t.period)}</div>
                  <div class="timeline-body">
                    ${qaItemHtml(`${t.period} dönemi özellikleri`, t.answer)}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
            ${e1.stepsQA.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's54-koridor') {
      const k = d.koridorUygulama;
      content = [
        cardWrap({
          id: 's54-koridor-card',
          kicker: `UYGULAMA · ${k.page}`,
          title: k.title,
          body: `
            <div class="prose"><p>${esc(k.text)}</p></div>
            <div class="media-grid cols-1">${figureHtml(k.mapImage, k.mapCaption)}</div>
            <div class="info-box">
              <div class="info-box-title">Haritadaki Başlıca Enerji Nakil Hatları</div>
              <ul>${k.pipelines.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            ${k.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's54-gorsel-516',
          kicker: 'ENERJİ KAYNAKLARI BİLEŞENLERİ · s. 150',
          title: 'Yenilenebilir ve Yenilenemeyen Enerji Kaynakları (Görsel 5.16)',
          body: `
            <div class="media-grid">
              <div class="prose"><p>${k.componentsText}</p></div>
              <div>${figureHtml(k.gorsel516.src, k.gorsel516.caption)}</div>
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's54-etk2') {
      const e2 = d.etkinlik2;
      content = [
        cardWrap({
          id: 's54-etk2-card',
          kicker: `2. ETKİNLİK · ${e2.page}`,
          title: e2.title,
          meta: e2.meta,
          body: `
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question">1. Adım: 8 Enerji Kaynağının Elde Edilişi, Kullanım Alanları, Olumlu ve Olumsuz Yönleri Tablosu</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Tablo Cevaplarını Göster</button>
              </div>
              <div class="qa-answer hidden">
                ${tableHtml(e2.tableHeaders, e2.tableRows)}
              </div>
            </div>
            ${e2.step2QA.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's54-verimlilik') {
      const v = d.verimlilikVeYenilenebilir;
      content = [
        cardWrap({
          id: 's54-verimlilik-card',
          kicker: 'ENERJİ VERİMLİLİĞİ VİZYONU · s. 152',
          title: "Türkiye'nin Enerji Verimliliği Vizyonu ve Yol Haritası (2007–2053)",
          body: `
            <div class="prose">
              <p>${esc(v.leadParagraph)}</p>
              <p>${v.vizyonText}</p>
            </div>
            <div class="media-grid cols-1">${figureHtml(v.roadmapImage, v.roadmapCaption)}</div>
            <div class="timeline-row">
              ${v.roadmapMilestones
                .map(
                  (m, i) => `
                <div class="timeline-step">
                  <div class="timeline-head" style="background:${['#2e6f1e', '#468324', '#5c9326', '#0f4c5c', '#184e35'][i]}">${esc(m.year)}</div>
                  <div class="timeline-body"><strong>${esc(m.title)}</strong><p style="margin:6px 0 0">${esc(m.desc)}</p></div>
                </div>
              `
                )
                .join('')}
            </div>
          `
        }),
        cardWrap({
          id: 's54-yenilenebilir-card',
          kicker: 'YENİLENEBİLİR ENERJİ VE TASARRUF · s. 153',
          title: 'Yenilenebilir Enerji Kaynaklarının Kullanımı ve Enerji Tasarrufu',
          body: `
            <div class="prose">${v.renewableParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
            <div class="media-grid">
              ${v.visuals.map((vis) => figureHtml(vis.src, vis.caption)).join('')}
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's54-etk3') {
      const e3 = d.etkinlik3;
      content = [
        cardWrap({
          id: 's54-etk3-card',
          kicker: `3. ETKİNLİK · ${e3.page}`,
          title: e3.title,
          meta: e3.meta,
          body: `
            <div class="info-box"><strong>Malzemeler:</strong> ${esc(e3.materials)}</div>
            <div class="prose"><ol>${e3.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
            ${e3.sampleAnswers.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's54-akran-form',
          kicker: 'AKRAN DEĞERLENDİRME FORMU · s. 154',
          title: '3. Etkinlik Akran Değerlendirme Formu',
          body: selfEvalTableHtml(e3.peerForm, ['Evet', 'Kısmen', 'Hayır'], 'e543p')
        }),
        cardWrap({
          id: 's54-oz-form',
          kicker: 'ÖZ DEĞERLENDİRME FORMU · s. 155',
          title: '3. Etkinlik Öz Değerlendirme Formu',
          body: selfEvalTableHtml(e3.selfForm, ['Her Zaman (3)', 'Bazen (2)', 'Hiçbir Zaman (1)'], 'e543s')
        })
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">BÖLÜM ${esc(d.code)} · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderSec55(subtab) {
    const d = DATA.sec55;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 's55-konu') {
      const e1 = d.etkinlik1;
      const si = d.spatialImpact;
      content = [
        cardWrap({
          id: 's55-giris',
          kicker: '5.5 KONU ANLATIMI · s. 156',
          title: 'Sanayi Türleri, Endüstri 4.0 ve Kuruluş Yeri Faktörleri',
          body: `
            <div class="prose">${d.introParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
            <div class="media-grid cols-1">${figureHtml(d.sekil51.src, d.sekil51.caption)}</div>
            <div class="timeline-row">
              ${d.sekil51.stages
                .map(
                  (s, i) => `
                <div class="timeline-step">
                  <div class="timeline-head" style="background:${['#0d5c75', '#154b66', '#103b54', '#0b2a3d'][i]}">${esc(s.title)}<br><small>${esc(s.period)}</small></div>
                  <div class="timeline-body" style="text-align:center;font-weight:700">${esc(s.desc)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `
        }),
        cardWrap({
          id: 's55-etk1',
          kicker: `1. ETKİNLİK · ${e1.page}`,
          title: e1.title,
          meta: e1.meta,
          body: `
            <div class="prose"><ul>${e1.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question">3. Adım: 6 Sanayi Tesisi ve 6 İl (Bursa, Gaziantep, Konya, Mersin, Karabük, Kocaeli) Eşleştirme Tablosu</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Eşleştirme Cevaplarını Göster</button>
              </div>
              <div class="qa-answer hidden">
                ${tableHtml(e1.tableHeaders, e1.tableRows)}
              </div>
            </div>
            ${qaItemHtml(e1.evalQA.q, e1.evalQA.a)}
          `
        }),
        cardWrap({
          id: 's55-mekansal',
          kicker: `MEKÂNSAL VE STRATEJİK ETKİLER · ${si.page}`,
          title: 'Sanayileşmenin Sosyal, Ekonomik, Çevresel ve Stratejik Etkileri',
          body: `
            <div class="media-grid">
              <div class="prose">${si.paragraphs.slice(0, 2).map((p) => `<p>${p}</p>`).join('')}</div>
              <div>${figureHtml(si.image, si.imageCaption)}</div>
            </div>
            <div class="info-box" style="margin-top:12px">
              <div class="info-box-title">Türkiye’de Sanayileşme ve Savunma Sanayisinin Stratejik Boyutu (s. 157 &amp; 160)</div>
              <p style="margin:0">${si.paragraphs[2]}</p>
            </div>
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's55-etk2') {
      const e2 = d.etkinlik2;
      content = [
        cardWrap({
          id: 's55-gaosb',
          kicker: `2. ETKİNLİK · ${e2.page}`,
          title: e2.title,
          meta: e2.meta,
          body: `
            <div class="info-box">
              <div class="info-box-title">Okuma Metni: Gaziantep Organize Sanayi Bölgesi (GAOSB)</div>
              <p style="margin:0">${e2.gaosbText}</p>
            </div>
            ${e2.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's55-etk3') {
      const e3 = d.etkinlik3;
      content = [
        cardWrap({
          id: 's55-saha',
          kicker: `GELECEK DERSE HAZIRLIK & 3. ETKİNLİK · ${e3.page}`,
          title: e3.title,
          meta: e3.meta,
          body: `
            <div class="info-box">
              <div class="info-box-title">Gelecek Derse Hazırlık Soruları (s. 159)</div>
              <ul>${e3.prepQuestions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
            </div>
            <div class="prose"><ol>${e3.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
            <h3 style="margin:16px 0 8px">Bütüncül Dereceli Puanlama Anahtarı (s. 160)</h3>
            ${tableHtml(
              ['Düzey / Puan', 'Ölçütler'],
              e3.holisticRubric.map((r) => [r.level, r.items.join(' · ')])
            )}
          `
        })
      ].join('');
    } else if (active === 's55-aselsan') {
      const as = d.aselsanUygulama;
      const e4 = d.etkinlik4;
      content = [
        cardWrap({
          id: 's55-aselsan-card',
          kicker: `UYGULAMA · ${as.page}`,
          title: as.title,
          body: `
            <div class="prose"><p>${esc(as.text)}</p></div>
            <div class="media-grid cols-1">${figureHtml(as.image, as.imageCaption)}</div>
            ${as.questions.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        cardWrap({
          id: 's55-etk4-card',
          kicker: `4. ETKİNLİK · ${e4.page}`,
          title: e4.title,
          meta: e4.meta,
          body: `
            <div class="prose"><ol>${e4.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
            ${e4.qa.map((q) => qaItemHtml(q.q, q.a)).join('')}
          `
        }),
        hapBoxHtml(d.hapBilgiler)
      ].join('');
    } else if (active === 's55-perf') {
      const pf = d.performansGorevi;
      content = [
        cardWrap({
          id: 's55-perf-gorev',
          kicker: `PERFORMANS GÖREVİ · ${pf.page}`,
          title: pf.title,
          meta: pf.meta,
          body: `
            <div class="info-box">
              <div class="info-box-title">Beklenen Performans &amp; Görev</div>
              <p style="margin:0 0 6px"><strong>Beklenen Performans:</strong> ${esc(pf.expected)}</p>
              <p style="margin:0"><strong>Görev:</strong> ${esc(pf.task)}</p>
            </div>
            <div class="criteria-3col">
              ${pf.phases
                .map(
                  (ph) => `
                <div class="criteria-col">
                  <h4>${esc(ph.name)}</h4>
                  <ul>${ph.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
                </div>
              `
                )
                .join('')}
            </div>
          `
        }),
        cardWrap({
          id: 's55-perf-rubrik',
          kicker: 'ANALİTİK DERECELİ PUANLAMA ANAHTARI · s. 164',
          title: 'Etkileşimli Puan Hesaplayıcı (En Düşük 25 – En Yüksek 100 Puan)',
          body: `
            <div class="table-wrap">
              <table class="data-table eval-radio-table" id="analytic-rubric-table">
                <thead>
                  <tr>
                    <th>Ölçüt</th>
                    <th>Başlangıç (5)</th>
                    <th>Kabul Edilebilir (10)</th>
                    <th>İyi (15)</th>
                    <th>Çok İyi (20)</th>
                  </tr>
                </thead>
                <tbody>
                  ${pf.analyticRubric
                    .map(
                      (row, idx) => `
                    <tr>
                      <td><strong>${esc(row.criterion)}</strong></td>
                      ${[5, 10, 15, 20]
                        .map(
                          (pts, colIdx) => `
                        <td>
                          <label style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;font-size:0.8rem">
                            <input type="radio" name="arubric-${idx}" value="${pts}" data-rubric-calc="1" />
                            <span>${esc(row.levels[colIdx])}</span>
                          </label>
                        </td>
                      `
                        )
                        .join('')}
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
            <div class="rubric-score-bar">
              <span>Hesaplanan Toplam Puan:</span>
              <span id="rubric-total-display">Henüz seçim yapılmadı (25–100)</span>
            </div>
          `
        }),
        cardWrap({
          id: 's55-perf-ozdeg',
          kicker: 'ÖZ DEĞERLENDİRME FORMU · s. 165',
          title: 'Performans Görevi Öz Değerlendirme Formu',
          body: selfEvalTableHtml(pf.selfEvalItems, ['Her Zaman (3)', 'Bazen (2)', 'Hiçbir Zaman (1)'], 'e55p')
        })
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">BÖLÜM ${esc(d.code)} · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderEval(subtab) {
    const d = DATA.eval;
    const active = subtab || d.subtabs[0].id;
    let content = '';

    if (active === 'ev-1-8') {
      const b1 = d.block1_4;
      const b2 = d.block5_8;
      content = [
        cardWrap({
          id: 'eval-q1-4',
          kicker: `1–4. SORULAR · ${b1.page}`,
          title: 'Küresel Tedarik Zinciri, Gıda Güvencesi ve Türkiye GZFT Analizi',
          body: `
            <div class="info-box"><div class="prose">${b1.passage.map((p) => `<p>${esc(p)}</p>`).join('')}</div></div>
            ${b1.questions.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question"><span class="meta-chip" style="margin-right:6px">Soru 4</span>${esc(b1.q4Gzft.q)}</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">GZFT Cevabını Göster</button>
              </div>
              <div class="qa-answer hidden">
                <div class="media-grid">
                  ${b1.q4Gzft.cols.map((c) => `<div class="concept-card"><strong>${esc(c.title)}</strong><span>${esc(c.answer)}</span></div>`).join('')}
                </div>
              </div>
            </div>
          `
        }),
        cardWrap({
          id: 'eval-q5-8',
          kicker: `5–8. SORULAR · ${b2.page}`,
          title: 'Gıda İsrafı, Muhtemel Sorunlara Çözümler ve İyi Tarım Uygulamaları (İTU)',
          body: `
            ${qaItemHtml(b2.q5.q, b2.q5.a, 'Soru 5')}
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question"><span class="meta-chip" style="margin-right:6px">Soru 6</span>${esc(b2.q6.q)}</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Çözüm Önerilerini Göster</button>
              </div>
              <div style="margin-top:10px">
                ${tableHtml(
                  ['No', 'Muhtemel Sorun'],
                  b2.q6.rows.map((r) => [String(r.no), r.problem])
                )}
              </div>
              <div class="qa-answer hidden">
                ${tableHtml(
                  ['No', 'Muhtemel Sorun', 'Çözüm Önerisi'],
                  b2.q6.rows.map((r) => [String(r.no), r.problem, r.solution])
                )}
              </div>
            </div>
            <div class="info-box" style="margin-top:14px">
              <div class="info-box-title">7 ve 8. Sorular Okuma Metni — İyi Tarım Uygulamaları (İTU)</div>
              <p style="margin:0">${esc(b2.ituPassage)}</p>
            </div>
            ${b2.q7_8.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
          `
        })
      ].join('');
    } else if (active === 'ev-9-14') {
      const b = d.block9_14;
      content = [
        cardWrap({
          id: 'eval-q9-13',
          kicker: `9–13. SORULAR · ${b.page}`,
          title: 'Türkiye’de Seçili Tarla, Meyve ve Sebze Ürünlerinde Yeterlilik Dereceleri (2023–2024)',
          body: `
            <div class="info-box"><p style="margin:0">${esc(b.intro)}</p></div>
            <div class="media-grid cols-3">${b.charts.map((c) => figureHtml(c.src, c.caption)).join('')}</div>
            ${b.questions9_13.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
          `
        }),
        cardWrap({
          id: 'eval-q14',
          kicker: '14. SORU · s. 169',
          title: 'Katılıyorum / Katılmıyorum ve Gerekçem Tablosu (9 İfade)',
          body: `
            <p>${esc(b.q14Agree.q)}</p>
            ${b.q14Agree.items
              .map(
                (it, idx) => `
              <div class="qa-block">
                <div class="qa-q-row">
                  <div class="qa-question"><strong>${idx + 1}.</strong> ${esc(it.stmt)}</div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <label class="meta-chip" style="cursor:pointer"><input type="radio" name="q14-${idx}" value="k" /> Katılıyorum</label>
                    <label class="meta-chip" style="cursor:pointer"><input type="radio" name="q14-${idx}" value="km" /> Katılmıyorum</label>
                    <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Cevabı Göster</button>
                  </div>
                </div>
                <div class="qa-answer hidden">
                  <div class="qa-answer-label">${esc(it.verdict)}</div>
                  <div>${esc(it.reason)}</div>
                </div>
              </div>
            `
              )
              .join('')}
          `
        })
      ].join('');
    } else if (active === 'ev-15-24') {
      const b = d.block15_24;
      content = [
        cardWrap({
          id: 'eval-q15-19',
          kicker: '15–19. SORULAR · s. 170',
          title: 'Sanayi Devrimi, 1973 Petrol Krizi ve Enerji Dönüşümü',
          body: `
            <div class="info-box"><p style="margin:0">${esc(b.energyPassage)}</p></div>
            ${b.q15_19.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
          `
        }),
        cardWrap({
          id: 'eval-q20-24',
          kicker: '20–24. SORULAR · s. 171',
          title: 'Türkiye’de Sanayileşme ve Boşluk Doldurma',
          body: `
            <div class="info-box"><p style="margin:0">${esc(b.industryPassage)}</p></div>
            ${b.q20_23.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
            <h3 style="margin:18px 0 8px">24. Soru — Boşluk Doldurma (a–e)</h3>
            ${b.q24Blanks.items.map((it) => qaItemHtml(`${it.letter}) ${it.text}`, it.answer, `24.${it.letter}`)).join('')}
          `
        })
      ].join('');
    } else if (active === 'ev-25-29') {
      const b = d.block25_29;
      content = [
        cardWrap({
          id: 'eval-q25-27',
          kicker: '25–27. SORULAR · s. 172',
          title: 'Dilsiz Türkiye Haritası (Bor & Krom) ve Yenilenebilir Enerji Kavram Şeması',
          body: `
            <div class="media-grid cols-1">${figureHtml(b.mapImage, '25–26. Sorular: Dilsiz Türkiye İl Haritası (Krom: Cr, Bor: B) — s. 172')}</div>
            ${qaItemHtml(b.mapPrompt, b.mapAnswer, 'Harita Etkinliği')}
            ${b.q25_26.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
            <div class="qa-block">
              <div class="qa-q-row">
                <div class="qa-question"><span class="meta-chip" style="margin-right:6px">Soru 27</span>${esc(b.q27Schema.q)}</div>
                <button type="button" class="btn-reveal" data-action="toggle-answer" aria-expanded="false">Kavram Şemasını Göster</button>
              </div>
              <div class="qa-answer hidden">
                <div class="media-grid">
                  ${b.q27Schema.boxes.map((bx) => `<div class="concept-card"><strong>${esc(bx.label)}</strong><span>${esc(bx.answer)}</span></div>`).join('')}
                </div>
              </div>
            </div>
          `
        }),
        cardWrap({
          id: 'eval-q28-29',
          kicker: '28–29. SORULAR · s. 173',
          title: 'Neden–Sonuç Tablosu ve Kavramlarla Paragraf Yazma',
          body: `
            ${b.q28Table.rows
              .map((r, i) => qaItemHtml(`${r.event} — (${r.type})`, r.ans, `28.${i + 1}`))
              .join('')}
            ${qaItemHtml(b.q29.q, b.q29.a, 'Soru 29')}
          `
        })
      ].join('');
    } else if (active === 'ev-30-33') {
      const b = d.block30_33;
      content = [
        cardWrap({
          id: 'eval-q30',
          kicker: '30. SORU · s. 174',
          title: '12 Kutucuklu Yapılandırılmış Grid (Etkileşimli)',
          body: `
            <p>${esc(b.q30Grid.q)}</p>
            <p style="font-size:0.84rem;color:var(--ink-muted)">Kutucuklara dokunarak kendi seçiminizi işaretleyebilir, ardından a, b, c şıklarının cevaplarını açabilirsiniz:</p>
            <div class="sgrid-cells">
              ${b.q30Grid.cells
                .map(
                  (c) => `
                <button type="button" class="sgrid-cell" data-grid-cell="${c.num}">
                  <span class="cell-num">${c.num}</span>
                  <span>${esc(c.label)}</span>
                </button>
              `
                )
                .join('')}
            </div>
            ${b.q30Grid.parts.map((p) => qaItemHtml(p.q, p.a, `30.${p.id}`)).join('')}
          `
        }),
        cardWrap({
          id: 'eval-q31-33',
          kicker: '31–33. SORULAR · s. 174–175',
          title: 'Küresel Stratejik-Kritik Maden Üretim Grafikleri (Titanyum, Kobalt, Demir, Krom)',
          body: `
            <div class="info-box"><p style="margin:0">${esc(b.passage31_33)}</p></div>
            <div class="media-grid cols-1">${figureHtml(b.chartImage, b.chartCaption)}</div>
            ${b.q31_33.map((q) => qaItemHtml(q.q, q.a, `Soru ${q.num}`)).join('')}
          `
        })
      ].join('');
    }

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">ÖLÇME VE DEĞERLENDİRME · ${esc(d.pages)}</span>
          <h1>${esc(d.title)}</h1>
        </div>
      </div>
      <div class="content-stack">${content}</div>
    `;
  }

  function renderTests() {
    const d = DATA.quizzes;
    const test = d.tests.find((t) => t.id === state.activeTestId) || d.tests[0];
    const answers = state.quizAnswers[test.id] || {};
    let correct = 0;
    let wrong = 0;
    test.questions.forEach((q, i) => {
      if (answers[i] !== undefined) {
        if (answers[i] === q.ans) correct++;
        else wrong++;
      }
    });
    const remaining = test.questions.length - correct - wrong;

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">KONU TARAMA TESTLERİ · 50 SORU</span>
          <h1>${esc(d.title)}</h1>
          <p class="hero-lead" style="margin:4px 0 0">${esc(d.subtitle)}</p>
        </div>
      </div>
      <div class="filter-pills">
        ${d.tests
          .map(
            (t) => `<button type="button" class="filter-pill ${t.id === test.id ? 'active' : ''}" data-select-test="${esc(t.id)}">${esc(t.code)} · ${esc(t.title.split('—')[1] || t.title)}</button>`
          )
          .join('')}
      </div>
      <div class="quiz-summary-bar">
        <div>
          <strong>${esc(test.title)}</strong>
          <div class="quiz-stats" style="margin-top:4px">
            <span class="stat-ok">✓ Doğru: ${correct}</span>
            <span class="stat-bad">✗ Yanlış: ${wrong}</span>
            <span class="stat-rem">• Kalan: ${remaining} / ${test.questions.length}</span>
          </div>
        </div>
        <button type="button" class="btn-secondary" data-reset-test="${esc(test.id)}">Testi Sıfırla</button>
      </div>
      <div class="content-stack">
        ${test.questions
          .map((q, idx) => {
            const chosen = answers[idx];
            const isAnswered = chosen !== undefined;
            const isOk = chosen === q.ans;
            return `
              <article class="mcq-card" data-zoomable="card" data-zoom-title="Soru ${idx + 1} — ${esc(test.code)}">
                <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
                  <div class="mcq-stem" style="margin:0"><span class="meta-chip" style="margin-right:8px">Soru ${idx + 1}</span>${esc(q.q)}</div>
                  <div class="card-actions">
                    <button type="button" class="card-tool-btn" data-action="fs-card" title="Soruyu Tam Ekran Yap">⛶</button>
                  </div>
                </div>
                <div class="mcq-options">
                  ${q.opts
                    .map((opt, oIdx) => {
                      const letter = ['A', 'B', 'C', 'D'][oIdx];
                      let cls = '';
                      if (isAnswered) {
                        if (oIdx === q.ans) cls = 'correct';
                        else if (oIdx === chosen) cls = 'wrong';
                      }
                      return `
                        <button type="button" class="mcq-opt ${cls}" data-test-id="${esc(test.id)}" data-q-idx="${idx}" data-opt-idx="${oIdx}" ${isAnswered ? 'disabled' : ''}>
                          <span class="opt-letter">${letter}</span>
                          <span>${esc(opt)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                ${
                  isAnswered
                    ? `<div class="mcq-feedback ${isOk ? 'ok' : 'bad'}"><strong>${isOk ? '✓ Doğru!' : '✗ Yanlış.'}</strong> ${esc(q.exp)}</div>`
                    : ''
                }
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderReinforce() {
    const r = DATA.quizzes.reinforce;
    const allHaps = [
      { title: '5.1 Tarımsal Faaliyetler & Gıda Güvencesi — Hap Bilgiler', items: DATA.sec51.hapBilgiler },
      { title: '5.2 Sürdürülebilir Tarım — Hap Bilgiler', items: DATA.sec52.hapBilgiler },
      { title: '5.3 Stratejik ve Kritik Madenler — Hap Bilgiler', items: DATA.sec53.hapBilgiler },
      { title: '5.4 Enerji Kaynakları — Hap Bilgiler', items: DATA.sec54.hapBilgiler },
      { title: '5.5 Sanayileşmenin Mekânsal Etkileri — Hap Bilgiler', items: DATA.sec55.hapBilgiler }
    ];

    const tfCard = cardWrap({
      id: 'reinforce-tf',
      kicker: 'HIZLI PEKİŞTİRME · DOĞRU / YANLIŞ',
      title: '14 Maddelik Anında Dönütlü Doğru / Yanlış Çalışması',
      body: `
        <div style="display:flex;justify-content:flex-end;margin-bottom:10px">
          <button type="button" class="btn-secondary" data-reset-tf="1">D/Y Çalışmasını Sıfırla</button>
        </div>
        ${r.trueFalse
          .map((item, idx) => {
            const chosen = state.tfAnswers[idx];
            const answered = chosen !== undefined;
            const ok = chosen === item.ans;
            return `
              <div class="qa-block">
                <div class="qa-q-row">
                  <div class="qa-question"><span class="meta-chip" style="margin-right:6px">${esc(item.sec)}</span>${esc(item.stmt)}</div>
                  <div style="display:flex;gap:8px">
                    <button type="button" class="btn-reveal" data-tf-idx="${idx}" data-tf-val="true" ${answered ? 'disabled' : ''} style="${answered && item.ans === true ? 'background:var(--success);color:#fff;border-color:var(--success)' : ''}">Doğru</button>
                    <button type="button" class="btn-reveal" data-tf-idx="${idx}" data-tf-val="false" ${answered ? 'disabled' : ''} style="${answered && item.ans === false ? 'background:var(--success);color:#fff;border-color:var(--success)' : ''}">Yanlış</button>
                  </div>
                </div>
                ${
                  answered
                    ? `<div class="mcq-feedback ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✓ Doğru Bildiniz!' : '✗ Tekrar İnceleyin:'}</strong> ${esc(item.exp)}</div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      `
    });

    const flashCard = cardWrap({
      id: 'reinforce-flash',
      kicker: 'KONU PEKİŞTİRME KARTLARI',
      title: 'Kısa Cevaplı Sınav Pekiştirme Soruları (Gizli Cevaplı)',
      body: r.flashcards.map((f) => qaItemHtml(f.q, f.a, f.sec)).join('')
    });

    const hapsHtml = allHaps.map((h) => hapBoxHtml(h.items, h.title)).join('');

    return `
      <div class="section-hero">
        <div>
          <span class="page-ref-tag">PEKİŞTİRME &amp; HAP BİLGİLER</span>
          <h1>${esc(r.title)}</h1>
          <p class="hero-lead" style="margin:4px 0 0">${esc(r.subtitle)}</p>
        </div>
      </div>
      <div class="content-stack">${tfCard}${flashCard}${hapsHtml}</div>
    `;
  }

  /* ---------- Router & Navigation ---------- */
  function getSubtabsForRoute(route) {
    const d = DATA[route];
    return d && Array.isArray(d.subtabs) ? d.subtabs : [];
  }

  function navigate(route, subtab = null, { pushHistory = true, scrollTarget = null } = {}) {
    if (pushHistory && (route !== state.route || subtab !== state.subtab)) {
      state.history.push({ route: state.route, subtab: state.subtab });
      if (state.history.length > 40) state.history.shift();
    }
    state.route = route;
    const tabs = getSubtabsForRoute(route);
    state.subtab = subtab && tabs.some((t) => t.id === subtab) ? subtab : tabs[0]?.id || null;
    state.allAnswersOpen = false;
    renderAll();
    closeMobileSidebar();

    if (scrollTarget) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('search-highlight');
          setTimeout(() => el.classList.remove('search-highlight'), 2400);
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function goBack() {
    if (state.history.length > 0) {
      const prev = state.history.pop();
      navigate(prev.route, prev.subtab, { pushHistory: false });
    } else if (state.route !== 'overview') {
      navigate('overview', null, { pushHistory: false });
    }
  }

  function renderAll() {
    // Active sidebar & mobile bottom nav
    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === state.route);
    });
    document.querySelectorAll('.mb-btn[data-route]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === state.route);
    });

    // Back button visibility & state
    const canGoBack = state.history.length > 0 || state.route !== 'overview';
    const topBack = document.getElementById('btn-back-top');
    const inlineBack = document.getElementById('btn-back-inline');
    topBack.classList.toggle('hidden', !canGoBack);
    inlineBack.disabled = !canGoBack;

    // Breadcrumb
    const curRouteObj = ROUTES.find((r) => r.id === state.route) || ROUTES[0];
    const tabs = getSubtabsForRoute(state.route);
    const curTabObj = tabs.find((t) => t.id === state.subtab);
    const bc = document.getElementById('breadcrumb');
    bc.innerHTML = `
      <button type="button" data-jump="overview">5. Ünite</button>
      ${state.route !== 'overview' ? `<span>/</span><strong>${esc(curRouteObj.label)}</strong>` : '<span>/</span><strong>Genel Giriş</strong>'}
      ${curTabObj ? `<span>/</span><span>${esc(curTabObj.label)}</span>` : ''}
    `;

    // Subtabs
    const subBar = document.getElementById('subtabs-bar');
    if (tabs.length) {
      subBar.classList.remove('hidden');
      subBar.innerHTML = tabs
        .map(
          (t) =>
            `<button type="button" role="tab" aria-selected="${t.id === state.subtab}" class="subtab-btn ${t.id === state.subtab ? 'active' : ''}" data-set-subtab="${esc(t.id)}">${esc(t.label)}</button>`
        )
        .join('');
    } else {
      subBar.classList.add('hidden');
      subBar.innerHTML = '';
    }

    // Master answer toggle button reset
    const masterBtn = document.getElementById('btn-toggle-all-answers');
    masterBtn.textContent = 'Tüm Cevapları Göster';

    // View body
    const root = document.getElementById('view-root');
    if (state.route === 'overview') root.innerHTML = renderOverview();
    else if (state.route === 'sec51') root.innerHTML = renderSec51(state.subtab);
    else if (state.route === 'sec52') root.innerHTML = renderSec52(state.subtab);
    else if (state.route === 'sec53') root.innerHTML = renderSec53(state.subtab);
    else if (state.route === 'sec54') root.innerHTML = renderSec54(state.subtab);
    else if (state.route === 'sec55') root.innerHTML = renderSec55(state.subtab);
    else if (state.route === 'eval') root.innerHTML = renderEval(state.subtab);
    else if (state.route === 'tests') root.innerHTML = renderTests();
    else if (state.route === 'reinforce') root.innerHTML = renderReinforce();

    // Section Pager
    const rIdx = ROUTES.findIndex((r) => r.id === state.route);
    const prevR = ROUTES[rIdx - 1];
    const nextR = ROUTES[rIdx + 1];
    const pager = document.getElementById('section-pager');
    pager.innerHTML = `
      <div>${prevR ? `<button type="button" class="pager-btn" data-jump="${esc(prevR.id)}">← ${esc(prevR.label)}</button>` : ''}</div>
      <div>${nextR ? `<button type="button" class="pager-btn next" data-jump="${esc(nextR.id)}">${esc(nextR.label)} →</button>` : ''}</div>
    `;
  }

  /* ---------- Search Index ---------- */
  function buildSearchIndex() {
    const items = [];
    const add = (title, tag, text, route, subtab = null, targetId = null) => {
      items.push({ title, tag, text, hay: trLower(`${title} ${tag} ${text}`), route, subtab, targetId });
    };

    DATA.overview.keyConcepts.forEach((c) => add(c.term, 'Anahtar Kavram · s.111', c.def, 'overview', null, 'ov-kavramlar'));
    add('Ekonomide Sürdürülebilirlik (Başlarken)', 's. 112', DATA.overview.baslarken.mindMapNodes.join(' '), 'overview', null, 'ov-baslarken');
    add('İzmir-Dikili Tarıma Dayalı İhtisas OSB', 'Konuya Başlarken · s. 113', DATA.overview.konuyaBaslarken.paragraphs.join(' '), 'overview', null, 'ov-konuya-baslarken');

    add('Gıda Güvencesi, Gıda Güvenliği ve Tedarik Zinciri', '5.1 · s. 114–115', DATA.sec51.uygulama1.definitions.map((x) => x.text).join(' '), 'sec51', 's51-konu', 's51-uyg1');
    add('1948 BM Gıda Hakkı Bilgi Kutusu', '5.1 · s. 115', DATA.sec51.bilgiKutusu.text, 'sec51', 's51-konu', 's51-bilgi-kutusu');
    add('Gelecek Derse Hazırlık ve 1. Etkinlik (Gıda Güvencesi)', '5.1 · s. 115–117', DATA.sec51.gelecekDerseHazirlik.questions.map((x) => x.q).join(' '), 'sec51', 's51-etk1', 's51-hazirlik');
    add('2. Etkinlik: Görüş Geliştirme — Dünya Nüfusu, Tahıl & Kalori Haritaları', '5.1 · s. 118–120', DATA.sec51.etkinlik2.worldText.join(' ') + ' ' + DATA.sec51.etkinlik2.turkeyText.join(' '), 'sec51', 's51-etk2', 's51-etkinlik2');
    add('Türkiye’nin Coğrafi Konumu ve Gıda Güvencesi (Görsel 5.1)', '5.1 · s. 120', DATA.sec51.turkiyeKonum.paragraphs.join(' '), 'sec51', 's51-konum-israf', 's51-tr-konum');
    add('Gıda İsrafı Grafiği ve UNEP Raporu (93 kg)', '5.1 · s. 121', DATA.sec51.gidaIsrafi.paragraphs.join(' '), 'sec51', 's51-konum-israf', 's51-gida-israfi');
    add('Grafik 5.1 GSYİH-İstihdam & Grafik 5.2 Tarım İthalat-İhracat', '5.1 · s. 126', DATA.sec51.turkiyeTarim.intro.join(' '), 'sec51', 's51-tr-ekonomi', 's51-tr-makro');
    DATA.sec51.turkiyeTarim.crops.forEach((c) =>
      add(`${c.name} (${c.mapCap || c.group})`, `5.1 · ${c.page}`, c.text, 'sec51', 's51-tr-ekonomi', `crop-${trLower(c.name).replace(/[^a-z0-9]+/g, '-')}`)
    );
    DATA.sec51.hayvansalUretim.branches.forEach((b) =>
      add(`${b.name} (${b.mapCap})`, `5.1 · ${b.page}`, b.text, 'sec51', 's51-hayvan', `hayvan-${trLower(b.name).replace(/[^a-z0-9]+/g, '-')}`)
    );

    add('Tarım 1.0 – 4.0 ve Sürdürülebilir Tarım Ölçütleri (Görsel 5.2–5.3)', '5.2 · s. 122–123', DATA.sec52.introParagraphs.join(' '), 'sec52', 's52-konu', 's52-giris');
    add('1. Etkinlik: Organik Tarım ve İyi Tarım Uygulamaları (2004–2024)', '5.2 · s. 124–125', DATA.sec52.etkinlik1.organikParagraphs.join(' ') + ' ' + DATA.sec52.etkinlik1.iyiTarimParagraphs.join(' '), 'sec52', 's52-etk1', 's52-etkinlik1');
    add('2. Etkinlik: Altı Şapka Tekniği (Monokültür, Seracılık, Tarımsal Ormancılık)', '5.2 · s. 134–135', 'Beyaz Kırmızı Siyah Sarı Yeşil Mavi Şapka Agroforestry', 'sec52', 's52-etk2', 's52-alti-sapka-gruplar');
    add('Güneş Enerjili Tarım (Agrivoltaik — Komşuköy) & Topraksız Tarım (Hidroponik — Montreal)', '5.2 · s. 136–137', DATA.sec52.uygulama136.agrivoltaik.text + ' ' + DATA.sec52.uygulama136.hidroponik.text, 'sec52', 's52-uygulama', 's52-agrivoltaik-hidroponik');

    add('Harita 5.19: Türkiye’de Stratejik-Kritik Madenlerin Dağılışı & Cevher/Rezerv/Tenör', '5.3 · s. 138–139', DATA.sec53.introParagraphs.join(' '), 'sec53', 's53-konu', 's53-giris');
    DATA.sec53.minerals.forEach((m) =>
      add(`${m.name} Madeni (${m.photoCap} / ${m.chartCap})`, `5.3 · ${m.page}`, `${m.text} ${m.turkeySites}`, 'sec53', 's53-madenler', `maden-${trLower(m.name).replace(/[^a-z0-9]+/g, '-')}`)
    );
    add('Nadir Toprak Elementleri (NTE) — Eskişehir-Beylikova 694 Milyon Ton', '5.3 · s. 144', DATA.sec53.nte.paragraphs.join(' ') + ' ' + DATA.sec53.nte.elements.map((e) => e.name).join(' '), 'sec53', 's53-nte', 's53-nte-card');
    add('Stratejik-Kritik Madenler Etkinliği, Zıt Panel ve Rezerv/Üretim Tablosu', '5.3 · s. 145–146', 'Kongo DC Kobalt %50 %70,81 Türkiye Bor %74 %40,07 Endonezya Nikel %42 %54,99 Avustralya Demir %28 %33,71', 'sec53', 's53-etk', 's53-etk-12');

    add('Dünya (1900–2024) & Türkiye (1965–2024) Enerji Tüketimi ve Dönüşüm Şeridi', '5.4 · s. 147–149', DATA.sec54.introParagraphs.join(' '), 'sec54', 's54-konu-etk1', 's54-etk1');
    add('Türkiye Enerji Nakil Hatları (BTC, TANAP, Türk Akım) & Mavi Vatan', '5.4 · s. 150', DATA.sec54.koridorUygulama.text + ' ' + DATA.sec54.koridorUygulama.pipelines.join(' '), 'sec54', 's54-koridor', 's54-koridor-card');
    add('Türkiye’nin Enerji Verimliliği Yol Haritası (2007–2053) & Karapınar/Atatürk/Mojave', '5.4 · s. 152–153', DATA.sec54.verimlilikVeYenilenebilir.vizyonText + ' ' + DATA.sec54.verimlilikVeYenilenebilir.renewableParagraphs.join(' '), 'sec54', 's54-verimlilik', 's54-verimlilik-card');
    add('3. Etkinlik: Geleceğin Enerjisi İçin Afiş & Akran/Öz Değerlendirme', '5.4 · s. 154–155', DATA.sec54.etkinlik3.steps.join(' '), 'sec54', 's54-etk3', 's54-etk3-card');

    add('Endüstri 1.0–4.0 (Şekil 5.1) ve 6 İl Sanayi Yer Seçimi Etkinliği', '5.5 · s. 156–157', 'Bursa Gaziantep Konya Mersin Karabük Kocaeli Otomotiv Tekstil Gıda Çimento Demir-çelik Petrokimya', 'sec55', 's55-konu', 's55-etk1');
    add('Gaziantep Organize Sanayi Bölgesi (GAOSB) & Yeşil OSB', '5.5 · s. 158–159', DATA.sec55.etkinlik2.gaosbText, 'sec55', 's55-etk2', 's55-gaosb');
    add('Sanayi Saha Çalışması & Bütüncül Dereceli Puanlama Anahtarı', '5.5 · s. 159–160', DATA.sec55.etkinlik3.steps.join(' '), 'sec55', 's55-etk3', 's55-saha');
    add('ASELSAN — Savunma Elektroniği ve 4. Etkinlik Çevresel Etkiler', '5.5 · s. 161–162', DATA.sec55.aselsanUygulama.text, 'sec55', 's55-aselsan', 's55-aselsan-card');
    add('Performans Görevi: Bilgi Görseli Hazırlama & Analitik Puanlama Anahtarı', '5.5 · s. 163–165', DATA.sec55.performansGorevi.task, 'sec55', 's55-perf', 's55-perf-gorev');

    add('Ölçme Değerlendirme 1–8: GZFT, Gıda İsrafı, İTU', 'ÖD · s. 166–167', 'Kovid-19 Rusya Ukrayna GZFT İTU', 'eval', 'ev-1-8', 'eval-q1-4');
    add('Ölçme Değerlendirme 9–14: Yeterlilik Dereceleri (2023–2024) & Katılım Tablosu', 'ÖD · s. 168–169', 'Yulaf Buğday Fındık 573,6 Soya 4,1 Domates 117,1 Katılıyorum Katılmıyorum', 'eval', 'ev-9-14', 'eval-q9-13');
    add('Ölçme Değerlendirme 15–24: 1973 Petrol Krizi, Sanayi, Boşluk Doldurma', 'ÖD · s. 170–171', 'Sanayi Devrimi kömür petrol krizi boksit krom', 'eval', 'ev-15-24', 'eval-q15-19');
    add('Ölçme Değerlendirme 25–29: Dilsiz Harita Cr-B, Yenilenebilir Şema, Neden-Sonuç', 'ÖD · s. 172–173', 'Dilsiz Türkiye haritası Bor Krom Yenilenebilir Enerji', 'eval', 'ev-25-29', 'eval-q25-27');
    add('Ölçme Değerlendirme 30–33: 12 Kutucuklu Yapılandırılmış Grid & 4 Maden Üretim Grafiği', 'ÖD · s. 174–175', 'Yapılandırılmış grid Titanyum Kobalt Demir Krom %8 %70,81', 'eval', 'ev-30-33', 'eval-q30');

    return items;
  }

  const searchIndex = buildSearchIndex();

  /* ---------- Zoom Lightbox & Per-Element Fullscreen ---------- */
  const zoomModal = document.getElementById('zoom-modal');
  const zoomCanvas = document.getElementById('zoom-canvas');
  const zoomTitle = document.getElementById('zoom-title');
  const zoomBadge = document.getElementById('zoom-mode-badge');
  const zoomScaleLabel = document.getElementById('zoom-scale-label');
  const zoomStage = document.getElementById('zoom-stage');

  function applyZoomScale() {
    zoomCanvas.style.transform = `scale(${state.zoomScale})`;
    zoomScaleLabel.textContent = `${Math.round(state.zoomScale * 100)}%`;
  }

  function openZoomModal({ type, src, title, element, fullscreen = false }) {
    state.zoomScale = 1;
    zoomTitle.textContent = title || 'Büyütülmüş Görünüm';
    zoomBadge.textContent = fullscreen ? 'TAM EKRAN SUNUM' : 'BÜYÜTÜLMÜŞ GÖRÜNÜM';

    if (type === 'image') {
      zoomCanvas.className = 'zoom-canvas image-only';
      zoomCanvas.innerHTML = `<img src="${esc(src)}" alt="${esc(title)}" /><div class="zoom-img-caption">${esc(title)}</div>`;
    } else if (element) {
      zoomCanvas.className = 'zoom-canvas';
      const clone = element.cloneNode(true);
      clone.querySelectorAll('.card-actions, .zoom-handle').forEach((n) => n.remove());
      clone.classList.remove('card');
      zoomCanvas.innerHTML = '';
      zoomCanvas.appendChild(clone);
    }

    applyZoomScale();
    zoomModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    zoomStage.scrollTop = 0;

    if (fullscreen && zoomModal.requestFullscreen) {
      zoomModal.requestFullscreen().catch(() => {});
    }
  }

  function closeZoomModal() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    zoomModal.classList.add('hidden');
    zoomCanvas.innerHTML = '';
    document.body.style.overflow = '';
  }

  /* Drag-to-Zoom (fare veya parmakla tutup çekerek büyütme) */
  function initDragToZoom() {
    const indicator = document.getElementById('drag-zoom-indicator');
    let dragState = null;

    document.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('.zoom-handle');
      const fig = e.target.closest('.figure-box');
      if (!handle && !fig) return;
      if (e.button !== undefined && e.button !== 0) return;

      const card = handle ? handle.closest('[data-zoomable="card"]') : null;
      dragState = {
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        handle: !!handle,
        card,
        fig
      };
    });

    document.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
      if (dist > 26) {
        dragState.active = true;
        indicator.classList.remove('hidden');
        indicator.style.left = `${e.clientX}px`;
        indicator.style.top = `${e.clientY}px`;
      }
    });

    document.addEventListener('pointerup', () => {
      if (!dragState) return;
      indicator.classList.add('hidden');
      if (dragState.active) {
        if (dragState.fig) {
          openZoomModal({
            type: 'image',
            src: dragState.fig.dataset.zoomSrc,
            title: dragState.fig.dataset.zoomTitle
          });
        } else if (dragState.card) {
          openZoomModal({
            type: 'card',
            element: dragState.card,
            title: dragState.card.dataset.zoomTitle
          });
        }
      }
      dragState = null;
    });

    document.addEventListener('pointercancel', () => {
      indicator.classList.add('hidden');
      dragState = null;
    });
  }

  /* ---------- Editable Corporate Header & Settings ---------- */
  function loadSettings() {
    const school = localStorage.getItem(STORAGE_KEYS.school) || DEFAULTS.school;
    const teacher = localStorage.getItem(STORAGE_KEYS.teacher) || DEFAULTS.teacher;
    document.getElementById('header-school-name').textContent = school;
    document.getElementById('header-teacher-name').textContent = teacher;
    document.getElementById('input-school-name').value = school;
    document.getElementById('input-teacher-name').value = teacher;

    if (localStorage.getItem(STORAGE_KEYS.theme) === 'dark') {
      document.body.classList.add('theme-dark');
    }
    if (localStorage.getItem(STORAGE_KEYS.smartboard) === '1') {
      document.body.classList.add('smartboard-mode');
      document.getElementById('btn-smartboard').classList.add('active');
    }
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
  }

  /* ---------- Mobile Sidebar ---------- */
  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.remove('hidden');
    document.getElementById('btn-menu-toggle').setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.add('hidden');
    document.getElementById('btn-menu-toggle').setAttribute('aria-expanded', 'false');
  }

  /* ---------- Global Event Wiring ---------- */
  function initEvents() {
    // Sidebar navigation
    document.getElementById('sidebar-nav').addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-link[data-route]');
      if (btn) navigate(btn.dataset.route);
    });

    // Mobile drawer & bottom nav
    document.getElementById('btn-menu-toggle').addEventListener('click', openMobileSidebar);
    document.getElementById('mb-menu').addEventListener('click', openMobileSidebar);
    document.getElementById('btn-sidebar-close').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
    document.getElementById('mb-back').addEventListener('click', goBack);
    document.querySelectorAll('.mb-btn[data-route]').forEach((b) =>
      b.addEventListener('click', () => navigate(b.dataset.route))
    );

    // Back & Home buttons
    document.getElementById('btn-back-top').addEventListener('click', goBack);
    document.getElementById('btn-back-inline').addEventListener('click', goBack);
    document.getElementById('btn-home-brand').addEventListener('click', () => navigate('overview'));

    // Master Reveal/Hide all answers on current page
    document.getElementById('btn-toggle-all-answers').addEventListener('click', (e) => {
      state.allAnswersOpen = !state.allAnswersOpen;
      const root = document.getElementById('view-root');
      root.querySelectorAll('.qa-answer').forEach((ans) => ans.classList.toggle('hidden', !state.allAnswersOpen));
      root.querySelectorAll('[data-action="toggle-answer"]').forEach((btn) => {
        btn.setAttribute('aria-expanded', String(state.allAnswersOpen));
        btn.textContent = state.allAnswersOpen ? 'Cevabı Gizle' : 'Cevabı Göster';
      });
      e.currentTarget.textContent = state.allAnswersOpen ? 'Tüm Cevapları Gizle' : 'Tüm Cevapları Göster';
    });

    // Delegated clicks inside main content AND zoom canvas
    const handleContentClick = (e) => {
      // Jump to route
      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        if (!zoomModal.classList.contains('hidden')) closeZoomModal();
        navigate(jumpBtn.dataset.jump, jumpBtn.dataset.subtab || null);
        return;
      }

      // Subtab switch
      const tabBtn = e.target.closest('[data-set-subtab]');
      if (tabBtn) {
        navigate(state.route, tabBtn.dataset.setSubtab);
        return;
      }

      // Toggle hidden answer
      const revBtn = e.target.closest('[data-action="toggle-answer"]');
      if (revBtn) {
        const block = revBtn.closest('.qa-block');
        const ans = block && block.querySelector('.qa-answer');
        if (ans) {
          const willOpen = ans.classList.contains('hidden');
          ans.classList.toggle('hidden', !willOpen);
          revBtn.setAttribute('aria-expanded', String(willOpen));
          revBtn.textContent = willOpen ? 'Cevabı Gizle' : 'Cevabı Göster';
        }
        return;
      }

      // Card Zoom / Fullscreen buttons & handle click
      const zoomCardBtn = e.target.closest('[data-action="zoom-card"], .zoom-handle');
      if (zoomCardBtn) {
        const card = zoomCardBtn.closest('[data-zoomable="card"]');
        if (card) openZoomModal({ type: 'card', element: card, title: card.dataset.zoomTitle, fullscreen: false });
        return;
      }

      const fsCardBtn = e.target.closest('[data-action="fs-card"]');
      if (fsCardBtn) {
        const card = fsCardBtn.closest('[data-zoomable="card"]');
        if (card) openZoomModal({ type: 'card', element: card, title: card.dataset.zoomTitle, fullscreen: true });
        return;
      }

      // Image / Map / Chart click zoom
      const fig = e.target.closest('.figure-box[data-zoomable="image"]');
      if (fig) {
        openZoomModal({ type: 'image', src: fig.dataset.zoomSrc, title: fig.dataset.zoomTitle });
        return;
      }

      // Crop filter
      const cropBtn = e.target.closest('[data-crop-group]');
      if (cropBtn) {
        state.cropGroup = cropBtn.dataset.cropGroup;
        renderAll();
        return;
      }

      // Mineral filter
      const minBtn = e.target.closest('[data-mineral-filter]');
      if (minBtn) {
        state.mineralFilter = minBtn.dataset.mineralFilter;
        renderAll();
        return;
      }

      // Structured grid cell toggle (Q30)
      const gridCell = e.target.closest('[data-grid-cell]');
      if (gridCell) {
        gridCell.classList.toggle('selected');
        return;
      }

      // Topic test switch / answer / reset
      const selTest = e.target.closest('[data-select-test]');
      if (selTest) {
        state.activeTestId = selTest.dataset.selectTest;
        renderAll();
        return;
      }

      const mcqOpt = e.target.closest('.mcq-opt[data-test-id]');
      if (mcqOpt) {
        const tid = mcqOpt.dataset.testId;
        const qi = Number(mcqOpt.dataset.qIdx);
        const oi = Number(mcqOpt.dataset.optIdx);
        state.quizAnswers[tid] = state.quizAnswers[tid] || {};
        if (state.quizAnswers[tid][qi] === undefined) {
          state.quizAnswers[tid][qi] = oi;
          renderAll();
        }
        return;
      }

      const resetTest = e.target.closest('[data-reset-test]');
      if (resetTest) {
        delete state.quizAnswers[resetTest.dataset.resetTest];
        renderAll();
        return;
      }

      // True / False reinforce
      const tfBtn = e.target.closest('[data-tf-idx]');
      if (tfBtn) {
        const idx = Number(tfBtn.dataset.tfIdx);
        state.tfAnswers[idx] = tfBtn.dataset.tfVal === 'true';
        renderAll();
        return;
      }

      const resetTf = e.target.closest('[data-reset-tf]');
      if (resetTf) {
        state.tfAnswers = {};
        renderAll();
      }
    };

    document.getElementById('main-content').addEventListener('click', handleContentClick);
    zoomCanvas.addEventListener('click', handleContentClick);

    // Analytic Rubric live score calculator (s. 164)
    document.getElementById('main-content').addEventListener('change', (e) => {
      if (!e.target.matches('[data-rubric-calc]')) return;
      const checked = document.querySelectorAll('#analytic-rubric-table input[type="radio"]:checked');
      let sum = 0;
      checked.forEach((inp) => (sum += Number(inp.value)));
      const out = document.getElementById('rubric-total-display');
      if (out) out.textContent = `${sum} / 100 puan (${checked.length} / 5 ölçüt işaretlendi)`;
    });

    // Zoom modal controls & ONE-TAP backdrop close
    document.getElementById('zoom-close-btn').addEventListener('click', closeZoomModal);
    zoomStage.addEventListener('click', (e) => {
      if (e.target === zoomStage) closeZoomModal();
    });
    document.getElementById('zoom-in-btn').addEventListener('click', () => {
      state.zoomScale = Math.min(2.5, Number((state.zoomScale + 0.2).toFixed(2)));
      applyZoomScale();
    });
    document.getElementById('zoom-out-btn').addEventListener('click', () => {
      state.zoomScale = Math.max(0.6, Number((state.zoomScale - 0.2).toFixed(2)));
      applyZoomScale();
    });
    document.getElementById('zoom-reset-btn').addEventListener('click', () => {
      state.zoomScale = 1;
      applyZoomScale();
    });
    document.getElementById('zoom-fs-btn').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        zoomModal.requestFullscreen && zoomModal.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen && document.exitFullscreen().catch(() => {});
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!zoomModal.classList.contains('hidden')) closeZoomModal();
        document.getElementById('settings-modal').classList.add('hidden');
        document.getElementById('search-results').classList.add('hidden');
      }
    });

    // Header Controls: Font Scale, Smartboard Mode, Dark Theme, App Fullscreen
    document.getElementById('btn-font-inc').addEventListener('click', () => {
      state.fontScale = Math.min(1.4, Number((state.fontScale + 0.08).toFixed(2)));
      document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
    });
    document.getElementById('btn-font-dec').addEventListener('click', () => {
      state.fontScale = Math.max(0.84, Number((state.fontScale - 0.08).toFixed(2)));
      document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
    });
    document.getElementById('btn-smartboard').addEventListener('click', (e) => {
      const on = document.body.classList.toggle('smartboard-mode');
      e.currentTarget.classList.toggle('active', on);
      localStorage.setItem(STORAGE_KEYS.smartboard, on ? '1' : '0');
    });
    document.getElementById('btn-theme').addEventListener('click', () => {
      const dark = document.body.classList.toggle('theme-dark');
      localStorage.setItem(STORAGE_KEYS.theme, dark ? 'dark' : 'light');
    });
    document.getElementById('btn-app-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen && document.exitFullscreen().catch(() => {});
      }
    });

    // Settings Modal (Editable School & Teacher)
    const settingsModal = document.getElementById('settings-modal');
    document.getElementById('btn-edit-header').addEventListener('click', () => {
      settingsModal.classList.remove('hidden');
      document.getElementById('input-school-name').focus();
    });
    document.getElementById('btn-settings-close').addEventListener('click', () => settingsModal.classList.add('hidden'));
    settingsModal.addEventListener('click', (e) => {
      if (e.target === settingsModal) settingsModal.classList.add('hidden');
    });
    document.getElementById('settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const school = document.getElementById('input-school-name').value.trim() || DEFAULTS.school;
      const teacher = document.getElementById('input-teacher-name').value.trim() || DEFAULTS.teacher;
      localStorage.setItem(STORAGE_KEYS.school, school);
      localStorage.setItem(STORAGE_KEYS.teacher, teacher);
      document.getElementById('header-school-name').textContent = school;
      document.getElementById('header-teacher-name').textContent = teacher;
      settingsModal.classList.add('hidden');
    });
    document.getElementById('btn-settings-reset').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.school);
      localStorage.removeItem(STORAGE_KEYS.teacher);
      document.getElementById('input-school-name').value = DEFAULTS.school;
      document.getElementById('input-teacher-name').value = DEFAULTS.teacher;
      document.getElementById('header-school-name').textContent = DEFAULTS.school;
      document.getElementById('header-teacher-name').textContent = DEFAULTS.teacher;
    });

    // Global Live Search
    const searchInput = document.getElementById('global-search');
    const searchClear = document.getElementById('btn-search-clear');
    const searchDrop = document.getElementById('search-results');

    searchInput.addEventListener('input', () => {
      const q = trLower(searchInput.value.trim());
      searchClear.classList.toggle('hidden', !q);
      if (q.length < 2) {
        searchDrop.classList.add('hidden');
        return;
      }
      const matches = searchIndex.filter((it) => it.hay.includes(q)).slice(0, 12);
      if (!matches.length) {
        searchDrop.innerHTML = `<div class="search-item"><span class="search-item-title">Sonuç bulunamadı</span><span class="search-item-snippet">"${esc(searchInput.value)}" için eşleşme yok.</span></div>`;
      } else {
        searchDrop.innerHTML = matches
          .map(
            (m, i) => `
          <button type="button" class="search-item" data-sr-idx="${i}">
            <div class="search-item-head">
              <span class="search-item-title">${esc(m.title)}</span>
              <span class="search-item-tag">${esc(m.tag)}</span>
            </div>
            <span class="search-item-snippet">${esc(m.text.slice(0, 135))}</span>
          </button>
        `
          )
          .join('');
        searchDrop._matches = matches;
      }
      searchDrop.classList.remove('hidden');
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.classList.add('hidden');
      searchDrop.classList.add('hidden');
      searchInput.focus();
    });

    searchDrop.addEventListener('click', (e) => {
      const item = e.target.closest('[data-sr-idx]');
      if (!item || !searchDrop._matches) return;
      const m = searchDrop._matches[Number(item.dataset.srIdx)];
      if (m) {
        if (m.route === 'sec51' && m.subtab === 's51-tr-ekonomi') state.cropGroup = 'Tümü';
        if (m.route === 'sec53' && m.subtab === 's53-madenler') state.mineralFilter = 'Tümü';
        searchDrop.classList.add('hidden');
        navigate(m.route, m.subtab, { scrollTarget: m.targetId });
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) searchDrop.classList.add('hidden');
    });
  }

  /* ---------- Init ---------- */
  loadSettings();
  initEvents();
  initDragToZoom();
  renderAll();
})();
