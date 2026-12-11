/* ATLAS v13 · detalles globales de fluidez
   · Los encabezados de sección entran cuando aparecen en pantalla.
   · Las píldoras y tarjetas siguen un poquito al cursor (efecto imán). */
(function (A) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: .2 });
  const watch = () => document.querySelectorAll(".sh13:not([data-io]), .op-sec-h:not([data-io]), .cpt-h:not([data-io])").forEach(el => { el.dataset.io = 1; el.classList.add("rv13"); io.observe(el); });
  /* los encabezados de Oportunidades y Compará toman el mismo formato que los de Evidencia:
     título grande a la izquierda, burbujas en el medio, número amarillo al borde */
  const STOP = new Set("para los las del que con por una sus más este esta desde cada como dónde qué hay son antes algo acá".split(" "));
  function upgrade() {
    document.querySelectorAll(".op-sec-h:not(.sh13)").forEach((h, i) => {
      const n = h.querySelector(".op-n"), box = h.querySelector("div"), t = box && box.querySelector("h2"), p = box && box.querySelector("p");
      if (!t) return;
      h.classList.add("sh13", "sh13-op");
      if (n) { n.className = "sh13-num"; n.textContent = String(parseInt(n.textContent, 10) || n.textContent); n.setAttribute("aria-hidden", "true"); }
      box.className = "sh13-txt"; if (p) p.className = "sh13-sub";
      const bub = document.createElement("div"); bub.className = "sh13-bub"; h.appendChild(bub);
      const words = ((t.textContent + " " + (p ? p.textContent : "")).toLowerCase().match(/[a-záéíóúñü]{4,}/g) || []).filter(w => !STOP.has(w));
      const uniq = [...new Set(words)].slice(0, 9).map(w => w[0].toUpperCase() + w.slice(1));
      const its = uniq.map((w, k) => ({ label: w, w: .4 + ((w.length * 5 + k) % 10) / 16 }));
      for (let k = its.length; k < 20; k++) its.push({ label: "", w: ((k * 13 + i) % 10) / 34 });
      A.bubbles(bub, its, { seed: 21 + i * 3, fill: .3, maxR: .17 });
    });
  }
  new MutationObserver(() => requestAnimationFrame(() => { upgrade(); watch(); })).observe(document.body, { childList: true, subtree: true });
  upgrade(); watch();
  // imán suave en píldoras y tarjetas (solo con mouse)
  if (matchMedia("(hover:hover)").matches && !A.reduced) {
    let cur = null;
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".pill12, .q13-card, .half.d12, .sv12-acts button");
      if (cur && cur !== el) { cur.style.translate = ""; cur = null; }
      if (!el) return;
      cur = el;
      const r = el.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
    }, { passive: true });
  }
})(window.ATLAS);
