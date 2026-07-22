/* ═══════════════════════════════════════════════════════════
   Рибай как философия — scroll-driven hero
   единая шкала прогресса 0…1 управляет тремя фазами:
   0–.15 сырой отруб · .15–.70 огонь (scrub видео) · .70–1 срез
   ═══════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smoothstep = (p, a, b) => {
    const t = clamp01((p - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  /* ── появление секций: один сдержанный fade-up ────────── */

  const reveals = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ── соль: частицы в кадре сырого отруба ──────────────── */

  const saltField = document.querySelector('.salt');
  const grains = [];
  if (saltField) {
    const N = 18;
    for (let i = 0; i < N; i++) {
      const g = document.createElement('i');
      const size = 1.5 + Math.random() * 3;
      g.style.width = size + 'px';
      g.style.height = size + 'px';
      g.style.left = (4 + Math.random() * 92) + '%';
      g.style.top = (6 + Math.random() * 80) + '%';
      g.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
      saltField.appendChild(g);
      grains.push({ el: g, depth: 0.35 + Math.random() * 0.65, drift: Math.random() - 0.5 });
    }
  }

  /* ── reduced motion: статичная версия, без скраббинга ─── */

  const video = document.getElementById('grill-video');
  const posterImg = document.querySelector('.hero__poster');

  if (reducedMotion) {
    document.documentElement.classList.add('rm');
    if (video && posterImg) {
      posterImg.hidden = false;
      video.remove();
    }
    return;
  }

  /* ── hero-движок ──────────────────────────────────────── */

  const hero = document.getElementById('hero');
  if (!hero || !video) return;

  const layerRaw = hero.querySelector('[data-layer="raw"]');
  const layerVideo = hero.querySelector('[data-layer="video"]');
  const layerSliced = hero.querySelector('[data-layer="sliced"]');
  const rawImg = hero.querySelector('[data-layer="raw"] img');
  const plate = hero.querySelector('.hero__plate');
  const title = hero.querySelector('[data-hero-title]');
  const hint = hero.querySelector('[data-hero-hint]');
  const railFill = hero.querySelector('[data-rail-fill]');
  const rails = {
    raw: hero.querySelector('[data-rail="raw"]'),
    fire: hero.querySelector('[data-rail="fire"]'),
    cut: hero.querySelector('[data-rail="cut"]'),
  };
  const captions = {
    raw: hero.querySelector('[data-caption="raw"]'),
    fire: hero.querySelector('[data-caption="fire"]'),
    cut: hero.querySelector('[data-caption="cut"]'),
  };

  const P1 = 0.15; // конец фазы «сырой»
  const P2 = 0.70; // конец фазы «огонь»

  // на тач-устройствах scrub тяжёлый: видео просто играет в лупе,
  // скролл управляет только кроссфейдами
  const scrubEnabled = !(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 820);
  if (!scrubEnabled) {
    // лёгкая версия файла: лупу не нужны покадровые keyframes и 720p
    video.loop = true;
    video.querySelectorAll('source[data-mobile]').forEach((s) => { s.src = s.dataset.mobile; });
    video.load();
  }

  let duration = 0;
  video.addEventListener('loadedmetadata', () => { duration = video.duration || 0; });
  if (video.readyState >= 1) duration = video.duration || 0;

  let travel = 1;
  const measure = () => {
    travel = Math.max(1, hero.offsetHeight - window.innerHeight);
  };
  measure();
  window.addEventListener('resize', measure);

  let target = 0;
  let smooth = 0;
  let settled = false;

  const readTarget = () => {
    const top = hero.getBoundingClientRect().top;
    target = clamp01(-top / travel);
  };
  readTarget();
  smooth = target;

  window.addEventListener('scroll', () => {
    readTarget();
    settled = false;
  }, { passive: true });

  const setRail = (phase) => {
    for (const key of Object.keys(rails)) {
      rails[key] && rails[key].classList.toggle('is-active', key === phase);
    }
  };

  let playing = false;

  const apply = (p) => {
    // фаза 1: оседание соли, лёгкое «успокоение» кадра
    const settle = smoothstep(p, 0, 0.22);
    if (rawImg) rawImg.style.transform = `scale(${(1.04 - 0.04 * settle).toFixed(4)})`;
    for (const g of grains) {
      const y = settle * 70 * g.depth;
      const x = settle * 14 * g.drift;
      g.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }

    // заголовок и подсказка уходят в начале пути
    if (title) {
      const fade = 1 - smoothstep(p, 0.03, 0.13);
      title.style.opacity = fade.toFixed(3);
      title.style.transform = `translateY(${(-24 * (1 - fade)).toFixed(1)}px)`;
    }
    if (hint) hint.style.opacity = (1 - smoothstep(p, 0.02, 0.08)).toFixed(3);

    // фаза 2: кроссфейд фото → видео, scrub по прогрессу
    const videoIn = smoothstep(p, P1, 0.27);
    const zoomOut = smoothstep(p, P2, 1);
    // сырой кадр гасим синхронно с появлением «экрана»:
    // вокруг компактного видео должен остаться чистый фон
    if (layerRaw) layerRaw.style.opacity = (1 - smoothstep(p, 0.17, 0.30)).toFixed(3);
    if (layerVideo) {
      layerVideo.style.opacity = videoIn.toFixed(3);
      // вход «экрана» с лёгким scale, фаза 3: камера «отдаляется» — scale down + pan вверх
      const scale = (0.965 + 0.035 * videoIn) * (1 - 0.09 * zoomOut);
      layerVideo.style.transform =
        `translate3d(0, ${(-3 * zoomOut).toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
    }

    if (duration > 0 && video.readyState >= 2) {
      if (scrubEnabled) {
        const t = clamp01((p - P1) / (P2 - P1)) * duration;
        // финальный кадр держим чуть раньше конца, чтобы не словить чёрный кадр
        const time = Math.min(t, duration - 0.05);
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time;
      } else {
        // мобильный fallback: обычное воспроизведение в лупе, пока слой видим
        const visible = videoIn > 0.05 && p < 0.9;
        if (visible && !playing) { video.play().catch(() => {}); playing = true; }
        if (!visible && playing) { video.pause(); playing = false; }
      }
    }

    // фаза 3: срез занимает центр композиции
    const slicedIn = smoothstep(p, 0.72, 0.88);
    if (layerSliced) layerSliced.style.opacity = slicedIn.toFixed(3);
    if (plate) plate.style.transform = `scale(${(1.06 - 0.06 * smoothstep(p, 0.72, 1)).toFixed(4)})`;

    // подписи фаз
    if (captions.raw) captions.raw.style.opacity = (1 - smoothstep(p, 0.10, 0.16)).toFixed(3);
    if (captions.fire) {
      captions.fire.style.opacity =
        (smoothstep(p, 0.19, 0.26) * (1 - smoothstep(p, 0.62, 0.70))).toFixed(3);
    }
    if (captions.cut) captions.cut.style.opacity = smoothstep(p, 0.80, 0.90).toFixed(3);

    // рейка прогресса
    if (railFill) railFill.style.height = (p * 100).toFixed(2) + '%';
    setRail(p < P1 ? 'raw' : p < P2 ? 'fire' : 'cut');
  };

  apply(smooth);

  // rAF-петля с lerp-сглаживанием: без рывков между кадрами скролла
  const tick = () => {
    if (!settled) {
      const delta = target - smooth;
      if (Math.abs(delta) < 0.0004) {
        smooth = target;
        settled = true;
      } else {
        smooth += delta * 0.14;
      }
      apply(smooth);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
