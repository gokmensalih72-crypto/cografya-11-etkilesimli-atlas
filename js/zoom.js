/* Köşeden Çekerek Büyütme (Drag-to-Expand) + Spotlight Tam Ekran Katmanı */
(function () {
  window.COG11 = window.COG11 || {};
  const SELECTOR =
    '#main-content .lesson-section, #main-content .callout-box, #main-content .data-table-wrap, #main-content .outcome-box, ' +
    '#main-content .activity-card, #main-content .quiz-q-card, #main-content .lab-shell, #main-content .info-panel, ' +
    '#main-content .unit-banner-media, #main-content .reinforce-box, #main-content .intro-card, #main-content .toc-card, #main-content .map-card, ' +
    '#main-content .homework-card, #main-content .worksheet-card, #main-content .mock-card, #main-content .grid-activity-card';
  const THRESHOLD = 0.6;
  let overlay = null;
  let current = null; // { node, placeholder, parent }

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'spotlight-overlay';
    overlay.className = 'spotlight-overlay hidden';
    overlay.innerHTML =
      '<button type="button" class="spotlight-close" aria-label="Küçült / Geri Dön">⤡ Küçült / Geri Dön</button>' +
      '<div class="spotlight-stage"></div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.classList.contains('spotlight-stage')) closeSpotlight();
    });
    overlay.querySelector('.spotlight-close').addEventListener('click', closeSpotlight);
    return overlay;
  }

  function openSpotlight(node) {
    if (current) closeSpotlight();
    const ov = ensureOverlay();
    const ph = document.createElement('div');
    ph.className = 'spotlight-placeholder';
    ph.style.height = node.offsetHeight + 'px';
    node.parentNode.insertBefore(ph, node);
    node.style.transform = '';
    node.classList.remove('zoom-dragging');
    node.classList.add('spot-node');
    current = { node, placeholder: ph };
    ov.querySelector('.spotlight-stage').appendChild(node);
    ov.classList.remove('hidden');
    document.body.classList.add('spotlight-open');
  }

  function closeSpotlight() {
    if (!current) return;
    const { node, placeholder } = current;
    node.classList.remove('spot-node');
    if (placeholder.parentNode) {
      placeholder.parentNode.insertBefore(node, placeholder);
      placeholder.remove();
    }
    overlay.classList.add('hidden');
    document.body.classList.remove('spotlight-open');
    current = null;
  }

  function attach(node) {
    if (node.closest('.spotlight-overlay')) return;
    if (node.dataset.zoomReady && node.querySelector(':scope > .zoom-handle')) return;
    node.querySelectorAll(':scope > .zoom-handle').forEach((x) => x.remove());
    if (node.parentElement && node.parentElement.closest('[data-zoom-ready]')) return;
    node.dataset.zoomReady = '1';
    node.classList.add('zoomable');
    const h = document.createElement('button');
    h.type = 'button';
    h.className = 'zoom-handle';
    h.title = 'Köşeden çekerek büyüt (veya dokun: tam ekran)';
    h.setAttribute('aria-label', 'Köşeden Çek / Büyüt');
    h.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';
    node.appendChild(h);

    let start = null;
    h.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const r = node.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, w: r.width, h: r.height, moved: false, scale: 1 };
      h.setPointerCapture(e.pointerId);
      node.classList.add('zoom-dragging');
    });
    h.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) start.moved = true;
      const maxScale = Math.max(1, (window.innerWidth * 0.98) / start.w);
      const s = Math.min(maxScale, Math.max(1, 1 + Math.max(dx / start.w, dy / start.h)));
      start.scale = s;
      node.style.transform = 'scale(' + s.toFixed(3) + ')';
      if ((start.w * s) / window.innerWidth >= THRESHOLD && s > 1.3) {
        const n = node;
        start = null;
        h.releasePointerCapture(e.pointerId);
        openSpotlight(n);
      }
    });
    const end = () => {
      if (!start) return;
      const st = start;
      start = null;
      if (!st.moved) {
        node.style.transform = '';
        node.classList.remove('zoom-dragging');
        openSpotlight(node);
        return;
      }
      if (st.scale > 1.25) openSpotlight(node);
      else {
        node.style.transform = '';
        node.classList.remove('zoom-dragging');
      }
    };
    h.addEventListener('pointerup', end);
    h.addEventListener('pointercancel', end);
  }

  function scan(root) {
    (root || document).querySelectorAll(SELECTOR).forEach(attach);
  }

  window.COG11.openSpotlight = openSpotlight;
  window.COG11.closeSpotlight = closeSpotlight;
  window.COG11.makeZoomable = scan;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && current) closeSpotlight();
  });

  window.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan(main);
      });
    }).observe(main, { childList: true, subtree: true });
    scan(main);
  });
})();
