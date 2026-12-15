/* ── Live2D 蔻達（取代音量按鈕）── */
(function () {
  if (!document.body.dataset.audio) return;

  const MODEL = 'https://shiucoda-assets.hirerikagami.workers.dev/live2d/atong/DLC\u5b78\u751f\u670d-\u0020\u8a69\u96e8\u853b\u9054.model3.json';
  const W = 160, H = 250;

  const style = document.createElement('style');
  style.textContent = `
    #l2d-wrap {
      position: fixed;
      bottom: 0;
      left: 0;
      width: ${W}px;
      height: ${H}px;
      z-index: 8990;
      cursor: pointer;
    }
    #l2d-icon {
      position: fixed;
      bottom: 8px;
      left: 8px;
      font-size: 1.1rem;
      z-index: 8991;
      pointer-events: none;
      user-select: none;
      text-shadow: 0 1px 4px rgba(0,0,0,.3);
    }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.id = 'l2d-wrap';
  document.body.appendChild(wrap);

  const icon = document.createElement('div');
  icon.id = 'l2d-icon';
  icon.textContent = '\uD83D\uDD07';
  document.body.appendChild(icon);

  function loadScript(src) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[src="${src}"]`)) { res(); return; }
      const s = document.createElement('script');
      s.src = src;
      s.onload = res;
      s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  function updateIcon() {
    if (window.codaAudio) {
      icon.textContent = window.codaAudio.muted ? '\uD83D\uDD07' : '\uD83D\uDD0A';
    }
  }

  async function init() {
    try {
      await loadScript('live2d/live2dcubismcore.min.js');
      await loadScript('live2d/pixi6.min.js');
      await loadScript('https://cdn.jsdelivr.net/npm/pixi-live2d-display@0.4.0/dist/cubism4.min.js');

      const app = new PIXI.Application({
        width: W,
        height: H,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      });
      wrap.appendChild(app.view);

      const model = await PIXI.live2d.Live2DModel.from(MODEL);
      app.stage.addChild(model);

      model.scale.set(1);
      const sc = W / model.width;
      model.scale.set(sc);
      model.x = 0;
      model.y = H - model.height;

      document.addEventListener('mousemove', e => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = -((e.clientY / window.innerHeight) * 2 - 1);
        try { model.internalModel.focusController.focus(x, y); } catch (_) {}
        try {
          const c = model.internalModel.coreModel;
          c.setParameterValueById('ParamEyeBallX', x);
          c.setParameterValueById('ParamEyeBallY', y);
        } catch (_) {}
      });

      wrap.addEventListener('contextmenu', e => e.preventDefault());

      wrap.addEventListener('click', e => {
        e.stopPropagation();
        if (window.codaAudio) {
          window.codaAudio.toggle();
          updateIcon();
        }
      });

      const mb = document.getElementById('music-btn');
      if (mb) mb.style.display = 'none';

      setInterval(updateIcon, 300);
      updateIcon();

    } catch (err) {
      console.error('Live2D load failed:', err);
      wrap.remove();
      icon.remove();
    }
  }

  init();
})();