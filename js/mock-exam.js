/* Süreli Genel Deneme Sınavları & Eksik Kazanım Raporu */
(function () {
  window.COG11 = window.COG11 || {};
  const HISTORY_KEY = 'cog11_mock_history_v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  let timerId = null;

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveHistory(hist) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(hist));
    } catch (_) {}
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, sec | 0);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function findTopicLocation(outcomeCode) {
    const units = window.COG11.UNITS || [];
    for (const u of units) {
      const idx = u.topics.findIndex((t) => t.code === outcomeCode);
      if (idx >= 0) return { unit: u, topicIndex: idx, topic: u.topics[idx] };
    }
    return null;
  }

  window.COG11.renderMockExams = function (main) {
    stopTimer();
    const exams = window.COG11.MOCK_EXAMS || [];
    const bank = window.COG11.MCQ_BANK || [];
    const units = window.COG11.UNITS || [];
    let activeExam = null;
    let questions = [];
    let answers = {};
    let flags = {};
    let currentIdx = 0;
    let viewMode = 'single'; // 'single' | 'all'
    let secondsLeft = 0;
    let paused = false;
    let finishedResult = null;

    function startExam(exam) {
      activeExam = exam;
      questions = exam.questionIds
        .map((id) => bank.find((q) => q.id === id))
        .filter(Boolean);
      answers = {};
      flags = {};
      currentIdx = 0;
      viewMode = 'single';
      secondsLeft = exam.durationMin * 60;
      paused = false;
      finishedResult = null;
      stopTimer();
      timerId = setInterval(() => {
        if (paused || !activeExam || finishedResult) return;
        secondsLeft--;
        const tEl = main.querySelector('#mock-timer-val');
        if (tEl) {
          tEl.textContent = formatTime(secondsLeft);
          tEl.parentElement.classList.toggle('low-time', secondsLeft <= 120);
        }
        if (secondsLeft <= 0) {
          finishExam();
        }
      }, 1000);
      render();
    }

    function finishExam() {
      stopTimer();
      let correct = 0;
      let wrong = 0;
      let blank = 0;
      const byUnit = {};
      const byOutcome = {};

      questions.forEach((q) => {
        if (!byUnit[q.unitId]) byUnit[q.unitId] = { correct: 0, total: 0 };
        if (!byOutcome[q.outcome]) byOutcome[q.outcome] = { correct: 0, total: 0, unitId: q.unitId };
        byUnit[q.unitId].total++;
        byOutcome[q.outcome].total++;

        const pick = answers[q.id];
        if (pick === undefined) blank++;
        else if (pick === q.correct) {
          correct++;
          byUnit[q.unitId].correct++;
          byOutcome[q.outcome].correct++;
        } else wrong++;
      });

      const total = questions.length || 1;
      const pct = Math.round((correct / total) * 100);
      const elapsedSec = activeExam.durationMin * 60 - Math.max(0, secondsLeft);
      const weakOutcomes = Object.entries(byOutcome)
        .filter(([, s]) => Math.round((s.correct / s.total) * 100) < 70)
        .map(([code]) => code);

      const hist = loadHistory();
      const prev = hist[activeExam.id] || { attempts: 0, bestPct: 0 };
      hist[activeExam.id] = {
        attempts: prev.attempts + 1,
        bestPct: Math.max(prev.bestPct, pct),
        lastPct: pct,
        lastDate: new Date().toLocaleDateString('tr-TR'),
        correct,
        wrong,
        blank,
        weakOutcomes
      };
      saveHistory(hist);

      finishedResult = { correct, wrong, blank, pct, elapsedSec, byUnit, byOutcome, weakOutcomes };
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderList() {
      const hist = loadHistory();
      main.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">ÖLÇME VE DEĞERLENDİRME · SÜRELİ DENEMELER</span>
            <h2>Genel Deneme Sınavları (3 Tam Test)</h2>
            <p>1. dönem, 2. dönem ve yıl sonu genel denemeleriyle kendinizi süreli test edin; ünite ve kazanım bazlı <strong>Eksik Kazanım Raporu</strong> alın.</p>
          </div>
        </div>

        <div class="mock-grid">
          ${exams
            .map((ex) => {
              const h = hist[ex.id];
              return `
                <article class="mock-card">
                  <div class="mock-card-head">
                    <span class="activity-badge">${ex.questionIds.length} Soru · ${ex.durationMin} Dakika</span>
                    ${h ? `<span class="meta-pill" style="background:var(--emerald-soft);color:var(--emerald)">En İyi: %${h.bestPct}</span>` : '<span class="meta-pill">Henüz Çözülmedi</span>'}
                  </div>
                  <h3>${ex.title}</h3>
                  <p>${ex.description}</p>
                  ${
                    h
                      ? `<div class="mock-prev-meta">Son Deneme (${h.lastDate}): <strong>%${h.lastPct}</strong> (${h.correct}D / ${h.wrong}Y / ${h.blank}B) · Toplam: ${h.attempts} deneme</div>`
                      : ''
                  }
                  <div class="mock-card-actions">
                    <button type="button" class="btn btn-primary" data-start-mock="${ex.id}">⏱️ Sınava Başla</button>
                    <button type="button" class="btn" data-print-mock="${ex.id}">🖨️ A4 PDF Yazdır</button>
                  </div>
                </article>`;
            })
            .join('')}
        </div>`;

      main.querySelectorAll('[data-start-mock]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ex = exams.find((x) => x.id === btn.dataset.startMock);
          if (ex) startExam(ex);
        });
      });
      main.querySelectorAll('[data-print-mock]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.COG11.openPrintWithMock) window.COG11.openPrintWithMock(btn.dataset.printMock);
        });
      });
    }

    function renderActive() {
      const answeredCount = Object.keys(answers).length;
      const qListToShow = viewMode === 'all' ? questions : [questions[currentIdx]];

      main.innerHTML = `
        <div class="mock-shell">
          <div class="mock-topbar">
            <div>
              <strong>${activeExam.title}</strong>
              <small style="display:block;color:var(--ink-muted)">Cevaplanan: ${answeredCount} / ${questions.length}</small>
            </div>
            <div class="mock-timer ${secondsLeft <= 120 ? 'low-time' : ''}">
              ⏱️ <span id="mock-timer-val">${formatTime(secondsLeft)}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm" id="mock-pause">${paused ? '▶ Devam' : '⏸ Duraklat'}</button>
              <button type="button" class="btn btn-sm" id="mock-toggle-view">${viewMode === 'single' ? 'Tümünü Gör' : 'Tek Soru'}</button>
              <button type="button" class="btn btn-sm btn-primary" id="mock-finish">✓ Sınavı Bitir</button>
              <button type="button" class="btn btn-sm" id="mock-cancel">Çık</button>
            </div>
          </div>

          <div class="mock-palette">
            ${questions
              .map((q, i) => {
                const cls = [
                  i === currentIdx && viewMode === 'single' ? 'current' : '',
                  answers[q.id] !== undefined ? 'answered' : '',
                  flags[q.id] ? 'flagged' : ''
                ].join(' ');
                return `<button type="button" class="palette-btn ${cls}" data-go-q="${i}">${i + 1}</button>`;
              })
              .join('')}
          </div>

          <div class="mock-stage">
            ${qListToShow
              .map((q) => {
                const idx = questions.indexOf(q);
                const pick = answers[q.id];
                return `
                  <div class="quiz-q-card">
                    <div class="quiz-q-meta">
                      <span><strong>Soru ${idx + 1} / ${questions.length}</strong> · ${q.outcome}</span>
                      <button type="button" class="btn btn-sm ${flags[q.id] ? 'btn-terracotta' : ''}" data-flag-q="${q.id}">
                        ${flags[q.id] ? '🚩 İşaretli' : '⚐ Sonra Bak'}
                      </button>
                    </div>
                    <p class="quiz-stem">${q.stem}</p>
                    <div class="quiz-options">
                      ${q.options
                        .map(
                          (opt, oi) => `
                            <button type="button" class="quiz-opt ${pick === oi ? 'selected-mock' : ''}" data-mopt="${q.id}:${oi}">
                              <span class="opt-letter">${LETTERS[oi]}</span>
                              <span>${opt}</span>
                            </button>`
                        )
                        .join('')}
                    </div>
                  </div>`;
              })
              .join('')}

            ${
              viewMode === 'single'
                ? `
                  <div style="display:flex;justify-content:space-between;gap:10px;margin-top:12px">
                    <button type="button" class="btn" id="mock-prev" ${currentIdx === 0 ? 'disabled' : ''}>← Önceki Soru</button>
                    ${
                      currentIdx < questions.length - 1
                        ? '<button type="button" class="btn btn-primary" id="mock-next">Sonraki Soru →</button>'
                        : '<button type="button" class="btn btn-emerald" id="mock-finish-bottom">✓ Sınavı Bitir ve Değerlendir</button>'
                    }
                  </div>`
                : ''
            }
          </div>
        </div>`;

      main.querySelector('#mock-pause').addEventListener('click', () => {
        paused = !paused;
        render();
      });
      main.querySelector('#mock-toggle-view').addEventListener('click', () => {
        viewMode = viewMode === 'single' ? 'all' : 'single';
        render();
      });
      main.querySelector('#mock-finish').addEventListener('click', finishExam);
      const fb = main.querySelector('#mock-finish-bottom');
      if (fb) fb.addEventListener('click', finishExam);
      main.querySelector('#mock-cancel').addEventListener('click', () => {
        stopTimer();
        activeExam = null;
        render();
      });

      main.querySelectorAll('[data-go-q]').forEach((b) => {
        b.addEventListener('click', () => {
          currentIdx = Number(b.dataset.goQ);
          viewMode = 'single';
          render();
        });
      });

      main.querySelectorAll('[data-flag-q]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.dataset.flagQ;
          flags[id] = !flags[id];
          render();
        });
      });

      main.querySelectorAll('[data-mopt]').forEach((b) => {
        b.addEventListener('click', () => {
          const [qid, oi] = b.dataset.mopt.split(':');
          answers[qid] = Number(oi);
          render();
        });
      });

      const prevBtn = main.querySelector('#mock-prev');
      if (prevBtn) prevBtn.addEventListener('click', () => { currentIdx--; render(); });
      const nextBtn = main.querySelector('#mock-next');
      if (nextBtn) nextBtn.addEventListener('click', () => { currentIdx++; render(); });
    }

    function renderResult() {
      const r = finishedResult;
      const unitRows = Object.entries(r.byUnit).map(([uid, stat]) => {
        const u = units.find((x) => x.id === uid);
        const pct = Math.round((stat.correct / stat.total) * 100);
        return { title: u ? `${u.number}. ${u.shortTitle}` : uid, pct, stat };
      });
      const outcomeRows = Object.entries(r.byOutcome).map(([code, stat]) => {
        const pct = Math.round((stat.correct / stat.total) * 100);
        const loc = findTopicLocation(code);
        return { code, pct, stat, loc };
      });

      main.innerHTML = `
        <div class="section-head">
          <div>
            <span class="kicker">DENEME SINAVI SONUÇ RAPORU</span>
            <h2>${activeExam.title}</h2>
            <p>Geçen süre: <strong>${formatTime(r.elapsedSec)}</strong> · Başarı oranınız ünite ve kazanım bazında aşağıda analiz edilmiştir.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn" id="res-back">← Deneme Listesi</button>
            <button type="button" class="btn" id="res-retry">Yeniden Çöz</button>
            <button type="button" class="btn btn-primary" id="res-print">🖨️ A4 PDF Yazdır</button>
          </div>
        </div>

        <section class="stats-strip">
          <div class="stat-tile"><strong>%${r.pct}</strong><span>Başarı Yüzdesi</span><small>${r.pct >= 70 ? 'Tebrikler, güçlü performans!' : 'Eksik kazanımları tekrar edin.'}</small></div>
          <div class="stat-tile"><strong style="color:var(--emerald)">${r.correct}</strong><span>Doğru Sayısı</span><small>Toplam ${questions.length} soru</small></div>
          <div class="stat-tile"><strong style="color:var(--crimson)">${r.wrong}</strong><span>Yanlış Sayısı</span><small>Çözümleri aşağıda inceleyin</small></div>
          <div class="stat-tile"><strong>${r.blank}</strong><span>Boş Bırakılan</span><small>Zaman yönetimi göstergesi</small></div>
        </section>

        <div class="activity-card">
          <h3>📊 Ünite Bazlı Başarı Yüzdesi</h3>
          ${unitRows
            .map(
              (row) => `
                <div class="metric-bar-row">
                  <div class="metric-bar-head"><span>${row.title}</span><span>${row.stat.correct}/${row.stat.total} (%${row.pct})</span></div>
                  <div class="metric-track"><div class="metric-fill" style="width:${row.pct}%;background:${row.pct >= 70 ? 'var(--emerald)' : row.pct >= 50 ? 'var(--ochre)' : 'var(--crimson)'}"></div></div>
                </div>`
            )
            .join('')}
        </div>

        <div class="activity-card">
          <h3>🎯 Eksik Kazanım Raporu (%70 Altı Öncelikli Tekrar)</h3>
          <div class="data-table-wrap">
            <table class="data-table outcome-report-table">
              <thead><tr><th>Kazanım</th><th>Konu</th><th>Başarı</th><th>Durum</th><th>Eylem</th></tr></thead>
              <tbody>
                ${outcomeRows
                  .map(
                    (o) => `
                      <tr class="${o.pct < 70 ? 'weak-row' : ''}">
                        <td><strong>${o.code}</strong></td>
                        <td>${o.loc ? o.loc.topic.title : '—'}</td>
                        <td>${o.stat.correct}/${o.stat.total} (%${o.pct})</td>
                        <td>${o.pct < 70 ? '<span class="weak-badge">Tekrar Önerilir</span>' : '<span class="ok-badge">Yeterli</span>'}</td>
                        <td>${o.loc ? `<button type="button" class="btn btn-sm ${o.pct < 70 ? 'btn-primary' : ''}" data-goto-unit="${o.loc.unit.number}" data-goto-tidx="${o.loc.topicIndex}">Konuya Git →</button>` : ''}</td>
                      </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="activity-card">
          <h3>📝 Soru Bazlı Çözüm İncelemesi</h3>
          ${questions
            .map((q, i) => {
              const pick = answers[q.id];
              const ok = pick === q.correct;
              return `
                <details class="open-q-item" ${!ok ? 'open' : ''}>
                  <summary>
                    <span><strong>Soru ${i + 1} (${q.outcome}):</strong> ${pick === undefined ? '⚪ Boş' : ok ? '✅ Doğru' : '❌ Yanlış'} — ${q.stem.slice(0, 72)}…</span>
                  </summary>
                  <div class="open-q-answer">
                    <p style="margin:0 0 4px"><strong>Soru:</strong> ${q.stem}</p>
                    <p style="margin:0 0 4px"><strong>Doğru Cevap:</strong> ${LETTERS[q.correct]}) ${q.options[q.correct]} ${pick !== undefined && !ok ? `· <em>Sizin seçiminiz: ${LETTERS[pick]}</em>` : ''}</p>
                    <p style="margin:0"><strong>Açıklama:</strong> ${q.explanation}</p>
                  </div>
                </details>`;
            })
            .join('')}
        </div>`;

      main.querySelector('#res-back').addEventListener('click', () => { activeExam = null; finishedResult = null; render(); });
      main.querySelector('#res-retry').addEventListener('click', () => startExam(activeExam));
      main.querySelector('#res-print').addEventListener('click', () => {
        if (window.COG11.openPrintWithMock) window.COG11.openPrintWithMock(activeExam.id);
      });
      main.querySelectorAll('[data-goto-unit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.COG11.openUnitTab(Number(btn.dataset.gotoUnit), 'lesson', Number(btn.dataset.gotoTidx));
        });
      });
    }

    function render() {
      if (!activeExam) renderList();
      else if (finishedResult) renderResult();
      else renderActive();
    }

    render();
  };
})();
