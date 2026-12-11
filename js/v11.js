/* =========================================================================
   ATLAS v11 · capa de identidad (sólo piel, no cambia ninguna función)
   - Logo que se forma al cargar y en el margen superior izquierdo
   - Palabra gigante al corte en cada pantalla
   - Trazos finos y "a mano" en todos los gráficos
   ========================================================================= */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const TRI = "M150 110.6A76.8 76.8 0 0 1 188.4 177.2A76.8 76.8 0 0 1 111.6 177.2A76.8 76.8 0 0 1 150 110.6Z";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Logo: tres círculos que se acercan; en el cruce aparece el triángulo */
  const logo = (labels, sw) => `<svg class="v11-logo" viewBox="${labels ? "-10 -10 320 320" : "20 20 260 260"}" aria-hidden="true">
    <g fill="none" stroke="#111" stroke-width="${sw}" filter="url(#v11hand)">
      <circle class="c c1" cx="150" cy="107" r="80"/><circle class="c c2" cx="191.6" cy="179" r="80"/><circle class="c c3" cx="108.4" cy="179" r="80"/></g>
    <path class="t" d="${TRI}" fill="#111"/>
    ${labels ? `<g class="w" font-size="8" letter-spacing="2" fill="#111" text-anchor="middle"><text x="150" y="14">• SE PIDE</text><text x="270" y="290">SE PUEDE •</text><text x="30" y="290">• SE SOSTIENE</text></g>` : ""}
  </svg>`;

  /* Filtro de trazo a mano (más suave que el boceto original) */
  const defs = document.createElementNS(NS, "svg");
  defs.setAttribute("width", 0); defs.setAttribute("height", 0); defs.setAttribute("aria-hidden", "true");
  defs.style.position = "absolute";
  defs.innerHTML = `<filter id="v11hand" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  document.body.appendChild(defs);

  /* 1 · Carga */
  if (!reduced) {
    const ld = document.createElement("div");
    ld.className = "v11-load"; ld.setAttribute("aria-hidden", "true");
    ld.innerHTML = logo(true, 1.1) + `<p><span class="atlas-word">ATLAS</span> · territorios compartidos</p>`;
    document.body.appendChild(ld);
    setTimeout(() => { ld.classList.add("out"); setTimeout(() => ld.remove(), 700); }, 2500);
    ld.addEventListener("click", () => ld.classList.add("out"));
  }

  /* 2 · Logo animado arriba a la izquierda (se re-forma al volver al inicio) */
  const brand = document.querySelector(".topbar .brand");
  if (brand) {
    const mk = document.createElement("span"); mk.className = "v11-mark";
    const paint = () => { mk.innerHTML = logo(false, 9); };
    paint(); brand.prepend(mk);
    brand.addEventListener("mouseenter", paint);
  }

  /* 3 · ATLAS en la letra de ATLAS, Norte en otra voz */
  const nb = document.querySelector(".norte-btn span");
  if (nb) nb.innerHTML = `<span class="atlas-word">ATLAS</span> <em>Norte</em>`;
  if (brand) brand.insertAdjacentHTML("beforeend", `<span class="atlas-word" aria-hidden="true">ATLAS</span>`);
  /* Marca: si está instalada Elite Danger, ATLAS se escribe con ella; si no, queda el logotipo dibujado */
  try {
    document.fonts.load('700 20px "ATLAS Marca"').then(f => {
      if (f && f.length && document.fonts.check('700 20px "ATLAS Marca"')) document.documentElement.classList.add("has-marca");
    }).catch(() => {});
  } catch (e) {}

  /* 4 · Palabra gigante al corte, una por pantalla */
  const GIANT = {
    archivo: [["Evi", "den", "cia"], "02", ".archivo", "#ar-hero"],
    oportunidades: [["Opor", "tuni", "dades"], "03", "#view-oportunidades", "#op", "Dónde se cruzan lo que se pide, lo que se puede y lo que se sostiene."],
    compara: [["Com", "pará"], "04", "#view-compara", "#cp", "Los mismos ojos para leer otros parques."],
    norte: [["Nor", "te"], "05", "#view-norte", "#nt"]
  };
  Object.entries(GIANT).forEach(([v, [word, code, parentSel, beforeSel, side]]) => {
    const parent = document.querySelector(parentSel), before = document.querySelector(beforeSel);
    if (!parent || !before || before.parentNode !== parent) return;
    const w = document.createElement("div");
    w.className = "v11-giant-wrap v11-g-" + v + " l" + word.length; w.dataset.v = v;
    w.innerHTML = `<span class="v11-giant${v === "norte" ? " serif" : ""}" aria-hidden="true">${word.map((l, i) => `<span class="gl gl${i}"><span>${l}</span></span>`).join("")}</span><div class="v11-info">${side ? `<p class="v11-side">${side}</p>` : ""}</div>`;
    parent.insertBefore(w, before);
  });

  /* 4b · Cada portada muestra el título gigante y, en la misma pantalla, la información que lo explica.
     Los bloques se mueven (no se copian) apenas existen: las funciones siguen intactas. */
  const HERO = {
    archivo: () => [document.getElementById("ar-hero")],
    oportunidades: () => [document.querySelector("#op .op-lead")],
    compara: () => [document.querySelector("#cp .cp-lead")]
  };
  function heroes() {
    document.querySelectorAll(".v11-giant-wrap").forEach(w => {
      const info = w.querySelector(".v11-info"), f = HERO[w.dataset.v];
      if (info && f) f().forEach(el => { if (el && !info.contains(el)) info.appendChild(el); });
    });
  }
  heroes();
  /* Título que se arma: las sílabas suben desde abajo y la franja amarilla se estira */
  const play = () => {
    const w = document.querySelector(`#view-${document.body.dataset.view} .v11-giant-wrap, .v11-g-${document.body.dataset.view}`);
    if (!w || reduced) return;
    w.classList.remove("play"); void w.offsetWidth; w.classList.add("play");
  };
  new MutationObserver(() => { heroes(); play(); setTimeout(heroes, 120); setTimeout(heroes, 700); }).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });
  setTimeout(() => { heroes(); play(); }, 60);

  new MutationObserver(() => { setTimeout(() => recolor(document.body), 450); setTimeout(() => recolor(document.body), 1400); }).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });

  /* 6 · Íconos de la familia ATLAS (js/v11-icons.js) */
  const A = window.ATLAS;
  document.querySelectorAll("[data-ico]").forEach(el => { el.innerHTML = A.ico(el.dataset.ico); });
  const cmp = document.querySelector(".cmp-btn svg"); if (cmp) cmp.outerHTML = A.ico("comparar");
  const CAPA_ICO = { parque: "arbol", seguridad: "reloj", transito: "recorrido", personas: "personas", ruido: "sonido", proyectos: "capas", eventos: "lugar", noticias: "documento", voces: "charla", restricciones: "libro", censo: "publico" };
  const dockIcons = () => document.querySelectorAll("#dock button[data-id]").forEach(b => {
    const n = CAPA_ICO[b.dataset.id], sv = b.querySelector("svg:not(.ico)");
    if (n && sv) sv.outerHTML = A.ico(n);
  });
  dockIcons(); setTimeout(dockIcons, 600);

  /* 7 · Trazos finos y a mano en todos los gráficos */
  const SKIP_HAND = el => el.closest("#park-svg, #city-svg, #minimap-svg, .v11-logo, .v11-mark, [data-nohand]");
  function thin(root) {
    root.querySelectorAll("svg [stroke-width]:not([data-v11])").forEach(el => {
      el.setAttribute("data-v11", "");
      if (el.closest(".v11-logo, [data-nohand]")) return;
      const sw = parseFloat(el.getAttribute("stroke-width"));
      if (!(sw > 1.2)) return;
      const fill = (el.getAttribute("fill") || "").toLowerCase();
      const open = fill === "none" || fill === "transparent" || /^(line|polyline)$/i.test(el.tagName);
      el.setAttribute("stroke-width", (open ? Math.max(.9, sw * .5) : Math.max(.8, sw * .55)).toFixed(2));
      if (open && !SKIP_HAND(el) && /^(line|polyline|path)$/i.test(el.tagName)) el.setAttribute("filter", "url(#v11hand)");
    });
  }
  /* 8 · Gramática de los gráficos: nada de bloques llenos de color.
     Formas grandes de color → contorno fino + tinte muy suave.
     Superficies verdes pálidas (parque) → papel. El amarillo queda lleno: es el color que manda.
     Los puntos chicos conservan su color (codifican a cada sector). */
  const rgb = c => { const m = (c || "").match(/[\d.]+/g); return m && m.length >= 3 ? m.slice(0, 4).map(Number) : null; };
  function recolor(root) {
    const bySvg = new Map();
    root.querySelectorAll("svg rect:not([data-v11c]), svg circle:not([data-v11c]), svg ellipse:not([data-v11c]), svg path:not([data-v11c]), svg polygon:not([data-v11c])").forEach(el => {
      el.setAttribute("data-v11c", "");
      if (el.closest(".v11-logo, .v11-mark, .ico, pattern, defs, [data-nohand]") || !el.hasAttribute("fill")) return;
      const c = rgb(getComputedStyle(el).fill); if (!c || (c[3] !== undefined && c[3] < .2)) return;
      const [r, g, b] = c, mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx - mn;
      const yellow = r > 200 && g > 190 && b < 140;
      let bb; try { bb = el.getBBox(); } catch (e) { return; }
      if (!bb.width && !bb.height) { el.removeAttribute("data-v11c"); return; }
      const small = bb.width < 9 && bb.height < 9;
      const grey = sat < 14 && mx > 110 && mx < 215;
      if (sat > 70 || yellow || grey) {
        const sc = yellow ? "rgb(222,196,20)" : `rgb(${r},${g},${b})`;
        el.setAttribute("fill", `rgba(${r},${g},${b},${small ? .45 : yellow ? .32 : .16})`);
        if (!el.getAttribute("stroke") || el.getAttribute("stroke") === "none" || /^#?(111|111111|000|fff|ffffff)$/i.test((el.getAttribute("stroke") || "").replace("#", "")))
          el.setAttribute("stroke", sc);
        if (!el.getAttribute("stroke-width") || parseFloat(el.getAttribute("stroke-width")) > 1.6) el.setAttribute("stroke-width", small ? ".8" : "1.1");
        el.setAttribute("data-v11t", "");
        const sv = el.ownerSVGElement; if (sv && !small) { if (!bySvg.has(sv)) bySvg.set(sv, []); bySvg.get(sv).push(bb); }
      } else if (sat > 12 && mn > 190 && g >= r && bb.width > 40) {
        el.setAttribute("fill", "#f1f1ec");          // verdes pálidos del plano → papel
      }
    });
    bySvg.forEach((boxes, sv) => sv.querySelectorAll("text").forEach(t => {
      const f = rgb(getComputedStyle(t).fill); if (!f || f[0] < 235 || f[1] < 235 || f[2] < 235) return;
      let tb; try { tb = t.getBBox(); } catch (e) { return; }
      const cx = tb.x + tb.width / 2, cy = tb.y + tb.height / 2;
      if (boxes.some(b => cx > b.x && cx < b.x + b.width && cy > b.y && cy < b.y + b.height)) t.setAttribute("fill", "#111");
    }));
  }

  let pend = false;
  new MutationObserver(() => {
    if (pend) return; pend = true;
    (window.requestIdleCallback || setTimeout)(() => { pend = false; thin(document.body); recolor(document.body); }, { timeout: 300 });
  }).observe(document.body, { childList: true, subtree: true });
  thin(document.body); recolor(document.body);

  /* 9 · Texturas al pasar el cursor (puertas, módulos de Norte, temas de fichas, cifras) */
  const TX = [["#u-doors .half", ["", "t-lines", "t-grid"]], [".nt-does li", ["", "t-lines", "t-grid", "t-rings"]], [".fx-tile", ["", "t-lines", "t-grid"]], [".nm-c", ["t-lines"]], [".op-kpis > div:not(.ok2)", ["t-lines"]]];
  function textures() {
    TX.forEach(([sel, kinds]) => document.querySelectorAll(sel).forEach((el, i) => {
      if (el.dataset.tx) return; el.dataset.tx = "1";
      el.classList.add("tx"); const k = kinds[i % kinds.length]; if (k) el.classList.add(k);
    }));
  }
  let txPend = false;
  new MutationObserver(() => { if (txPend) return; txPend = true; setTimeout(() => { txPend = false; textures(); }, 200); }).observe(document.body, { childList: true, subtree: true });
  textures();
})();
