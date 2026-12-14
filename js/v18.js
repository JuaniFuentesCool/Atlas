/* =========================================================================
   ATLAS v18 · una web viva
   Misma interfaz, mismo contenido. Encima, una capa de juego:
   · Teclado y clics en el fondo: aparecen las formas de las voces
     (círculo, cuadrado, pentágono, rombo, hexágono y el triángulo de ATLAS),
     como en patatap. Con sonido si lo prendés.
   · Las tres miradas cantan: al pasar por los círculos grandes se estiran
     y suenan (cada mirada, una nota).
   · Las palabras de los títulos entran de a una, se corren del cursor,
     se pueden arrastrar y se balancean cuando scrolleás.
   · Cursor que acompaña, puertas que se inclinan, cifras que cuentan,
     cintas de palabras que corren con el scroll, barra de lectura,
     formas flotando detrás de la intro.
   Nada cambia de lugar ni de función.
   ========================================================================= */
(function (A) {
  const RM = A.reduced || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const PAL = ["#9b6cff", "#00e887", "#08b8f8", "#f8e544", "#111111"];
  const FORMAS = ["circulo", "cuadrado", "pentagono", "rombo", "hexagono", "reuleaux"];
  const store = { get: k => { try { return localStorage.getItem("atlas:" + k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem("atlas:" + k, v); } catch (e) {} } };
  const html = (t, cls, parent, tag = "div") => { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.innerHTML = t; if (parent) parent.appendChild(e); return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ======================= SONIDO (apagado hasta que lo prendas) ======================= */
  let ctx = null, master = null, soundOn = store.get("sonido") === "1";
  const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
  function audio() {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); master = ctx.createGain(); master.gain.value = .32; master.connect(ctx.destination); }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function note(freq, { type = "sine", dur = .5, vol = .5, slide = 0, delay = 0 } = {}) {
    if (!soundOn || !audio()) return;
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  const blip = (i = 5) => note(SCALE[i % SCALE.length] * 2, { type: "triangle", dur: .12, vol: .12 });

  const sb = html(`<i aria-hidden="true"></i><span>Sonido</span>`, "snd18", null, "button");
  { const tb = document.querySelector(".topbar"), after = document.getElementById("sections"); if (tb && after) after.after(sb); else document.body.appendChild(sb); }
  sb.type = "button";
  const paintSnd = () => { sb.classList.toggle("on", soundOn); sb.setAttribute("aria-pressed", soundOn); sb.title = soundOn ? "Apagar el sonido" : "Prender el sonido"; };
  sb.addEventListener("click", e => { e.stopPropagation(); soundOn = !soundOn; store.set("sonido", soundOn ? "1" : "0"); paintSnd(); if (soundOn) { note(392, { dur: .35 }); note(523.25, { dur: .5, delay: .09 }); } });
  paintSnd();

  /* ======================= LIENZO DE FORMAS (patatap) ======================= */
  const cv = html(null, "fx18", document.body, "canvas"); cv.setAttribute("aria-hidden", "true");
  const g2 = cv.getContext("2d"); let W = 0, H = 0, DPR = 1;
  const size = () => { DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; g2.setTransform(DPR, 0, 0, DPR, 0, 0); };
  size(); addEventListener("resize", size);
  const P = [];  // piezas vivas
  const pathCache = {};
  const path = f => pathCache[f] || (pathCache[f] = new Path2D(A.shape(f, 0, 0, 1)));
  const easeOut = t => 1 - Math.pow(1 - t, 3), back = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

  function piece(o) { P.push(Object.assign({ t: 0, life: 1.1, x: W / 2, y: H / 2, r: 60, rot: 0, vr: 0, vx: 0, vy: 0, col: "#f8e544", f: "circulo", stroke: false, grow: 1, fade: true }, o)); kick(); }
  /* seis coreografías, como las teclas de patatap */
  const MOVES = [
    // 1 · una forma grande que florece y se apaga
    (x, y, c, f) => { piece({ x, y, r: 46, grow: 6, col: c, f, life: 1.0, vr: .6 }); piece({ x, y, r: 20, grow: 3, col: "#f8e544", f: "reuleaux", life: .8, vr: -1 }); },
    // 2 · estallido: un anillo de formas chicas que salen disparadas
    (x, y, c, f) => { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; piece({ x, y, r: 14, grow: .2, col: i % 3 ? c : "#f8e544", f, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, life: .9, vr: 3 }); } },
    // 3 · fila de formas que cruza la pantalla
    (x, y, c, f) => { const n = 9, yy = y; for (let i = 0; i < n; i++) piece({ x: -60 - i * 70, y: yy + Math.sin(i) * 14, r: 22, col: i % 2 ? c : "#111111", f, vx: 1500, life: 1.6, grow: 1, delay: i * .04, fade: false }); },
    // 4 · aros concéntricos de línea
    (x, y, c, f) => { for (let i = 0; i < 4; i++) piece({ x, y, r: 10, grow: 9 + i * 3, col: c, f, stroke: true, life: 1 + i * .12, delay: i * .08 }); },
    // 5 · lluvia: caen formas desde arriba
    (x, y, c, f) => { for (let i = 0; i < 12; i++) piece({ x: Math.random() * W, y: -40 - Math.random() * 200, r: 10 + Math.random() * 16, col: PAL[i % 4], f: FORMAS[i % 6], vy: 700 + Math.random() * 500, vr: (Math.random() - .5) * 6, life: 1.8, grow: 1, fade: false }); },
    // 6 · la forma gira y se encoge en el centro
    (x, y, c, f) => { piece({ x: W / 2, y: H / 2, r: Math.min(W, H) * .32, grow: .05, col: c, f, vr: 4.5, life: 1.1, stroke: true }); piece({ x: W / 2, y: H / 2, r: Math.min(W, H) * .2, grow: .05, col: "#f8e544", f: "reuleaux", vr: -3, life: 1.1 }); }
  ];
  function play(k, x, y) {
    if (RM) return;
    const f = FORMAS[k % 6], c = PAL[k % 4], m = MOVES[(k * 7 + Math.floor(k / 6)) % MOVES.length];
    m(x ?? W * (.2 + Math.random() * .6), y ?? H * (.25 + Math.random() * .5), c, f);
    const base = SCALE[k % SCALE.length];
    note(base, { type: "sine", dur: .7, vol: .45 }); note(base * 1.5, { type: "triangle", dur: .35, vol: .12, delay: .02 });
    if (m === MOVES[2]) note(base * 2, { type: "triangle", dur: .5, vol: .15, slide: .5 });
    if (m === MOVES[4]) for (let i = 0; i < 5; i++) note(SCALE[(k + i * 2) % SCALE.length] * 2, { type: "triangle", dur: .14, vol: .1, delay: i * .07 });
  }

  /* teclado: cada letra o número es una forma y una nota */
  const KEYS = "qwertyuiopasdfghjklzxcvbnm1234567890";
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const k = KEYS.indexOf((e.key || "").toLowerCase()); if (k < 0) return;
    play(k); hideHint();
  });
  /* clic en el fondo (donde no hay nada que tocar) */
  addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    const t = e.target; if (!t || !t.closest) return;
    if (t.closest("a,button,input,textarea,select,label,summary,[role=button],[role=radio],[tabindex],.topbar,.bottomnav,.dock,.chips,.w17,canvas:not(.fx18)")) return;
    if (getComputedStyle(t).cursor === "pointer") return;
    if (t.closest("svg") && t.closest("svg").closest(".stage,#park,#city,.op-mapw,.cmp-map,.sv-map,#minimap")) return; // mapas: sólo se arrastran
    play(Math.floor(Math.random() * KEYS.length), e.clientX, e.clientY); hideHint();
  }, { passive: true });

  /* aviso, una sola vez */
  let hint = null;
  function hideHint() { if (hint) { hint.classList.remove("on"); store.set("jugaste", "1"); setTimeout(() => hint && hint.remove(), 600); hint = null; } }
  if (!store.get("jugaste") && !RM) setTimeout(() => {
    hint = html(FINE ? `<span class="k18">A</span><span class="k18">S</span><span class="k18">D</span> Tocá cualquier letra o hacé clic en el fondo` : `Tocá el fondo: aparecen las formas de las voces`, "hint18", document.body);
    requestAnimationFrame(() => hint && hint.classList.add("on")); setTimeout(hideHint, 9000);
  }, 2400);

  /* ======================= CURSOR QUE ACOMPAÑA ======================= */
  let mx = -100, my = -100, cx = -100, cy = -100, ring = null, ringBig = false;
  if (FINE && !RM) {
    ring = html(`<span></span>`, "cur18", document.body);
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; const t = e.target; const big = !!(t && t.closest && (t.closest("a,button,[role=button],[role=radio],.half,.ar-card,.lcard,.chip,.w17,.mq18 i") || getComputedStyle(t).cursor === "pointer")); if (big !== ringBig) { ringBig = big; ring.classList.toggle("big", big); } kick(); }, { passive: true });
    document.addEventListener("pointerleave", () => { mx = my = -100; });
    addEventListener("pointerdown", () => ring.classList.add("press")); addEventListener("pointerup", () => ring.classList.remove("press"));
  }

  /* ======================= SCROLL: velocidad y barra de lectura ======================= */
  let lastY = scrollY, vel = 0, velS = 0;
  const bar = html(null, "bar18", document.body);
  addEventListener("scroll", () => { kick(); }, { passive: true });

  /* ======================= PALABRAS EN PÍLDORAS: entran, se corren, se arrastran ======================= */
  const pillState = new WeakMap(); const visibleTitles = new Set();
  const ioT = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { visibleTitles.add(e.target); if (!e.target.classList.contains("pop18")) { e.target.classList.add("pop18"); e.target.querySelectorAll(".w17").forEach((w, i) => w.style.setProperty("--i", i)); } }
    else visibleTitles.delete(e.target);
  }), { threshold: .2 });
  function watchTitles() { document.querySelectorAll(".p17:not([data-v18])").forEach(h => { h.dataset.v18 = 1; ioT.observe(h); }); }
  let drag = null;
  document.addEventListener("pointerdown", e => {
    const w = e.target.closest && e.target.closest(".w17"); if (!w || e.pointerType !== "mouse") return;
    const s = st(w); drag = { w, s, x0: e.clientX - s.x, y0: e.clientY - s.y }; w.classList.add("drag"); e.preventDefault();
  });
  addEventListener("pointermove", e => { if (!drag) return; drag.s.x = e.clientX - drag.x0; drag.s.y = e.clientY - drag.y0; drag.s.vx = drag.s.vy = 0; kick(); });
  addEventListener("pointerup", () => { if (!drag) return; drag.w.classList.remove("drag"); drag = null; kick(); });
  const st = w => { let s = pillState.get(w); if (!s) { s = { x: 0, y: 0, vx: 0, vy: 0 }; pillState.set(w, s); } return s; };

  /* ======================= LAS MIRADAS CANTAN (círculos grandes) ======================= */
  const NOTA = { "#9b6cff": 261.63, "#00e887": 329.63, "#08b8f8": 392.0 };
  let lastSing = 0, lastDot = 0;
  document.addEventListener("pointerover", e => {
    const c = e.target; if (!c || c.tagName !== "circle") return;
    const r = +c.getAttribute("r");
    if (r > 0 && r < 55) { const now = performance.now(); if (now - lastDot > 70) { lastDot = now; const col = (c.getAttribute("fill") || "").toLowerCase(); const base = NOTA[col] || SCALE[Math.floor(Math.random() * 6)]; note(base * [1, 1.25, 1.5, 2][Math.floor(Math.random() * 4)], { type: "sine", dur: .35, vol: .16 }); } return; }
    if (!(r >= 55)) return;
    const now = performance.now(); if (now - lastSing < 120) return; lastSing = now;
    c.classList.remove("sing18"); void c.getBoundingClientRect(); c.classList.add("sing18");
    const col = (c.getAttribute("fill") || "").toLowerCase(), stroke = (c.getAttribute("stroke") || "").toLowerCase();
    const f = NOTA[col] || NOTA[stroke] || [261.63, 329.63, 392][Math.floor(+c.getAttribute("cx") || Math.random() * 3) % 3];
    note(f, { type: "sine", dur: 1.1, vol: .35 }); note(f * 2, { type: "sine", dur: .8, vol: .08, delay: .03 }); note(f * 1.005, { type: "triangle", dur: .9, vol: .06 });
  });
  document.addEventListener("animationend", e => { if (e.target.classList && e.target.classList.contains("sing18")) e.target.classList.remove("sing18"); });

  /* ======================= PUERTAS Y TARJETAS QUE SE INCLINAN ======================= */
  if (FINE && !RM) {
    let tilt = null;
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".half, .ar-card, .op-kpis > div, .nm-c");
      if (tilt && tilt !== el) { tilt.style.removeProperty("--rx"); tilt.style.removeProperty("--ry"); tilt.style.removeProperty("--gx"); tilt.style.removeProperty("--gy"); tilt = null; }
      if (!el) return; tilt = el;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const k = el.classList.contains("half") ? 7 : 5;
      el.style.setProperty("--ry", ((x - .5) * k).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - y) * k).toFixed(2) + "deg");
      el.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    }, { passive: true });
  }

  /* ======================= CIFRAS QUE CUENTAN ======================= */
  const counted = new WeakSet();
  const ioN = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ioN.unobserve(e.target); count(e.target); }), { threshold: .6 });
  function count(el) {
    if (counted.has(el) || RM) return; counted.add(el);
    const orig = el.textContent, m = orig.match(/^(\D*)(\d{1,3}(?:\.\d{3})+|\d+)(.*)$/s); if (!m) return;
    const target = +m[2].replace(/\./g, ""); if (!target || target > 1e7) return;
    const fmt = n => m[1] + (m[2].includes(".") ? n.toLocaleString("es-AR") : String(n)) + m[3];
    const t0 = performance.now(), dur = 900 + Math.min(900, target * 6); let last = null;
    (function step(now) {
      if (last !== null && el.textContent !== last) return; // la app lo cambió: no pisar
      const t = Math.min(1, (now - t0) / dur), v = Math.round(target * easeOut(t));
      last = t < 1 ? fmt(v) : orig; el.textContent = last;
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }
  function watchNums() { document.querySelectorAll(".ar-stats b:not([data-n18]), .op-kpis b:not([data-n18]), .nm-c b:not([data-n18]), .chapter .stat b:not([data-n18]), .ar-dots-t b:not([data-n18]), .op-score:not([data-n18]), .op-row .op-pts:not([data-n18])").forEach(b => { b.dataset.n18 = 1; if (b.children.length) return; ioN.observe(b); }); }

  /* ======================= TÍTULOS DE SECCIÓN: palabras que suben ======================= */
  const ioH = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("up18"); ioH.unobserve(e.target); } }), { threshold: .3 });
  function watchHeads() {
    document.querySelectorAll(".ev-h h3:not([data-h18]), .op-sec-h h2:not([data-h18]), .cpt-h h2:not([data-h18]), .nt-hero h1:not([data-h18]), .nt h2:not([data-h18]), .chapter h3:not([data-h18]), #city .step p:not([data-h18])").forEach(h => {
      h.dataset.h18 = 1; if (RM || [...h.childNodes].some(n => n.nodeType === 1 && !/^(BR|B|EM|SPAN)$/.test(n.tagName))) return;
      let i = 0; const wrap = txt => txt.split(/(\s+)/).map(w => /^\s+$/.test(w) || !w ? w : `<span class="wm18"><span style="--i:${i++}">${w}</span></span>`).join("");
      h.innerHTML = [...h.childNodes].map(n => n.nodeType === 3 ? wrap(n.textContent) : n.tagName === "BR" ? "<br>" : `<${n.tagName.toLowerCase()}${n.className ? ` class="${n.className}"` : ""}>${wrap(n.textContent)}</${n.tagName.toLowerCase()}>`).join("");
      h.classList.add("wt18"); ioH.observe(h);
    });
  }

  /* ======================= CINTAS DE PALABRAS (corren con el scroll) ======================= */
  const shapeSvg = (f, c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${A.shape(f, 20, 21, 15)}" fill="${c}"/></svg>`;
  const tapes = [];
  function tape(words, before, opts = {}) {
    if (!before || !before.parentNode) return;
    const run = words.map(([w, f], i) => `<i data-k="${i}">${shapeSvg(f, "#f8e544")}<b>${w}</b></i>`).join("");
    const el = html(`<div class="mq18-in">${run}${run}${run}${run}</div>`, "mq18" + (opts.dark ? " dark" : ""));
    el.setAttribute("aria-hidden", "true"); if (opts.append) before.appendChild(el); else before.parentNode.insertBefore(el, before);
    const t = { el, inner: el.firstChild, x: 0, dir: opts.dir || 1, w: 0 }; tapes.push(t);
    el.addEventListener("pointerover", e => { const i = e.target.closest("i"); if (i) { i.classList.remove("hop"); void i.offsetWidth; i.classList.add("hop"); } });
  }
  const VOCES = [["reclamá", "circulo"], ["pedí", "cuadrado"], ["proponé", "pentagono"], ["aconsejá", "rombo"], ["avisá", "hexagono"]];
  tape(VOCES, document.getElementById("suma-voz"));
  tape([["ciudadanía", "circulo"], ["sector público", "circulo"], ["sector privado", "circulo"], ["un mismo territorio", "reuleaux"]], document.getElementById("view-umbral"), { dir: -1, dark: true, append: true });

  const floats = [], stage = null;

  /* ======================= UN SOLO BUCLE ======================= */
  let raf = 0, tPrev = performance.now();
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; const dt = Math.min(.05, (now - tPrev) / 1000); tPrev = now; let alive = false;
    // velocidad del scroll
    const y = scrollY; vel = (y - lastY) / Math.max(dt, .001); lastY = y; velS += (clamp(vel, -4000, 4000) - velS) * .12;
    document.documentElement.style.setProperty("--vel", (velS / 1000).toFixed(3));
    if (Math.abs(velS) > 4) alive = true;
    const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    // cursor
    if (ring) { cx += (mx - cx) * .2; cy += (my - cy) * .2; ring.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`; if (Math.abs(mx - cx) + Math.abs(my - cy) > .5) alive = true; }
    // píldoras: se corren del cursor y vuelven con resorte
    visibleTitles.forEach(h => h.querySelectorAll(".w17").forEach(w => {
      const s = st(w);
      if (!drag || drag.w !== w) {
        const r = w.getBoundingClientRect(), px = r.left + r.width / 2 - s.x, py = r.top + r.height / 2 - s.y;
        let fx = -s.x * 90, fy = -s.y * 90;
        if (FINE && !drag) { const dx = px + s.x - mx, dy = py + s.y - my, d = Math.hypot(dx, dy), R = 90 + r.width * .4; if (d < R && d > .1) { const k = (1 - d / R) * 5200; fx += dx / d * k; fy += dy / d * k; } }
        s.vx = (s.vx + fx * dt) * Math.pow(.0009, dt); s.vy = (s.vy + fy * dt) * Math.pow(.0009, dt);
        s.x += s.vx * dt; s.y += s.vy * dt;
      }
      if (Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) > .3) alive = true;
      w.style.translate = `${s.x.toFixed(1)}px ${s.y.toFixed(1)}px`;
    }));
    // formas flotantes
    if (floats.length && stage.getBoundingClientRect().bottom > 0 && document.body.dataset.view === "intro") {
      const ky = scrollY, kx = (mx / W - .5), kz = (my / H - .5);
      floats.forEach(f => { f.e.style.transform = `translate(${(kx * 40 * f.d).toFixed(1)}px,${(-ky * f.d * .35 % 1400 + kz * 30 * f.d + Math.sin(now / 1600 + f.ph) * 10).toFixed(1)}px) rotate(${(f.rot + ky * f.d * .08 + now / 90 * f.d * .05).toFixed(1)}deg)`; });
      alive = true;
    }
    // cintas
    tapes.forEach(t => {
      const r = t.el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return;
      if (!t.w) t.w = t.inner.scrollWidth / 4;
      t.x -= (40 + Math.abs(velS) * .25) * dt * t.dir * (velS < -10 ? -1 : 1);
      if (t.w) { t.x %= t.w; if (t.x > 0) t.x -= t.w; }
      t.inner.style.transform = `translate3d(${t.x.toFixed(1)}px,0,0)`; alive = true;
    });
    // lienzo
    g2.clearRect(0, 0, W, H);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      if (p.delay > 0) { p.delay -= dt; alive = true; continue; }
      p.t += dt / p.life; if (p.t >= 1) { P.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(.25, dt); p.rot += p.vr * dt;
      if (p.vy && !p.stroke && p.fade === false) p.vy += 600 * dt;
      const k = p.grow === 1 ? back(Math.min(1, p.t * 4)) : 1 + (p.grow - 1) * easeOut(p.t);
      const a = p.fade === false ? (p.t > .85 ? (1 - p.t) / .15 : 1) : 1 - p.t * p.t;
      g2.save(); g2.translate(p.x, p.y); g2.rotate(p.rot); g2.scale(p.r * k, p.r * k); g2.globalAlpha = clamp(a, 0, 1);
      if (p.stroke) { g2.lineWidth = 2.2 / (p.r * k); g2.strokeStyle = p.col; g2.stroke(path(p.f)); } else { g2.fillStyle = p.col; g2.fill(path(p.f)); }
      g2.restore(); alive = true;
    }
    if (alive) kick();
  }

  /* ======================= ARRANQUE Y RE-RENDERS ======================= */
  const scan = () => { watchTitles(); watchNums(); watchHeads(); };
  let q = 0; new MutationObserver(() => { if (!q) q = setTimeout(() => { q = 0; scan(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  addEventListener("hashchange", () => { tapes.forEach(t => t.w = 0); kick(); });
  scan(); kick();
})(window.ATLAS);
