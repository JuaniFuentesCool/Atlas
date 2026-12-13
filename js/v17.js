/* =========================================================================
   ATLAS v17 · la identidad de la web publicada sobre la interfaz de version-mil
   · Las palabras de los títulos van dentro de píldoras (y una en amarillo).
   · Las flechas "→" se vuelven la flecha amarilla.
   · Los círculos de los gráficos se corren con el cursor y vuelven solos.
   · Botones y tarjetas siguen apenas al cursor; los encabezados entran al aparecer.
   Nada cambia de lugar ni de función.
   ========================================================================= */
(function (A) {
  /* palabra que va en amarillo en cada título */
  const CLAVE = ["mira", "miradas", "pesan", "hay", "relacionamos", "capas", "lectura", "actuar", "pasos", "leer", "territorio", "voz", "saber", "sostiene", "ojos", "Norte", "parque"];
  const SEL = ".istep h2, .u-doors-title, .u-title, .city-hello h2, #city .step h2, .cp-hero h1, .op-hero h1, .ar-hero h1, .nt-hero h1, .sv-head h2, #suma-voz h2, .ar-title, .nt-radar-w > .nt-h, .nt-inbox-w > .nt-h, .op-race-h h2";

  function pills(h) {
    if (h.dataset.p17 || !h.textContent.trim() || h.querySelector("input,button,svg")) return;
    h.dataset.p17 = 1;
    const label = h.textContent.trim().replace(/\s+/g, " ");
    // conserva los trozos grises (<span class="muted">) como píldoras grises
    const parts = [];
    h.childNodes.forEach(n => {
      const muted = n.nodeType === 1 && n.tagName === "SPAN";
      (n.textContent || "").split(/\s+/).filter(Boolean).forEach(w => parts.push({ w, muted }));
    });
    let used = false;
    h.innerHTML = parts.map(({ w, muted }) => {
      const bare = w.replace(/[.,;:¿?¡!]/g, "");
      const y = !used && CLAVE.includes(bare) ? (used = true) : false;
      return `<span class="w17${y ? " y" : ""}"${muted ? ' style="color:#8a8a84"' : ""}>${w}</span>`;
    }).join("");
    h.classList.add("p17"); h.setAttribute("aria-label", label);
  }

  function arrows(root) {
    root.querySelectorAll(".btn, .half-cta, .to-archivo, a, button, .ar-card-go, .link, .ihint").forEach(el => {
      if (el.dataset.a17 || el.querySelector(".arr17")) return;
      const last = [...el.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim());
      if (!last || !/[→↓]\s*$/.test(last.textContent)) return;
      el.dataset.a17 = 1;
      const dn = /↓\s*$/.test(last.textContent);
      last.textContent = last.textContent.replace(/\s*[→↓]\s*$/, "");
      const i = document.createElement("i"); i.className = "arr17" + (dn ? " dn" : ""); i.setAttribute("aria-hidden", "true");
      last.after(i);
    });
  }

  const run = () => { document.querySelectorAll(SEL).forEach(pills); arrows(document.body); watch(); };
  let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; run(); }); }).observe(document.body, { childList: true, subtree: true });

  /* círculos que se corren con el cursor */
  if (A.repel) {
    A.repel(document.getElementById("intro-svg"), "circle", 75, 30);
    A.repel(() => document.querySelector(".ar-dots-svg"), "circle", 60, 30);
    A.repel(() => document.getElementById("op-map"), "circle", 55, 26);
    const pv = () => document.querySelectorAll(".half-pv svg:not([data-rp]), .nt-hero svg:not([data-rp])").forEach(m => { m.dataset.rp = 1; A.repel(m, "circle", 40, 60); });
    new MutationObserver(pv).observe(document.body, { childList: true, subtree: true }); pv();
    const maps = () => document.querySelectorAll(".cmp-map:not([data-rp])").forEach(m => { m.dataset.rp = 1; A.repel(m, "circle", 40, 10); });
    new MutationObserver(maps).observe(document.body, { childList: true, subtree: true }); maps();
  }

  /* imán suave (solo con mouse) */
  if (matchMedia("(hover:hover)").matches && !A.reduced) {
    let cur = null;
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".btn, .chip, .mpill, .ar-card, .lcard, .norte-btn, .cmp-btn, .ar-stats button");
      if (cur && cur !== el) { cur.style.translate = ""; cur = null; }
      if (!el) return; cur = el;
      const r = el.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
    }, { passive: true });
  }

  /* encabezados que entran */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in17"); }), { threshold: .15 });
  function watch() { document.querySelectorAll(".ev-h:not([data-v17]), .op-sec-h:not([data-v17]), .cpt-h:not([data-v17])").forEach(el => { el.dataset.v17 = 1; el.classList.add("rv17"); io.observe(el); }); }
  run();
})(window.ATLAS);
