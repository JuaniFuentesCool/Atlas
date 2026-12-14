/* =========================================================================
   ATLAS v19 · ajustes de la revisión del 12/12 (sin cambiar cómo funciona)
   ========================================================================= */
(function (A) {
  /* Intro: "Bajá para conocer el proyecto" centrado abajo, en el medio de la pantalla */
  const hint = document.querySelector("#view-intro .ihint"), stage = document.querySelector("#view-intro .istage");
  if (hint && stage) {
    stage.appendChild(hint);
    // v21: al tocarlo, baja a la pantalla siguiente (una sola vez; después se scrollea)
    hint.setAttribute("role", "button"); hint.tabIndex = 0;
    const go = () => { const sec = document.querySelector("#view-intro .iscroll"), n = document.querySelectorAll("#view-intro .istep").length;
      const top = sec.getBoundingClientRect().top + scrollY, span = sec.offsetHeight - innerHeight;
      scrollTo({ top: top + span / n + 4, behavior: "smooth" }); };
    hint.addEventListener("click", go); hint.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  }
  /* v21: botón "Ver landing page" en la barra de arriba (compu y celular) */
  { const a = document.createElement("a"); a.className = "lp21"; a.target = "_blank"; a.rel = "noopener";
    a.href = "https://www.figma.com/proto/BiIsyZ2jroNt3jM9GRfgMS/Tesis?node-id=2351-39&t=FMGUoy8WRPfIl0C4-1&scaling=scale-down-width&content-scaling=fixed&page-id=2199%3A360&starting-point-node-id=2351%3A39";
    a.innerHTML = 'Ver landing page <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    const snd = document.querySelector(".topbar .snd18"), tb = document.querySelector(".topbar");
    if (snd) snd.before(a); else if (tb) tb.appendChild(a); }
})(window.ATLAS);
