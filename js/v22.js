/* v22 · celular: el gráfico de la intro se encuadra centrado en cada paso (sólo paneo, sin zoom) */
(function () {
  const sv = document.getElementById("intro-svg"); if (!sv) return;
  const mq = matchMedia("(max-width:760px)");
  const CX = [520, 640, 640, 668, 668, 606, 640, 640], W = 720;   // centro del dibujo en cada paso
  let cur = null, raf = 0;
  const target = () => { const k = [...document.querySelectorAll("#view-intro .istep")].findIndex(e => e.classList.contains("on")); return CX[Math.max(0, k)] ?? 640; };
  function tick() {
    raf = 0;
    if (!mq.matches) { if (cur !== null) { sv.setAttribute("viewBox", "0 0 1000 640"); cur = null; } return; }
    const r = sv.getBoundingClientRect(); if (!r.width || !r.height) return;
    const H = W * r.height / r.width, t = target();
    if (cur === null) cur = t; cur += (t - cur) * .14; if (Math.abs(t - cur) < .5) cur = t;
    sv.setAttribute("viewBox", `${(cur - W / 2).toFixed(1)} ${(330 - H / 2).toFixed(1)} ${W} ${H.toFixed(1)}`);
    if (cur !== t) raf = requestAnimationFrame(tick);
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); addEventListener("hashchange", go);
  mq.addEventListener ? mq.addEventListener("change", go) : mq.addListener(go);
  go();
})();

/* v22 · celular: el mapa de oportunidades arranca centrado (se puede deslizar a los costados) */
(function () {
  const mq = matchMedia("(max-width:760px)");
  function center() {
    if (!mq.matches || document.body.dataset.view !== "oportunidades") return;
    const w = document.querySelector(".op-mapw"); if (!w || w.dataset.c22) return;
    if (w.scrollWidth > w.clientWidth + 4) { w.scrollLeft = (w.scrollWidth - w.clientWidth) / 2; w.dataset.c22 = "1"; }
  }
  const later = () => [200, 700, 1500].forEach(t => setTimeout(center, t));
  addEventListener("hashchange", later); addEventListener("load", later);
})();
