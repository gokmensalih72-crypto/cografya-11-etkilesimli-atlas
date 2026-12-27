(function () {
  window.COG11 = window.COG11 || {};

  window.COG11.initWhiteboard = function () {
    const canvas = document.getElementById('whiteboard-canvas');
    const toolbar = document.getElementById('whiteboard-toolbar');
    const btnToggle = document.getElementById('btn-whiteboard-toggle');
    const btnClose = document.getElementById('wb-close');
    const btnClear = document.getElementById('wb-clear');
    const btnUndo = document.getElementById('wb-undo');
    const dockPen = document.getElementById('dock-pen');

    if (!canvas || !toolbar) return;
    const ctx = canvas.getContext('2d');

    let active = false;
    let drawing = false;
    let tool = 'pen'; // 'pen' | 'highlighter' | 'eraser'
    let color = '#c4342d';
    let strokes = [];
    let currentStroke = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }

    function redraw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const s of strokes) {
        if (!s.points.length) continue;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (s.tool === 'eraser') {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.lineWidth = 26;
        } else if (s.tool === 'highlighter') {
          ctx.globalAlpha = 0.34;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 22;
        } else {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 3.5;
        }
        ctx.beginPath();
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i++) {
          ctx.lineTo(s.points[i].x, s.points[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function setActive(next) {
      active = next;
      canvas.classList.toggle('hidden', !active);
      toolbar.classList.toggle('hidden', !active);
      if (btnToggle) btnToggle.classList.toggle('active-mode', active);
      if (active) resize();
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (!active) return;
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      currentStroke = { tool, color, points: [{ x: e.clientX, y: e.clientY }] };
      strokes.push(currentStroke);
      redraw();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !currentStroke) return;
      currentStroke.points.push({ x: e.clientX, y: e.clientY });
      redraw();
    });

    const endDraw = () => {
      drawing = false;
      currentStroke = null;
    };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    if (btnToggle) btnToggle.addEventListener('click', () => setActive(!active));
    if (dockPen) dockPen.addEventListener('click', () => setActive(!active));
    if (btnClose) btnClose.addEventListener('click', () => setActive(false));
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        strokes = [];
        redraw();
      });
    }
    if (btnUndo) {
      btnUndo.addEventListener('click', () => {
        strokes.pop();
        redraw();
      });
    }

    toolbar.querySelectorAll('[data-wb-tool]').forEach((b) => {
      b.addEventListener('click', () => {
        tool = b.dataset.wbTool;
        toolbar.querySelectorAll('[data-wb-tool]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    toolbar.querySelectorAll('[data-wb-color]').forEach((b) => {
      b.addEventListener('click', () => {
        color = b.dataset.wbColor;
        if (tool === 'eraser') {
          tool = 'pen';
          toolbar.querySelectorAll('[data-wb-tool]').forEach((x) => x.classList.toggle('active', x.dataset.wbTool === 'pen'));
        }
        toolbar.querySelectorAll('[data-wb-color]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    window.addEventListener('resize', () => {
      if (active) resize();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && active) setActive(false);
    });
  };
})();
