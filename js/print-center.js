(function () {
  window.COG11 = window.COG11 || {};

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const config = {
    schoolName: 'HABİBULLAH ÜSTÜN KIZ ANADOLU İMAM HATİP LİSESİ',
    teacherName: 'Salih GÖKMEN',
    academicYear: '2026–2027 EĞİTİM ÖĞRETİM YILI',
    examTitle: '1. ÜNİTE — TEST 1 (20 SORU): COĞRAFYANIN DOĞASI',
    className: '11 / ___',
    examDate: new Date().toLocaleDateString('tr-TR'),
    mode: 'standard', // 'standard' | 'scenario' | 'mock' | 'homework'
    presetCat: 'unit', // 'unit' | 'scenario' | 'mock' | 'homework'
    selectedUnitFilter: 1,
    type: 'mcq', // 'mcq' | 'open' | 'mixed'
    units: ['unite-1'],
    testNo: 1, // 'all' | 1 | 2 | 3
    scenarioId: null,
    mockExamId: null,
    hwUnitId: 'unite-1',
    hwTopicId: 'u1-t1',
    hwFormat: 'mixed',
    hwDueDate: '',
    count: 20,
    cols: 2,
    includeKeyPage: true,
    markAnswersInline: false,
    includeOptic: true,
    shuffleSeed: 0
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function rotate(arr) {
    if (!arr.length || !config.shuffleSeed) return arr.slice();
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + config.shuffleSeed * 13) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickQuestions() {
    if (config.mode === 'mock' && config.mockExamId) {
      const mk = (window.COG11.MOCK_EXAMS || []).find((m) => m.id === config.mockExamId);
      if (mk) {
        const qs = mk.questionIds
          .map((id) => (window.COG11.MCQ_BANK || []).find((q) => q.id === id))
          .filter(Boolean);
        return { mcqs: rotate(qs), opens: [], mockExam: mk };
      }
    }

    if (config.mode === 'scenario' && config.scenarioId) {
      const sc = (window.COG11.MEB_SCENARIOS || []).find((s) => s.id === config.scenarioId);
      if (sc) {
        const opens = sc.items
          .map((it) => {
            const found = (window.COG11.OPEN_BANK || []).find((o) => o.id === it.id);
            return found ? Object.assign({}, found, { points: it.points }) : null;
          })
          .filter(Boolean);
        return { mcqs: [], opens, scenario: sc };
      }
    }

    const mcqs = (window.COG11.MCQ_BANK || []).filter((q) => {
      if (!config.units.includes(q.unitId)) return false;
      if (config.testNo !== 'all' && q.testNo !== Number(config.testNo)) return false;
      return true;
    });
    const opens = (window.COG11.OPEN_BANK || []).filter((q) => config.units.includes(q.unitId));

    if (config.type === 'mcq') {
      return { mcqs: rotate(mcqs).slice(0, config.count), opens: [] };
    }
    if (config.type === 'open') {
      return { mcqs: [], opens: rotate(opens).slice(0, config.count) };
    }
    const halfMcq = Math.max(4, Math.round(config.count * 0.65));
    const halfOpen = Math.max(2, config.count - halfMcq);
    return {
      mcqs: rotate(mcqs).slice(0, halfMcq),
      opens: rotate(opens).slice(0, halfOpen)
    };
  }

  function buildPaperHtml() {
    if (config.mode === 'homework' && window.COG11.buildTopicHomeworkHtml) {
      const u = (window.COG11.UNITS || []).find((x) => x.id === config.hwUnitId) || (window.COG11.UNITS || [])[0];
      const t = (u && u.topics.find((x) => x.id === config.hwTopicId)) || (u && u.topics[0]);
      if (u && t) {
        return window.COG11.buildTopicHomeworkHtml(u, t, {
          schoolName: config.schoolName,
          teacherName: config.teacherName,
          format: config.hwFormat,
          dueDate: config.hwDueDate || config.examDate,
          includeKey: config.includeKeyPage
        });
      }
    }

    const { mcqs, opens, scenario, mockExam } = pickQuestions();
    const totalCount = mcqs.length + opens.length;

    const unitNames = (window.COG11.UNITS || [])
      .filter((u) => config.units.includes(u.id))
      .map((u) => `${u.number}. ${u.shortTitle}`)
      .join(' · ');

    const scenarioTableHtml = scenario
      ? `
        <div class="scenario-dist-wrap">
          <div style="font-size:8.4pt;font-weight:800;margin-bottom:3px">MEB KONU–SORU DAĞILIM TABLOSU (${escapeHtml(scenario.title)})</div>
          <table class="scenario-dist-table">
            <thead><tr><th>Soru No</th><th>Öğrenme Çıktısı (Kazanım)</th><th>Bilişsel Düzey</th><th>Puan</th></tr></thead>
            <tbody>
              ${opens
                .map(
                  (q, idx) =>
                    `<tr><td style="text-align:center"><strong>${idx + 1}</strong></td><td>${escapeHtml(q.outcome)}</td><td>${escapeHtml(q.cognitiveLevel || 'Analiz')}</td><td style="text-align:center"><strong>${q.points}</strong></td></tr>`
                )
                .join('')}
              <tr><td colspan="3" style="text-align:right"><strong>TOPLAM PUAN</strong></td><td style="text-align:center"><strong>${opens.reduce((a, b) => a + b.points, 0)}</strong></td></tr>
            </tbody>
          </table>
        </div>`
      : '';

    let qIdx = 0;
    const mcqHtml = mcqs
      .map((q) => {
        qIdx++;
        return `
          <div class="paper-q">
            <div class="paper-q-stem">${qIdx}. ${escapeHtml(q.stem)}</div>
            <ul class="paper-opts">
              ${q.options
                .map((opt, oi) => {
                  const mark = config.markAnswersInline && oi === q.correct;
                  return `<li class="${mark ? 'key-highlight' : ''}"><strong>${LETTERS[oi]})</strong> ${escapeHtml(opt)}${mark ? ' ✓' : ''}</li>`;
                })
                .join('')}
            </ul>
          </div>`;
      })
      .join('');

    const openHtml = opens
      .map((q) => {
        qIdx++;
        return `
          <div class="paper-q" style="margin-bottom:13px">
            <div class="paper-q-stem">${qIdx}. (${escapeHtml(q.outcome)} — ${q.points} Puan) ${escapeHtml(q.stem)}</div>
            ${
              config.markAnswersInline
                ? `<div style="margin-top:5px;padding:6px 8px;border:1px solid #333;background:#f7f7f7;font-size:9pt"><strong>Örnek Cevap:</strong> ${escapeHtml(q.answer)}${q.rubric ? `<br><em>Puanlama Rubriği: ${escapeHtml(q.rubric)}</em>` : ''}</div>`
                : `<div class="paper-write-lines"><div class="paper-write-line"></div><div class="paper-write-line"></div><div class="paper-write-line"></div><div class="paper-write-line"></div></div>`
            }
          </div>`;
      })
      .join('');

    const opticHtml =
      config.includeOptic && mcqs.length > 0 && !config.markAnswersInline
        ? `
          <div style="margin-top:12px;border:1px solid #222;padding:7px 10px;break-inside:avoid">
            <div style="font-size:8.6pt;font-weight:700;margin-bottom:5px">OPTİK CEVAP FORMU (Çoktan Seçmeli Sorular)</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:8pt">
              ${mcqs
                .map(
                  (_, i) =>
                    `<span style="display:inline-flex;align-items:center;gap:3px;border:0.6pt solid #888;padding:2px 5px;border-radius:3px"><strong>${i + 1}.</strong> Ⓐ Ⓑ Ⓒ Ⓓ Ⓔ</span>`
                )
                .join('')}
            </div>
          </div>`
        : '';

    const keyPageHtml = config.includeKeyPage
      ? `
        <div class="paper-answer-key">
          <div style="text-align:center;font-weight:800;font-size:11pt;margin-bottom:6px">
            ${escapeHtml(config.schoolName)} — ÖĞRETMEN CEVAP ANAHTARI${scenario ? ' & PUANLAMA RUBRİĞİ' : ''}
          </div>
          <div style="text-align:center;font-size:9.2pt;margin-bottom:10px">
            ${escapeHtml(config.examTitle)} | Ders Öğretmeni: ${escapeHtml(config.teacherName)}
          </div>
          ${
            mcqs.length
              ? `
                <div style="font-weight:700;font-size:9.6pt;margin-bottom:4px">Çoktan Seçmeli Cevap Anahtarı</div>
                <div class="key-grid">
                  ${mcqs.map((q, i) => `<div class="key-cell"><strong>${i + 1}.</strong> ${LETTERS[q.correct]} <span style="font-size:7.6pt;color:#555">(${escapeHtml(q.outcome)})</span></div>`).join('')}
                </div>`
              : ''
          }
          ${
            opens.length
              ? `
                <div style="font-weight:700;font-size:9.6pt;margin:12px 0 6px">Açık Uçlu Sorular — Örnek Cevaplar ve Analitik Puanlama Rubriği</div>
                ${opens
                  .map(
                    (q, i) => `
                      <div style="margin-bottom:8px;font-size:9pt;padding-bottom:6px;border-bottom:0.5pt dashed #bbb">
                        <strong>Soru ${mcqs.length + i + 1} (${q.points} Puan · ${escapeHtml(q.outcome)}):</strong> ${escapeHtml(q.answer)}
                        ${q.rubric ? `<div style="margin-top:2px;color:#333"><em>Rubrik: ${escapeHtml(q.rubric)}</em></div>` : ''}
                      </div>`
                  )
                  .join('')}`
              : ''
          }
        </div>`
      : '';

    return `
      <div class="a4-paper">
        <div class="paper-header">
          <div class="paper-header-top">
            <div class="meb-line">T.C. MİLLÎ EĞİTİM BAKANLIĞI · ${escapeHtml(config.academicYear)}</div>
            <div class="school-line">${escapeHtml(config.schoolName)}</div>
            <div class="exam-title-line">11. SINIF COĞRAFYA DERSİ — ${escapeHtml(config.examTitle)}</div>
          </div>
          <div class="paper-meta-grid">
            <div><strong>Adı Soyadı:</strong> ........................................</div>
            <div><strong>Sınıf / No:</strong> ${escapeHtml(config.className)} &nbsp; <strong>No:</strong> ......</div>
            <div><strong>Tarih:</strong> ${escapeHtml(config.examDate)}</div>
          </div>
          <div style="margin-top:6px;padding-top:5px;border-top:0.6pt dashed #666;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;font-size:8.6pt">
            <span><strong>Kapsam:</strong> ${escapeHtml(mockExam ? mockExam.title : unitNames || 'Seçili Üniteler')}</span>
            <span><strong>Toplam:</strong> ${totalCount} Soru${mockExam ? ` · Süre: ${mockExam.durationMin} dk` : ''} &nbsp;|&nbsp; <strong>Puan:</strong> ......... / 100</span>
          </div>
        </div>

        ${scenarioTableHtml}

        ${
          totalCount === 0
            ? '<p style="text-align:center;padding:24px">Lütfen sol panelden en az bir ünite veya test seçiniz.</p>'
            : `
              ${mcqs.length ? `<div class="${config.cols === 2 && opens.length === 0 ? 'paper-questions-2col' : ''}">${mcqHtml}</div>` : ''}
              ${opens.length ? `<div style="margin-top:${mcqs.length ? '12px;border-top:1px solid #333;padding-top:10px' : '0'}">${mcqs.length ? '<div style="font-weight:800;margin-bottom:8px">BÖLÜM B — AÇIK UÇLU DEĞERLENDİRME SORULARI</div>' : ''}${openHtml}</div>` : ''}
            `
        }

        ${opticHtml}

        <div class="paper-footer">
          <span><strong>Okul:</strong> ${escapeHtml(config.schoolName)}</span>
          <span>Başarılar dilerim. &nbsp;|&nbsp; <strong>${escapeHtml(config.teacherName)}</strong> — Coğrafya Öğretmeni</span>
        </div>

        ${keyPageHtml}
      </div>`;
  }

  function applyPreset(preset) {
    if (!preset) return;
    config.examTitle = preset.title.toUpperCase('tr-TR');
    config.type = preset.type;
    config.units = preset.units.slice();
    config.count = preset.count;
    config.cols = preset.cols;
    config.testNo = preset.testNo !== undefined ? preset.testNo : 'all';
    config.shuffleSeed = 0;

    if (preset.scenarioId) {
      config.mode = 'scenario';
      config.presetCat = 'scenario';
      config.scenarioId = preset.scenarioId;
      config.mockExamId = null;
    } else if (preset.mockExamId) {
      config.mode = 'mock';
      config.presetCat = 'mock';
      config.mockExamId = preset.mockExamId;
      config.scenarioId = null;
    } else {
      config.mode = 'standard';
      config.presetCat = 'unit';
      config.scenarioId = null;
      config.mockExamId = null;
      const uNum = Number((preset.units[0] || 'unite-1').replace('unite-', '')) || 1;
      config.selectedUnitFilter = uNum;
    }
  }

  window.COG11.openPrintWithPreset = function (presetId) {
    const preset = (window.COG11.EXAM_PRESETS || []).find((p) => p.id === presetId);
    if (preset) applyPreset(preset);
    if (window.COG11.navigate) window.COG11.navigate('exams-hub');
  };

  window.COG11.openPrintWithMock = function (mockId) {
    window.COG11.openPrintWithPreset('p-' + mockId);
  };

  window.COG11.openHomeworkInPrintCenter = function (unitId, topicId, format) {
    config.mode = 'homework';
    config.presetCat = 'homework';
    config.hwUnitId = unitId || 'unite-1';
    config.hwTopicId = topicId || 'u1-t1';
    config.hwFormat = format || 'mixed';
    if (window.COG11.navigate) window.COG11.navigate('exams-hub');
  };

  window.COG11.renderPrintCenter = function (container) {
    const units = window.COG11.UNITS || [];
    const presets = window.COG11.EXAM_PRESETS || [];
    const scenarios = window.COG11.MEB_SCENARIOS || [];
    const mocks = window.COG11.MOCK_EXAMS || [];
    const allTopics = units.flatMap((u) => u.topics.map((t) => ({ unit: u, topic: t })));

    function renderPresetArea() {
      const cat = config.presetCat;
      if (cat === 'unit') {
        const uId = 'unite-' + config.selectedUnitFilter;
        const unitPresets = presets.filter((p) => p.category === 'unit' && p.units[0] === uId);
        return `
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            ${units.map((u) => `<button type="button" class="btn btn-sm ${config.selectedUnitFilter === u.number ? 'btn-terracotta' : ''}" data-pick-unit="${u.number}">${u.number}. Ünite</button>`).join('')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${unitPresets.map((p) => `<button type="button" class="btn btn-sm ${config.mode === 'standard' && config.examTitle === p.title.toUpperCase('tr-TR') ? 'btn-primary' : ''}" data-preset="${p.id}">${p.badge} — ${p.count} Soru</button>`).join('')}
          </div>`;
      }
      if (cat === 'scenario') {
        return `
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${scenarios
              .map(
                (s) =>
                  `<button type="button" class="btn btn-sm ${config.mode === 'scenario' && config.scenarioId === s.id ? 'btn-primary' : ''}" data-preset="${s.id}">${s.title} <small>(${s.items.length} soru · 100p)</small></button>`
              )
              .join('')}
          </div>`;
      }
      if (cat === 'mock') {
        return `
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${mocks
              .map(
                (m) =>
                  `<button type="button" class="btn btn-sm ${config.mode === 'mock' && config.mockExamId === m.id ? 'btn-primary' : ''}" data-preset="p-${m.id}">${m.title}</button>`
              )
              .join('')}
          </div>`;
      }
      // homework
      return `
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <select id="pc-hw-topic" style="flex:1;min-width:240px;padding:8px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface)">
            ${allTopics
              .map(
                ({ unit, topic }) =>
                  `<option value="${unit.id}|${topic.id}" ${config.hwTopicId === topic.id ? 'selected' : ''}>${unit.number}. Ünite — ${topic.code}: ${topic.title}</option>`
              )
              .join('')}
          </select>
          <select id="pc-hw-format" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface)">
            <option value="mixed" ${config.hwFormat === 'mixed' ? 'selected' : ''}>Karma Ödev (20 Soru)</option>
            <option value="mcq20" ${config.hwFormat === 'mcq20' ? 'selected' : ''}>20 Çoktan Seçmeli Test</option>
            <option value="classic" ${config.hwFormat === 'classic' ? 'selected' : ''}>Klasik + D/Y + Araştırma</option>
          </select>
        </div>`;
    }

    function render() {
      const paperHtml = buildPaperHtml();
      const printTarget = document.getElementById('print-sheet');
      if (printTarget) printTarget.innerHTML = paperHtml;

      const isStandard = config.mode === 'standard';

      container.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">ÖĞRETMEN BASKI VE ÖLÇME MERKEZİ</span>
            <h2>Yazdırılabilir A4 Tarama Testleri, MEB Senaryoları & Ödev Kâğıtları</h2>
            <p><strong>Habibullah Üstün Kız AİHL</strong> ve <strong>Salih Gökmen</strong> başlıklı 420 çoktan seçmeli soru, 8 MEB yazılı senaryosu, 3 genel deneme ve 19 konu sonu ödevini tek tıkla PDF olarak kaydedin.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${config.mode !== 'homework' && config.mode !== 'scenario' ? '<button type="button" class="btn" id="btn-shuffle-q">Soruları Karıştır</button>' : ''}
            <button type="button" class="btn btn-primary" id="btn-trigger-print">
              <span data-icon="printer"></span> A4 Yazdır / PDF Kaydet
            </button>
          </div>
        </div>

        <div class="preset-cat-box">
          <div class="preset-cat-tabs">
            <button type="button" class="tab-btn ${config.presetCat === 'unit' ? 'active' : ''}" data-pcat="unit">Ünite Testleri (3×20 Soru)</button>
            <button type="button" class="tab-btn ${config.presetCat === 'scenario' ? 'active' : ''}" data-pcat="scenario">MEB Yazılı Senaryoları (1–4)</button>
            <button type="button" class="tab-btn ${config.presetCat === 'mock' ? 'active' : ''}" data-pcat="mock">Genel Denemeler (3 Test)</button>
            <button type="button" class="tab-btn ${config.presetCat === 'homework' ? 'active' : ''}" data-pcat="homework">Konu Sonu Ödevleri (19 Konu)</button>
          </div>
          <div class="preset-cat-body">${renderPresetArea()}</div>
        </div>

        <div class="exam-builder-layout">
          <div class="builder-panel">
            <h3 style="margin:0;font-family:var(--font-serif);font-size:1.12rem">Test & Çıktı Ayarları</h3>

            <div class="form-group">
              <label for="inp-school">Okul Adı (Başlıkta Görünür)</label>
              <input id="inp-school" type="text" value="${escapeHtml(config.schoolName)}" />
            </div>

            <div class="form-group">
              <label for="inp-teacher">Ders Öğretmeni</label>
              <input id="inp-teacher" type="text" value="${escapeHtml(config.teacherName)}" />
            </div>

            ${
              config.mode !== 'homework'
                ? `
                  <div class="form-group">
                    <label for="inp-title">Sınav / Tarama Başlığı</label>
                    <input id="inp-title" type="text" value="${escapeHtml(config.examTitle)}" />
                  </div>`
                : ''
            }

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="form-group">
                <label for="inp-class">Sınıf / Şube</label>
                <input id="inp-class" type="text" value="${escapeHtml(config.className)}" />
              </div>
              <div class="form-group">
                <label for="inp-date">${config.mode === 'homework' ? 'Teslim Tarihi' : 'Tarih'}</label>
                <input id="inp-date" type="text" value="${escapeHtml(config.mode === 'homework' ? config.hwDueDate || config.examDate : config.examDate)}" />
              </div>
            </div>

            ${
              isStandard
                ? `
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                    <div class="form-group">
                      <label for="sel-type">Soru Türü</label>
                      <select id="sel-type">
                        <option value="mcq" ${config.type === 'mcq' ? 'selected' : ''}>Çoktan Seçmeli Test</option>
                        <option value="open" ${config.type === 'open' ? 'selected' : ''}>Açık Uçlu (OYSS)</option>
                        <option value="mixed" ${config.type === 'mixed' ? 'selected' : ''}>Karma (Test + Açık Uçlu)</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label for="sel-count">Soru Sayısı</label>
                      <select id="sel-count">
                        ${[6, 8, 10, 12, 15, 20, 25, 30, 40, 60].map((n) => `<option value="${n}" ${config.count === n ? 'selected' : ''}>${n} Soru</option>`).join('')}
                      </select>
                    </div>
                  </div>
                  <div class="form-group">
                    <label for="sel-testno">Test Seti</label>
                    <select id="sel-testno">
                      <option value="all" ${config.testNo === 'all' ? 'selected' : ''}>Tüm Havuz (60 Soru/Ünite)</option>
                      <option value="1" ${Number(config.testNo) === 1 ? 'selected' : ''}>Test 1 (20 Soru/Ünite)</option>
                      <option value="2" ${Number(config.testNo) === 2 ? 'selected' : ''}>Test 2 (20 Soru/Ünite)</option>
                      <option value="3" ${Number(config.testNo) === 3 ? 'selected' : ''}>Test 3 (20 Soru/Ünite)</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Dahil Edilecek Üniteler</label>
                    <div class="checkbox-grid">
                      ${units
                        .map(
                          (u) => `
                            <label class="checkbox-item">
                              <input type="checkbox" data-unit-check="${u.id}" ${config.units.includes(u.id) ? 'checked' : ''} />
                              <span>${u.number}. ${u.shortTitle}</span>
                            </label>`
                        )
                        .join('')}
                    </div>
                  </div>`
                : ''
            }

            <div class="checkbox-grid" style="border-top:1px solid var(--border);padding-top:10px">
              ${
                config.mode !== 'homework' && config.mode !== 'scenario'
                  ? `
                    <label class="checkbox-item">
                      <input type="checkbox" id="chk-2col" ${config.cols === 2 ? 'checked' : ''} />
                      <span>2 Sütunlu A4 Test Düzeni</span>
                    </label>
                    <label class="checkbox-item">
                      <input type="checkbox" id="chk-optic" ${config.includeOptic ? 'checked' : ''} />
                      <span>Alt Kısımda Mini Optik Form</span>
                    </label>
                    <label class="checkbox-item">
                      <input type="checkbox" id="chk-inline" ${config.markAnswersInline ? 'checked' : ''} />
                      <span>Öğretmen Nüshası (Cevapları İşaretle)</span>
                    </label>`
                  : ''
              }
              <label class="checkbox-item">
                <input type="checkbox" id="chk-keypage" ${config.includeKeyPage ? 'checked' : ''} />
                <span>Ayrı Sayfada Öğretmen Cevap Anahtarı / Rubrik</span>
              </label>
            </div>

            <button type="button" class="btn btn-primary" id="btn-trigger-print-2" style="width:100%">
              <span data-icon="printer"></span> Yazdır / PDF Kaydet
            </button>
            <small style="color:var(--ink-muted)">İpucu: Yazdırma penceresinde <strong>"PDF olarak kaydet"</strong> seçerek temiz A4 PDF dosyası üretebilirsiniz.</small>
          </div>

          <div class="a4-preview-wrapper">${paperHtml}</div>
        </div>`;

      window.COG11.hydrateIcons(container);

      const triggerPrint = () => {
        const pt = document.getElementById('print-sheet');
        if (pt) pt.innerHTML = buildPaperHtml();
        window.print();
      };
      container.querySelector('#btn-trigger-print').addEventListener('click', triggerPrint);
      container.querySelector('#btn-trigger-print-2').addEventListener('click', triggerPrint);

      const shBtn = container.querySelector('#btn-shuffle-q');
      if (shBtn) shBtn.addEventListener('click', () => { config.shuffleSeed++; render(); });

      container.querySelectorAll('[data-pcat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          config.presetCat = btn.dataset.pcat;
          if (config.presetCat === 'homework') config.mode = 'homework';
          else if (config.presetCat === 'scenario') {
            config.mode = 'scenario';
            if (!config.scenarioId && scenarios[0]) applyPreset(presets.find((p) => p.id === scenarios[0].id));
          } else if (config.presetCat === 'mock') {
            config.mode = 'mock';
            if (!config.mockExamId && mocks[0]) applyPreset(presets.find((p) => p.id === 'p-' + mocks[0].id));
          } else {
            config.mode = 'standard';
          }
          render();
        });
      });

      container.querySelectorAll('[data-pick-unit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          config.selectedUnitFilter = Number(btn.dataset.pickUnit);
          render();
        });
      });

      container.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyPreset(presets.find((x) => x.id === btn.dataset.preset));
          render();
        });
      });

      const hwTopicSel = container.querySelector('#pc-hw-topic');
      if (hwTopicSel) {
        hwTopicSel.addEventListener('change', (e) => {
          const [uid, tid] = e.target.value.split('|');
          config.hwUnitId = uid;
          config.hwTopicId = tid;
          config.mode = 'homework';
          render();
        });
      }
      const hwFmtSel = container.querySelector('#pc-hw-format');
      if (hwFmtSel) {
        hwFmtSel.addEventListener('change', (e) => {
          config.hwFormat = e.target.value;
          config.mode = 'homework';
          render();
        });
      }

      const bindText = (id, key) => {
        const el = container.querySelector(id);
        if (!el) return;
        el.addEventListener('input', () => {
          config[key] = el.value;
          const html = buildPaperHtml();
          const wrap = container.querySelector('.a4-preview-wrapper');
          if (wrap) wrap.innerHTML = html;
          const pt = document.getElementById('print-sheet');
          if (pt) pt.innerHTML = html;
        });
      };
      bindText('#inp-school', 'schoolName');
      bindText('#inp-teacher', 'teacherName');
      bindText('#inp-title', 'examTitle');
      bindText('#inp-class', 'className');
      bindText('#inp-date', config.mode === 'homework' ? 'hwDueDate' : 'examDate');

      const selType = container.querySelector('#sel-type');
      if (selType) selType.addEventListener('change', (e) => { config.type = e.target.value; render(); });
      const selCount = container.querySelector('#sel-count');
      if (selCount) selCount.addEventListener('change', (e) => { config.count = Number(e.target.value); render(); });
      const selTest = container.querySelector('#sel-testno');
      if (selTest) selTest.addEventListener('change', (e) => { config.testNo = e.target.value === 'all' ? 'all' : Number(e.target.value); render(); });

      container.querySelectorAll('[data-unit-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const uid = cb.dataset.unitCheck;
          if (cb.checked) {
            if (!config.units.includes(uid)) config.units.push(uid);
          } else {
            config.units = config.units.filter((x) => x !== uid);
          }
          render();
        });
      });

      const chk2 = container.querySelector('#chk-2col');
      if (chk2) chk2.addEventListener('change', (e) => { config.cols = e.target.checked ? 2 : 1; render(); });
      const chkO = container.querySelector('#chk-optic');
      if (chkO) chkO.addEventListener('change', (e) => { config.includeOptic = e.target.checked; render(); });
      const chkI = container.querySelector('#chk-inline');
      if (chkI) chkI.addEventListener('change', (e) => { config.markAnswersInline = e.target.checked; render(); });
      const chkK = container.querySelector('#chk-keypage');
      if (chkK) chkK.addEventListener('change', (e) => { config.includeKeyPage = e.target.checked; render(); });
    }

    render();
  };
})();
