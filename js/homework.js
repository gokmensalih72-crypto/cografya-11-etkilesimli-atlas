/* Konu Sonu Yazdırılabilir Ödevlendirme Modülü */
(function () {
  window.COG11 = window.COG11 || {};
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function gatherTopicQuestions(unit, topic, format) {
    const allMcq = window.COG11.MCQ_BANK || [];
    const topicMcqs = allMcq.filter((q) => q.topicId === topic.id);
    const otherUnitMcqs = allMcq.filter((q) => q.unitId === unit.id && q.topicId !== topic.id);
    const opens = (window.COG11.OPEN_BANK || []).filter((q) => q.topicId === topic.id).slice(0, 3);
    const tfs = ((unit.activities && unit.activities.trueFalse) || []).slice(0, 5);

    if (format === 'mcq20') {
      const picked = topicMcqs.slice(0, 20);
      const supplemented = picked.length < 20 ? otherUnitMcqs.slice(0, 20 - picked.length) : [];
      return {
        mcqs: picked.concat(supplemented),
        supplementedCount: supplemented.length,
        tfs: [],
        opens: [],
        includeTask: false
      };
    }

    if (format === 'classic') {
      return { mcqs: [], supplementedCount: 0, tfs, opens, includeTask: Boolean(topic.homeworkTask) };
    }

    // default 'mixed': 12 konu testi + 5 D/Y + 3 açık uçlu = 20 soru (+ araştırma görevi)
    return {
      mcqs: topicMcqs.slice(0, 12),
      supplementedCount: 0,
      tfs,
      opens,
      includeTask: Boolean(topic.homeworkTask)
    };
  }

  function buildTopicHomeworkHtml(unit, topic, opts) {
    opts = opts || {};
    const school = opts.schoolName || 'HABİBULLAH ÜSTÜN KIZ ANADOLU İMAM HATİP LİSESİ';
    const teacher = opts.teacherName || 'Salih GÖKMEN';
    const format = opts.format || 'mixed';
    const dueDate = opts.dueDate || '.... / .... / 202..';
    const includeKey = opts.includeKey !== false;

    const data = gatherTopicQuestions(unit, topic, format);
    const totalCount = data.mcqs.length + data.tfs.length + data.opens.length;
    const formatLabel =
      format === 'mcq20'
        ? '20 Soruluk Konu Tarama Testi Ödevi'
        : format === 'classic'
        ? 'Klasik Yazılı & Araştırma Ödevi'
        : 'Karma Ödev Kâğıdı (Test + D/Y + Açık Uçlu)';

    let qNo = 0;

    const mcqHtml = data.mcqs.length
      ? `
        <div class="hw-print-sec-title">
          BÖLÜM A — ÇOKTAN SEÇMELİ SORULAR (${data.mcqs.length} Soru${data.supplementedCount ? ` · ${data.supplementedCount} pekiştirici ünite sorusu dahil` : ''})
        </div>
        <div class="paper-questions-2col">
          ${data.mcqs
            .map((q) => {
              qNo++;
              return `
                <div class="paper-q">
                  <div class="paper-q-stem">${qNo}. ${esc(q.stem)}${q.topicId !== topic.id ? ` <span style="font-size:7.6pt;color:#555">[${esc(q.outcome)}]</span>` : ''}</div>
                  <ul class="paper-opts">
                    ${q.options.map((opt, oi) => `<li><strong>${LETTERS[oi]})</strong> ${esc(opt)}</li>`).join('')}
                  </ul>
                </div>`;
            })
            .join('')}
        </div>`
      : '';

    const tfHtml = data.tfs.length
      ? `
        <div class="hw-print-sec-title">BÖLÜM ${data.mcqs.length ? 'B' : 'A'} — DOĞRU / YANLIŞ (${data.tfs.length} Soru)</div>
        <table class="hw-tf-table">
          <thead><tr><th style="width:36px">No</th><th>İfade</th><th style="width:42px">D</th><th style="width:42px">Y</th></tr></thead>
          <tbody>
            ${data.tfs
              .map((t) => {
                qNo++;
                return `<tr><td style="text-align:center"><strong>${qNo}</strong></td><td>${esc(t.statement)}</td><td style="text-align:center">( &nbsp; )</td><td style="text-align:center">( &nbsp; )</td></tr>`;
              })
              .join('')}
          </tbody>
        </table>`
      : '';

    const openHtml = data.opens.length
      ? `
        <div class="hw-print-sec-title">BÖLÜM ${data.mcqs.length && data.tfs.length ? 'C' : data.mcqs.length || data.tfs.length ? 'B' : 'A'} — AÇIK UÇLU ÖDEV SORULARI (${data.opens.length} Soru)</div>
        ${data.opens
          .map((q) => {
            qNo++;
            return `
              <div class="paper-q" style="margin-bottom:10px">
                <div class="paper-q-stem">${qNo}. (${esc(q.outcome)} · ${q.points} Puan) ${esc(q.stem)}</div>
                <div class="paper-write-lines">
                  <div class="paper-write-line"></div>
                  <div class="paper-write-line"></div>
                  <div class="paper-write-line"></div>
                </div>
              </div>`;
          })
          .join('')}`
      : '';

    const taskHtml =
      data.includeTask && topic.homeworkTask
        ? `
          <div class="hw-task-box">
            <strong>ARAŞTIRMA / GÖZLEM GÖREVİ:</strong> ${esc(topic.homeworkTask)}
            <div class="paper-write-lines" style="margin-top:6px">
              <div class="paper-write-line"></div>
              <div class="paper-write-line"></div>
            </div>
          </div>`
        : '';

    const opticHtml = data.mcqs.length
      ? `
        <div style="margin-top:10px;border:1px solid #222;padding:6px 8px;break-inside:avoid">
          <div style="font-size:8.4pt;font-weight:700;margin-bottom:4px">OPTİK CEVAP ŞERİDİ (Çoktan Seçmeli)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:8pt">
            ${data.mcqs.map((_, i) => `<span style="display:inline-flex;align-items:center;gap:2px;border:0.6pt solid #888;padding:1px 4px;border-radius:3px"><strong>${i + 1}.</strong> Ⓐ Ⓑ Ⓒ Ⓓ Ⓔ</span>`).join('')}
          </div>
        </div>`
      : '';

    const keyPageHtml = includeKey
      ? `
        <div class="paper-answer-key">
          <div style="text-align:center;font-weight:800;font-size:11pt;margin-bottom:4px">${esc(school)} — ÖDEV CEVAP ANAHTARI</div>
          <div style="text-align:center;font-size:9pt;margin-bottom:10px">${esc(topic.code)} · ${esc(topic.title)} | Öğretmen: ${esc(teacher)}</div>
          ${
            data.mcqs.length
              ? `
                <div style="font-weight:700;font-size:9.4pt;margin-bottom:4px">Çoktan Seçmeli Cevaplar</div>
                <div class="key-grid">
                  ${data.mcqs.map((q, i) => `<div class="key-cell"><strong>${i + 1}.</strong> ${LETTERS[q.correct]} <span style="font-size:7.4pt;color:#555">(${esc(q.outcome)})</span></div>`).join('')}
                </div>`
              : ''
          }
          ${
            data.tfs.length
              ? `
                <div style="font-weight:700;font-size:9.4pt;margin:10px 0 4px">Doğru / Yanlış Cevapları</div>
                <div class="key-grid">
                  ${data.tfs.map((t, i) => `<div class="key-cell"><strong>${data.mcqs.length + i + 1}.</strong> ${t.answer ? 'D (Doğru)' : 'Y (Yanlış)'}</div>`).join('')}
                </div>`
              : ''
          }
          ${
            data.opens.length
              ? `
                <div style="font-weight:700;font-size:9.4pt;margin:10px 0 4px">Açık Uçlu Örnek Cevaplar ve Puanlama Rubriği</div>
                ${data.opens
                  .map(
                    (q, i) => `
                      <div style="margin-bottom:7px;font-size:8.9pt">
                        <strong>Soru ${data.mcqs.length + data.tfs.length + i + 1} (${q.points}p · ${esc(q.outcome)}):</strong> ${esc(q.answer)}
                        ${q.rubric ? `<br><em style="color:#444">Rubrik: ${esc(q.rubric)}</em>` : ''}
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
            <div class="meb-line">T.C. MİLLÎ EĞİTİM BAKANLIĞI · 2026–2027 EĞİTİM ÖĞRETİM YILI</div>
            <div class="school-line">${esc(school)}</div>
            <div class="exam-title-line">11. SINIF COĞRAFYA — KONU SONU ÖDEVLENDİRME KÂĞIDI</div>
          </div>
          <div class="paper-meta-grid">
            <div><strong>Adı Soyadı:</strong> ......................................</div>
            <div><strong>Sınıf / No:</strong> 11 / ___ &nbsp; <strong>No:</strong> .....</div>
            <div><strong>Teslim Tarihi:</strong> ${esc(dueDate)}</div>
          </div>
          <div style="margin-top:5px;padding-top:4px;border-top:0.6pt dashed #666;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;font-size:8.4pt">
            <span><strong>Konu:</strong> ${esc(topic.code)} · ${esc(topic.title)} (${esc(topic.pages)})</span>
            <span><strong>Tür:</strong> ${esc(formatLabel)} · ${totalCount} Soru</span>
          </div>
        </div>
        ${mcqHtml}
        ${tfHtml}
        ${openHtml}
        ${taskHtml}
        ${opticHtml}
        <div class="paper-footer">
          <span><strong>Okul:</strong> ${esc(school)}</span>
          <span>İyi çalışmalar dilerim. &nbsp;|&nbsp; <strong>${esc(teacher)}</strong> — Coğrafya Öğretmeni</span>
        </div>
        ${keyPageHtml}
      </div>`;
  }

  function renderTopicHomework(container, unit, topic) {
    if (!container || !unit || !topic) return;
    const topicMcqs = (window.COG11.MCQ_BANK || []).filter((q) => q.topicId === topic.id);
    const topicOpens = (window.COG11.OPEN_BANK || []).filter((q) => q.topicId === topic.id);

    let format = 'mixed';
    let includeKey = true;
    let dueDate = '';

    function draw() {
      const preview = gatherTopicQuestions(unit, topic, format);
      container.innerHTML = `
        <section class="homework-card">
          <div class="hw-head">
            <div>
              <span class="activity-badge">Konu Sonu Ödevlendirme · Çıktı Alınabilir</span>
              <h3>${topic.code} — Ödevlendirme Soruları ve Çalışma Kâğıdı</h3>
              <p>Bu konu için <strong>${topicMcqs.length} çoktan seçmeli</strong>, <strong>${topicOpens.length} açık uçlu</strong> soru${topic.homeworkTask ? ' ve <strong>1 araştırma görevi</strong>' : ''} hazır. Öğrencilere dağıtmak için tek tıkla A4 PDF çıktısı alın.</p>
            </div>
          </div>

          <div class="hw-controls">
            <label class="hw-field">
              <span>Ödev Biçimi</span>
              <select class="hw-format">
                <option value="mixed" ${format === 'mixed' ? 'selected' : ''}>Karma Ödev (20 Soru: 12 Test + 5 D/Y + 3 Açık Uçlu)</option>
                <option value="mcq20" ${format === 'mcq20' ? 'selected' : ''}>Konu Tarama Testi Ödevi (20 Çoktan Seçmeli)</option>
                <option value="classic" ${format === 'classic' ? 'selected' : ''}>Klasik Yazılı Ödevi (D/Y + Açık Uçlu + Araştırma)</option>
              </select>
            </label>
            <label class="hw-field">
              <span>Teslim Tarihi (İsteğe Bağlı)</span>
              <input type="text" class="hw-due" value="${esc(dueDate)}" placeholder="Örn. 15.11.2026" />
            </label>
            <label class="hw-check">
              <input type="checkbox" class="hw-key" ${includeKey ? 'checked' : ''} />
              <span>Ayrı sayfada öğretmen cevap anahtarını ekle</span>
            </label>
          </div>

          ${
            topic.homeworkTask
              ? `<div class="hw-mini-task"><strong>📌 Araştırma / Gözlem Görevi:</strong> ${esc(topic.homeworkTask)}</div>`
              : ''
          }

          <div class="hw-summary-pills">
            <span class="meta-pill">${preview.mcqs.length} Çoktan Seçmeli</span>
            ${preview.tfs.length ? `<span class="meta-pill">${preview.tfs.length} Doğru/Yanlış</span>` : ''}
            ${preview.opens.length ? `<span class="meta-pill">${preview.opens.length} Açık Uçlu</span>` : ''}
            ${preview.includeTask ? '<span class="meta-pill">1 Araştırma Görevi</span>' : ''}
            ${preview.supplementedCount ? `<span class="meta-pill">(${preview.supplementedCount} tamamlayıcı ünite sorusu)</span>` : ''}
          </div>

          <div class="hw-actions">
            <button type="button" class="btn btn-primary hw-print-btn">🖨️ Ödevi A4 Yazdır / PDF Kaydet</button>
            <button type="button" class="btn hw-center-btn">⚙️ Baskı Merkezinde Özelleştir</button>
            <button type="button" class="btn hw-proj-btn">📽️ Ödev Sorularını Tahtaya Yansıt</button>
          </div>
        </section>`;

      container.querySelector('.hw-format').addEventListener('change', (e) => {
        format = e.target.value;
        draw();
      });
      container.querySelector('.hw-due').addEventListener('input', (e) => {
        dueDate = e.target.value;
      });
      container.querySelector('.hw-key').addEventListener('change', (e) => {
        includeKey = e.target.checked;
      });

      container.querySelector('.hw-print-btn').addEventListener('click', () => {
        const pt = document.getElementById('print-sheet');
        if (pt) {
          pt.innerHTML = buildTopicHomeworkHtml(unit, topic, {
            format,
            dueDate: dueDate || '.... / .... / 202..',
            includeKey
          });
        }
        window.print();
      });

      container.querySelector('.hw-center-btn').addEventListener('click', () => {
        if (window.COG11.openHomeworkInPrintCenter) {
          window.COG11.openHomeworkInPrintCenter(unit.id, topic.id, format);
        }
      });

      container.querySelector('.hw-proj-btn').addEventListener('click', () => {
        if (window.COG11.openProjector && topicMcqs.length) {
          window.COG11.openProjector(topicMcqs.slice(0, 20), 0);
        }
      });
    }

    draw();
  }

  window.COG11.gatherTopicQuestions = gatherTopicQuestions;
  window.COG11.buildTopicHomeworkHtml = buildTopicHomeworkHtml;
  window.COG11.renderTopicHomework = renderTopicHomework;
})();
