/* =========================================================================
   ATLAS · BURBUJAS (v13)
   Un racimo de círculos amarillos: cada círculo es un tema. Cuando el cursor
   se acerca, se corren; al soltarlo vuelven a su lugar. Al pasar por encima
   se agranda y muestra su nombre; si tiene acción, se puede tocar.
   Uso: A.bubbles(contenedor, [{ label, w (0–1), on, go }], opciones)
   Solo se anima cuando está a la vista.
   ========================================================================= */
(function (A) {
  const NS = "http://www.w3.org/2000/svg";
  const all = new Set();
  let mx = -9999, my = -9999, raf = 0;

  function make(el, items, o = {}) {
    if (el._bub) el._bub.destroy();
    el.classList.add("bub");
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", o.label ? "false" : "true");
    svg.setAttribute("data-nohand", "");
    el.appendChild(svg);
    const tip = document.createElement("div"); tip.className = "bub-tip"; el.appendChild(tip);
    let seed = o.seed || 3; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const B = items.map((it, i) => {
      const g = document.createElementNS(NS, "g");
      const c = document.createElementNS(NS, "circle");
      g.appendChild(c); svg.appendChild(g);
      if (it.go) { g.style.cursor = "pointer"; g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", it.label); }
      const b = { it, g, c, w: it.w ?? rnd(), x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, r: 10, s: 1, ph: rnd() * 6.28, i };
      g.addEventListener("pointerenter", () => { b.hover = true; showTip(b); });
      g.addEventListener("pointerleave", () => { b.hover = false; tip.classList.remove("on"); });
      g.addEventListener("click", () => it.go && it.go(it));
      g.addEventListener("keydown", e => { if (e.key === "Enter" && it.go) it.go(it); });
      g.addEventListener("focus", () => { b.hover = true; showTip(b); });
      g.addEventListener("blur", () => { b.hover = false; tip.classList.remove("on"); });
      return b;
    });
    let W = 0, H = 0, vis = false;
    function showTip(b) {
      if (!b.it.label) return;
      tip.textContent = b.it.label; tip.classList.add("on");
      tip.style.left = b.x + "px"; tip.style.top = (b.y - b.r * b.s - 8) + "px";
    }
    function layout() {
      const r = el.getBoundingClientRect(); W = r.width; H = r.height;
      if (!W || !H) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
      const area = W * H * (o.fill || .36), n = B.length;
      const base = Math.sqrt(area / n / Math.PI);
      B.forEach(b => { b.r = Math.min(base * (.28 + Math.pow(b.w, 1.4) * 1.45), Math.min(W, H) * (o.maxR || .2)); });
      // posiciones de casa: arrancan en una elipse y se acomodan sin pisarse
      const cx = W * (o.cx ?? .5), cy = H * (o.cy ?? .5);
      seed = o.seed || 3;
      B.forEach(b => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()); b.hx = cx + Math.cos(a) * rr * W * .3; b.hy = cy + Math.sin(a) * rr * H * .3; });
      for (let k = 0; k < 160; k++) {
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const p = B[i], q = B[j], dx = q.hx - p.hx, dy = q.hy - p.hy, d = Math.hypot(dx, dy) || .01, m = p.r + q.r + (o.gap ?? 3);
          if (d < m) { const f = (m - d) / 2 / d; p.hx -= dx * f; p.hy -= dy * f; q.hx += dx * f; q.hy += dy * f; }
        }
        B.forEach(b => { b.hx += (cx - b.hx) * .02; b.hy += (cy - b.hy) * .02; b.hx = A.clamp(b.hx, b.r + 2, W - b.r - 2); b.hy = A.clamp(b.hy, b.r + 2, H - b.r - 2); });
      }
      B.forEach(b => { if (!b.x) { b.x = b.hx; b.y = b.hy; } });
      paint();
    }
    function paint() {
      B.forEach(b => {
        const on = !!b.it.on;
        b.c.setAttribute("cx", b.x.toFixed(1)); b.c.setAttribute("cy", b.y.toFixed(1));
        b.c.setAttribute("r", Math.max(1, b.r * b.s).toFixed(1));
        b.c.setAttribute("fill", b.it.color || (on ? "#f5e444" : (o.color || "#f5e444")));
        b.c.setAttribute("stroke", on ? "#111" : (o.stroke || "#8a8a80"));
        b.c.setAttribute("stroke-width", on ? 2 : .9);
      });
    }
    let t = 0;
    function step(dt) {
      if (!vis || !W) return;
      t += dt;
      const r = svg.getBoundingClientRect(), px = mx - r.left, py = my - r.top;
      const R = o.reach || Math.max(90, Math.min(W, H) * .28);
      B.forEach(b => {
        const hx = b.hx + Math.sin(t * .7 + b.ph) * 2.5, hy = b.hy + Math.cos(t * .6 + b.ph) * 2.5;
        b.vx += (hx - b.x) * .06; b.vy += (hy - b.y) * .06;
        const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy) || .01;
        if (d < R + b.r && !b.hover) { const f = (1 - d / (R + b.r)) * 5.5; b.vx += dx / d * f; b.vy += dy / d * f; }
        b.s += ((b.hover ? 1.18 : 1) - b.s) * .2;
      });
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01, m = p.r * p.s + q.r * q.s + 1;
        if (d < m) { const f = (m - d) / d * .25; p.vx -= dx * f; p.vy -= dy * f; q.vx += dx * f; q.vy += dy * f; }
      }
      B.forEach(b => { b.vx *= .8; b.vy *= .8; b.x += b.vx; b.y += b.vy; });
      paint();
      const h = B.find(b => b.hover); if (h) { tip.style.left = h.x + "px"; tip.style.top = (h.y - h.r * h.s - 8) + "px"; }
    }
    const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !W) layout(); kick(); }, { rootMargin: "80px" });
    io.observe(el);
    const ro = new ResizeObserver(() => { B.forEach(b => b.x = 0); layout(); });
    ro.observe(el);
    const api = {
      el, step, B,
      set(fn) { B.forEach(b => fn(b.it)); paint(); },
      destroy() { io.disconnect(); ro.disconnect(); all.delete(api); svg.remove(); tip.remove(); el._bub = null; }
    };
    el._bub = api; all.add(api);
    requestAnimationFrame(layout);
    return api;
  }

  let last = 0;
  function loop(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    all.forEach(b => b.step(dt));
    raf = all.size ? requestAnimationFrame(loop) : 0;
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener("pointerleave", () => { mx = my = -9999; });
  document.addEventListener("pointerout", e => { if (!e.relatedTarget) mx = my = -9999; });

  A.bubbles = make;

  /* A.repel(svg | () => svg, selector, alcance, radio máximo): los círculos de un dibujo se corren
     cuando pasa el cursor y vuelven solos. No toca cx/cy (los maneja el scroll): usa "translate". */
  A.repel = function (svgEl, sel = "circle", reach = 70, maxR = 40) {
    const get = typeof svgEl === "function" ? svgEl : () => svgEl;
    const st = new WeakMap();
    const api = { step() {
      const sv = get(); if (!sv || !sv.isConnected) return;
      const rr = sv.getBoundingClientRect(); if (rr.bottom < 0 || rr.top > innerHeight || !rr.width) return;
      const m = sv.getScreenCTM(); if (!m) return;
      const q = new DOMPoint(mx, my).matrixTransform(m.inverse());
      sv.querySelectorAll(sel).forEach(c => {
        let o = st.get(c); if (!o) { o = { x: 0, y: 0, vx: 0, vy: 0 }; st.set(c, o); }
        const r = +c.getAttribute("r") || 0;
        if (r > .5 && r < maxR) {
          const cx = +c.getAttribute("cx") + o.x, cy = +c.getAttribute("cy") + o.y, dx = cx - q.x, dy = cy - q.y, d = Math.hypot(dx, dy) || .01;
          if (d < reach + r) { const f = (1 - d / (reach + r)) * 3; o.vx += dx / d * f; o.vy += dy / d * f; }
        }
        o.vx += -o.x * .08; o.vy += -o.y * .08; o.vx *= .78; o.vy *= .78; o.x += o.vx; o.y += o.vy;
        if (Math.abs(o.x) + Math.abs(o.y) > .05) c.style.translate = `${o.x.toFixed(1)}px ${o.y.toFixed(1)}px`; else if (c.style.translate) c.style.translate = "";
      });
    } };
    all.add(api); kick();
    return api;
  };
})(window.ATLAS);
