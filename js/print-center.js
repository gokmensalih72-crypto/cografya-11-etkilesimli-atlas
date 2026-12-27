(function () {
  window.COG11 = window.COG11 || {};

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const config = {
    schoolName: 'HABİBULLAH ÜSTÜN KIZ ANADOLU İMAM HATİP LİSESİ',
    teacherName: 'Salih GÖKMEN',
    academicYear: '2026–2027 EĞİTİM ÖĞRETİM YILI',
    examTitle: '1. ÜNİTE TARAMA TESTİ — COĞRAFYANIN DOĞASI',
    className: '11 / ___',
    examDate: new Date().toLocaleDateString('tr-TR'),
    type: 'mcq', // 'mcq' | 'open' | 'mixed'
    units: ['unite-1'],
    count: 10,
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

  function pickQuestions() {
    const mcqs = (window.COG11.MCQ_BANK || []).filter((q) => config.units.includes(q.unitId));
    const opens = (window.COG11.OPEN_BANK || []).filter((q) => config.units.includes(q.unitId));

    const rotate = (arr) => {
      if (!arr.length || !config.shuffleSeed) return arr.slice();
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 7 + config.shuffleSeed * 13) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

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
    const { mcqs, opens } = pickQuestions();
    const totalCount = mcqs.length + opens.length;

    const unitNames = (window.COG11.UNITS || [])
      .filter((u) => config.units.includes(u.id))
      .map((u) => `${u.number}. ${u.shortTitle}`)
      .join(' · ');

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
          </div>
        `;
      })
      .join('');

    const openHtml = opens
      .map((q) => {
        qIdx++;
        return `
          <div class="paper-q" style="margin-bottom:14px">
            <div class="paper-q-stem">${qIdx}. (${q.outcome} — ${q.points} Puan) ${escapeHtml(q.stem)}</div>
            ${
              config.markAnswersInline
                ? `<div style="margin-top:5px;padding:6px 8px;border:1px solid #333;background:#f7f7f7;font-size:9.3pt"><strong>Örnek Cevap:</strong> ${escapeHtml(q.answer)}</div>`
                : `<div class="paper-write-lines"><div class="paper-write-line"></div><div class="paper-write-line"></div><div class="paper-write-line"></div><div class="paper-write-line"></div></div>`
            }
          </div>
        `;
      })
      .join('');

    const opticHtml =
      config.includeOptic && mcqs.length > 0 && !config.markAnswersInline
        ? `
          <div style="margin-top:12px;border:1px solid #222;padding:7px 10px;break-inside:avoid">
            <div style="font-size:8.6pt;font-weight:700;margin-bottom:5px">OPTİK CEVAP FORMU (Çoktan Seçmeli Sorular)</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:8.2pt">
              ${mcqs
                .map(
                  (_, i) =>
                    `<span style="display:inline-flex;align-items:center;gap:3px;border:0.6pt solid #888;padding:2px 5px;border-radius:3px"><strong>${i + 1}.</strong> Ⓐ Ⓑ Ⓒ Ⓓ Ⓔ</span>`
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const keyPageHtml = config.includeKeyPage
      ? `
        <div class="paper-answer-key">
          <div style="text-align:center;font-weight:800;font-size:11pt;margin-bottom:6px">
            ${escapeHtml(config.schoolName)} — ÖĞRETMEN CEVAP ANAHTARI
          </div>
          <div style="text-align:center;font-size:9.2pt;margin-bottom:10px">
            ${escapeHtml(config.examTitle)} | Ders Öğretmeni: ${escapeHtml(config.teacherName)}
          </div>
          ${
            mcqs.length
              ? `
                <div style="font-weight:700;font-size:9.6pt;margin-bottom:4px">Çoktan Seçmeli Cevap Anahtarı</div>
                <div class="key-grid">
                  ${mcqs.map((q, i) => `<div class="key-cell"><strong>${i + 1}.</strong> ${LETTERS[q.correct]} <span style="font-size:7.6pt;color:#555">(${q.outcome})</span></div>`).join('')}
                </div>
              `
              : ''
          }
          ${
            opens.length
              ? `
                <div style="font-weight:700;font-size:9.6pt;margin:12px 0 6px">Açık Uçlu Sorular — Puanlama ve Örnek Cevap Anahtarı</div>
                ${opens
                  .map(
                    (q, i) => `
                      <div style="margin-bottom:7px;font-size:9.2pt">
                        <strong>Soru ${mcqs.length + i + 1} (${q.points} Puan · ${q.outcome}):</strong> ${escapeHtml(q.answer)}
                      </div>
                    `
                  )
                  .join('')}
              `
              : ''
          }
        </div>
      `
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
          <div style="margin-top:6px;padding-top:5px;border-top:0.6pt dashed #666;display:flex;justify-content:space-between;font-size:8.6pt">
            <span><strong>Kapsam:</strong> ${escapeHtml(unitNames || 'Seçili Üniteler')}</span>
            <span><strong>Toplam:</strong> ${totalCount} Soru &nbsp;|&nbsp; <strong>Puan:</strong> ......... / 100</span>
          </div>
        </div>

        ${
          totalCount === 0
            ? '<p style="text-align:center;padding:24px">Lütfen sol panelden en az bir ünite seçiniz.</p>'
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
      </div>
    `;
  }

  window.COG11.openPrintWithPreset = function (presetId) {
    const preset = (window.COG11.EXAM_PRESETS || []).find((p) => p.id === presetId);
    if (preset) {
      config.examTitle = preset.title.toUpperCase('tr-TR');
      config.type = preset.type;
      config.units = preset.units.slice();
      config.count = preset.count;
      config.cols = preset.cols;
      config.shuffleSeed = 0;
    }
    if (window.COG11.navigate) {
      window.COG11.navigate('exams-hub');
    }
  };

  window.COG11.renderPrintCenter = function (container) {
    const units = window.COG11.UNITS || [];
    const presets = window.COG11.EXAM_PRESETS || [];

    function render() {
      const paperHtml = buildPaperHtml();
      const printTarget = document.getElementById('print-sheet');
      if (printTarget) printTarget.innerHTML = paperHtml;

      container.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">ÖĞRETMEN BASKI VE ÖLÇME MERKEZİ</span>
            <h2>Yazdırılabilir A4 Tarama Testleri & MEB OYSS Yazılıları</h2>
            <p><strong>Habibullah Üstün Kız AİHL</strong> ve <strong>Salih Gökmen</strong> başlıklı hazır tarama testlerini tek tıkla yazdırın veya PDF olarak kaydedin.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn" id="btn-shuffle-q">Soruları Karıştır</button>
            <button type="button" class="btn btn-primary" id="btn-trigger-print">
              <span data-icon="printer"></span> A4 Yazdır / PDF Kaydet
            </button>
          </div>
        </div>

        <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px 18px;margin-bottom:20px">
          <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);margin-bottom:10px;letter-spacing:0.05em">HAZIR PAKETLER (TEK TIKLA SEÇ)</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            ${presets
              .map(
                (p) => `
                  <button type="button" class="btn btn-sm ${config.examTitle === p.title.toUpperCase('tr-TR') ? 'btn-primary' : ''}" data-preset="${p.id}">
                    ${p.title}
                  </button>
                `
              )
              .join('')}
          </div>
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

            <div class="form-group">
              <label for="inp-title">Sınav / Tarama Başlığı</label>
              <input id="inp-title" type="text" value="${escapeHtml(config.examTitle)}" />
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="form-group">
                <label for="inp-class">Sınıf / Şube</label>
                <input id="inp-class" type="text" value="${escapeHtml(config.className)}" />
              </div>
              <div class="form-group">
                <label for="inp-date">Tarih</label>
                <input id="inp-date" type="text" value="${escapeHtml(config.examDate)}" />
              </div>
            </div>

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
                  ${[6, 8, 10, 12, 15, 20, 25].map((n) => `<option value="${n}" ${config.count === n ? 'selected' : ''}>${n} Soru</option>`).join('')}
                </select>
              </div>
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
                      </label>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="checkbox-grid" style="border-top:1px solid var(--border);padding-top:10px">
              <label class="checkbox-item">
                <input type="checkbox" id="chk-2col" ${config.cols === 2 ? 'checked' : ''} />
                <span>2 Sütunlu A4 Test Düzeni (Kağıt Tasarrufu)</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" id="chk-optic" ${config.includeOptic ? 'checked' : ''} />
                <span>Alt Kısımda Mini Optik Cevap Formu</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" id="chk-keypage" ${config.includeKeyPage ? 'checked' : ''} />
                <span>Ayrı Sayfada Öğretmen Cevap Anahtarı</span>
              </label>
              <label class="checkbox-item">
                <input type="checkbox" id="chk-inline" ${config.markAnswersInline ? 'checked' : ''} />
                <span>Öğretmen Nüshası (Doğru Cevapları İşaretle)</span>
              </label>
            </div>

            <button type="button" class="btn btn-primary" id="btn-trigger-print-2" style="width:100%">
              <span data-icon="printer"></span> Yazdır / PDF Kaydet
            </button>
            <small style="color:var(--ink-muted)">İpucu: Yazdırma penceresinde <strong>"PDF olarak kaydet"</strong> seçerek temiz A4 PDF dosyası üretebilir veya doğrudan fotokopi çıktısı alabilirsiniz.</small>
          </div>

          <div class="a4-preview-wrapper">
            ${paperHtml}
          </div>
        </div>
      `;

      window.COG11.hydrateIcons(container);

      const triggerPrint = () => {
        const pt = document.getElementById('print-sheet');
        if (pt) pt.innerHTML = buildPaperHtml();
        window.print();
      };

      container.querySelector('#btn-trigger-print').addEventListener('click', triggerPrint);
      container.querySelector('#btn-trigger-print-2').addEventListener('click', triggerPrint);
      container.querySelector('#btn-shuffle-q').addEventListener('click', () => {
        config.shuffleSeed++;
        render();
      });

      container.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = presets.find((x) => x.id === btn.dataset.preset);
          if (!p) return;
          config.examTitle = p.title.toUpperCase('tr-TR');
          config.type = p.type;
          config.units = p.units.slice();
          config.count = p.count;
          config.cols = p.cols;
          config.shuffleSeed = 0;
          render();
        });
      });

      const bindText = (id, key) => {
        const el = container.querySelector(id);
        if (!el) return;
        el.addEventListener('input', () => {
          config[key] = el.value;
          const wrap = container.querySelector('.a4-preview-wrapper');
          const html = buildPaperHtml();
          if (wrap) wrap.innerHTML = html;
          const pt = document.getElementById('print-sheet');
          if (pt) pt.innerHTML = html;
        });
      };

      bindText('#inp-school', 'schoolName');
      bindText('#inp-teacher', 'teacherName');
      bindText('#inp-title', 'examTitle');
      bindText('#inp-class', 'className');
      bindText('#inp-date', 'examDate');

      container.querySelector('#sel-type').addEventListener('change', (e) => {
        config.type = e.target.value;
        render();
      });
      container.querySelector('#sel-count').addEventListener('change', (e) => {
        config.count = Number(e.target.value);
        render();
      });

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

      container.querySelector('#chk-2col').addEventListener('change', (e) => {
        config.cols = e.target.checked ? 2 : 1;
        render();
      });
      container.querySelector('#chk-optic').addEventListener('change', (e) => {
        config.includeOptic = e.target.checked;
        render();
      });
      container.querySelector('#chk-keypage').addEventListener('change', (e) => {
        config.includeKeyPage = e.target.checked;
        render();
      });
      container.querySelector('#chk-inline').addEventListener('change', (e) => {
        config.markAnswersInline = e.target.checked;
        render();
      });
    }

    render();
  };
})();
