/* Pekiştirme Soruları + Soru Projektör Modu (Tahtaya Yansıt) */
(function () {
  window.COG11 = window.COG11 || {};
  const KEY = 'cog11_reinforce_v1';
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  const strip = (h) => { const d = document.createElement('div'); d.innerHTML = String(h || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);
  const firstSentence = (s) => cut((s.match(/^.+?[.!?](\s|$)/) || [s])[0].trim(), 140);
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const ABC = ['A', 'B', 'C', 'D', 'E'];

  function findTopic(uid, tid) {
    const u = (window.COG11.UNITS || []).find((x) => x.id === uid);
    return u ? { unit: u, topic: u.topics.find((t) => t.id === tid) } : {};
  }

  function statementsOf(sec) {
    const out = [];
    (sec.bullets || []).forEach((b) => out.push(cut(strip(b), 130)));
    (sec.paragraphs || []).forEach((p) => out.push(firstSentence(strip(p))));
    return out.filter((s) => s.length > 15);
  }

  function tfQ(item, id) {
    return { id, type: 'tf', stem: item.statement, options: ['Doğru', 'Yanlış'], correct: item.answer ? 0 : 1, explanation: item.explanation };
  }

  function buildSectionQuestions(unit, topic, secIdx) {
    const qs = [];
    const sec = topic.sections[secIdx];
    if (sec) {
      const mine = statementsOf(sec);
      if (mine.length) {
        const right = mine[0];
        const pool = [];
        unit.topics.forEach((t) => t.sections.forEach((s, i) => { if (!(t === topic && i === secIdx)) statementsOf(s).forEach((x) => pool.push(x)); }));
        const dis = [];
        const start = hash(sec.heading) % Math.max(1, pool.length);
        for (let k = 0; k < pool.length && dis.length < 3; k++) {
          const c = pool[(start + k * 3) % pool.length];
          if (!dis.includes(c) && c !== right) dis.push(c);
        }
        if (dis.length === 3) {
          const pos = hash(topic.id + secIdx) % 4;
          const opts = dis.slice(); opts.splice(pos, 0, right);
          qs.push({ id: `${topic.id}-s${secIdx}-a`, type: 'mcq', stem: `“${strip(sec.heading)}” başlığı altında ele alınan bilgi aşağıdakilerden hangisidir?`, options: opts, correct: pos, explanation: `Doğru yanıt: “${right}” — bu ifade konu anlatımındaki “${strip(sec.heading)}” bölümünde yer alır.` });
        }
      }
    }
    const tf = (unit.activities && unit.activities.trueFalse) || [];
    if (tf.length) qs.push(tfQ(tf[secIdx % tf.length], `${topic.id}-s${secIdx}-tf`));
    const mcqs = (window.COG11.MCQ_BANK || []).filter((q) => q.unitId === unit.id && q.outcome === topic.code);
    if (mcqs.length) { const q = mcqs[secIdx % mcqs.length]; qs.push({ id: q.id + '-r', type: 'mcq', stem: q.stem, options: q.options, correct: q.correct, explanation: q.explanation }); }
    return qs;
  }

  function buildTopicQuestions(unit, topic) {
    const qs = [];
    const tf = (unit.activities && unit.activities.trueFalse) || [];
    tf.forEach((t, i) => qs.push(tfQ(t, `${topic.id}-t${i}`)));
    (window.COG11.MCQ_BANK || []).filter((q) => q.unitId === unit.id && q.outcome === topic.code).forEach((q) => qs.push({ id: q.id + '-t', type: 'mcq', stem: q.stem, options: q.options, correct: q.correct, explanation: q.explanation }));
    return qs;
  }

  /* ---------- inline panel ---------- */
  function panelHTML(qs) {
    return qs.map((q, i) => `
      <div class="rq-card" data-qi="${i}">
        <div class="rq-head"><span class="rq-no">Soru ${i + 1}</span>
          <button type="button" class="btn btn-sm rq-project">📽 Ekranda Büyüt / Tahtaya Yansıt</button></div>
        <p class="rq-stem">${q.stem}</p>
        <div class="rq-opts">${q.options.map((o, j) => `<button type="button" class="rq-opt" data-oi="${j}"><b>${ABC[j]}</b> ${o}</button>`).join('')}</div>
        <div class="rq-fb hidden"></div>
      </div>`).join('');
  }

  function paint(card, q) {
    const done = store[q.id];
    const fb = card.querySelector('.rq-fb');
    card.querySelectorAll('.rq-opt').forEach((b, j) => {
      b.classList.toggle('correct', done !== undefined && j === q.correct);
      b.classList.toggle('wrong', done !== undefined && done.pick === j && j !== q.correct);
    });
    if (done !== undefined) {
      fb.classList.remove('hidden');
      fb.innerHTML = (done.pick === q.correct ? '✅ Doğru! ' : '❌ Yanlış. ') + '<span class="rq-exp">' + q.explanation + '</span>';
    }
  }

  function buildPanel(host, qs, title) {
    if (!qs.length) return;
    const box = document.createElement('div');
    box.className = 'reinforce-box';
    box.innerHTML = `<button type="button" class="rq-toggle">🎯 Pekiştirme Soruları <small>(${qs.length} soru${title ? ' · ' + title : ''})</small></button><div class="rq-body hidden">${panelHTML(qs)}</div>`;
    host.after(box);
    const body = box.querySelector('.rq-body');
    box.querySelector('.rq-toggle').addEventListener('click', () => { body.classList.toggle('hidden'); box.classList.toggle('open'); });
    body.querySelectorAll('.rq-card').forEach((card) => {
      const q = qs[Number(card.dataset.qi)];
      paint(card, q);
      card.querySelectorAll('.rq-opt').forEach((b) => b.addEventListener('click', () => {
        store[q.id] = { pick: Number(b.dataset.oi) }; save(); paint(card, q);
      }));
      card.querySelector('.rq-project').addEventListener('click', () => openProjector(qs, Number(card.dataset.qi), () => body.querySelectorAll('.rq-card').forEach((c) => paint(c, qs[Number(c.dataset.qi)]))));
    });
  }

  function scan() {
    document.querySelectorAll('.lesson-article').forEach((art) => {
      const { unit, topic } = findTopic(art.dataset.unitId, art.dataset.topicId);
      if (!topic) return;
      art.querySelectorAll('.lesson-section').forEach((sec, i) => {
        if (sec.dataset.rq) return; sec.dataset.rq = '1';
        buildPanel(sec, buildSectionQuestions(unit, topic, i), '');
      });
      const grid = art.querySelector('.callout-grid');
      if (grid && !grid.dataset.rq) { grid.dataset.rq = '1'; buildPanel(grid, buildTopicQuestions(unit, topic).slice(0, 8), 'Tüm konu'); }
    });
  }

  /* ---------- projector ---------- */
  let proj = null, state = null;
  function ensureProj() {
    if (proj) return proj;
    proj = document.createElement('div');
    proj.id = 'question-projector';
    proj.className = 'q-projector hidden';
    proj.innerHTML = `
      <canvas class="qp-canvas"></canvas>
      <button type="button" class="qp-close" aria-label="Kapat">✕ Kapat</button>
      <div class="qp-inner"><div class="qp-counter"></div><div class="qp-stem"></div><div class="qp-opts"></div><div class="qp-exp hidden"></div></div>
      <div class="qp-controls">
        <button type="button" data-a="prev">◀ Önceki</button>
        <button type="button" data-a="hint">💡 İpucu</button>
        <button type="button" data-a="ans">👁 Cevabı Göster</button>
        <button type="button" data-a="pen">🖊 Tahta Kalemi</button>
        <button type="button" data-a="clear">🧽 Sil</button>
        <button type="button" data-a="next">Sonraki ▶</button>
      </div>`;
    document.body.appendChild(proj);
    proj.addEventListener('click', (e) => { if (e.target === proj || e.target.classList.contains('qp-inner')) closeProj(); });
    proj.querySelector('.qp-close').addEventListener('click', closeProj);
    proj.querySelector('.qp-controls').addEventListener('click', (e) => {
      const a = e.target.closest('button') && e.target.closest('button').dataset.a; if (!a) return;
      if (a === 'prev') go(-1); else if (a === 'next') go(1);
      else if (a === 'ans') { if (document.body.classList.contains('answers-locked')) return; state.show = !state.show; render(); }
      else if (a === 'hint') hint();
      else if (a === 'pen') { state.pen = !state.pen; proj.classList.toggle('pen-on', state.pen); }
      else if (a === 'clear') { const c = proj.querySelector('.qp-canvas'); c.getContext('2d').clearRect(0, 0, c.width, c.height); }
    });
    initCanvas(proj.querySelector('.qp-canvas'));
    return proj;
  }
  function initCanvas(c) {
    let drawing = false, last = null;
    const size = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    size(); window.addEventListener('resize', size);
    const ctx = () => { const x = c.getContext('2d'); x.lineWidth = 5; x.lineCap = 'round'; x.strokeStyle = '#ffd43b'; return x; };
    c.addEventListener('pointerdown', (e) => { if (!state || !state.pen) return; drawing = true; last = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { if (!drawing) return; const x = ctx(); x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(e.clientX, e.clientY); x.stroke(); last = [e.clientX, e.clientY]; });
    c.addEventListener('pointerup', () => { drawing = false; });
  }
  function openProjector(qs, i, onClose) {
    ensureProj(); state = { qs, i, show: false, hinted: {}, pen: false, onClose };
    proj.classList.remove('hidden', 'pen-on'); document.body.classList.add('spotlight-open'); render();
  }
  function closeProj() {
    if (!proj) return; proj.classList.add('hidden'); document.body.classList.remove('spotlight-open');
    proj.querySelector('.qp-canvas').getContext('2d').clearRect(0, 0, 9999, 9999);
    if (state && state.onClose) state.onClose(); state = null;
  }
  function go(d) { state.i = (state.i + d + state.qs.length) % state.qs.length; state.show = false; state.pen = false; proj.classList.remove('pen-on'); render(); }
  function hint() {
    const q = state.qs[state.i];
    if (q.type === 'mcq') {
      const wrong = q.options.map((_, j) => j).filter((j) => j !== q.correct);
      state.hinted[state.i] = wrong.slice(0, 2);
    } else state.hinted[state.i] = 'tf';
    render();
  }
  function render() {
    const q = state.qs[state.i];
    proj.querySelector('.qp-counter').textContent = `Pekiştirme Sorusu ${state.i + 1} / ${state.qs.length}`;
    proj.querySelector('.qp-stem').innerHTML = q.stem;
    const h = state.hinted[state.i];
    proj.querySelector('.qp-opts').innerHTML = q.options.map((o, j) => {
      const cls = [state.show && j === q.correct ? 'correct' : '', Array.isArray(h) && h.includes(j) ? 'struck' : ''].join(' ');
      return `<div class="qp-opt ${cls}"><b>${ABC[j]}</b><span>${o}</span></div>`;
    }).join('');
    const ex = proj.querySelector('.qp-exp');
    ex.classList.toggle('hidden', !(state.show || h === 'tf'));
    ex.innerHTML = state.show ? '<b>Açıklama:</b> ' + q.explanation : (h === 'tf' ? '💡 İpucu: ifadeyi yazılı kaynaktaki ilgili kavramla karşılaştırın; “her zaman / yalnızca” gibi mutlak ifadelere dikkat edin.' : '');
    const ab = proj.querySelector('[data-a=ans]');
    ab.textContent = state.show ? '🙈 Cevabı Gizle' : '👁 Cevabı Göster';
    ab.disabled = document.body.classList.contains('answers-locked');
  }
  document.addEventListener('keydown', (e) => {
    if (!state || !proj || proj.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeProj(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });

  /* ---------- global teacher-answer switch ---------- */
  function addSwitch() {
    const dock = document.getElementById('smartboard-dock'); if (!dock || document.getElementById('btn-answers-lock')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'btn-answers-lock'; b.className = 'btn btn-sm';
    b.textContent = '🔓 Öğretmen Cevapları: Açık';
    b.addEventListener('click', () => {
      const l = document.body.classList.toggle('answers-locked');
      b.textContent = l ? '🔒 Öğretmen Cevapları: Gizli' : '🔓 Öğretmen Cevapları: Açık';
    });
    dock.appendChild(b);
  }

  window.COG11.openProjector = openProjector;
  window.addEventListener('DOMContentLoaded', () => {
    addSwitch();
    const main = document.getElementById('main-content'); if (!main) return;
    let q = false;
    new MutationObserver(() => { if (q) return; q = true; requestAnimationFrame(() => { q = false; scan(); }); }).observe(main, { childList: true, subtree: true });
    scan();
  });
})();
