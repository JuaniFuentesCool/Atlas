/* =========================================================================
   ATLAS · INTRO v12 (diseño nuevo: palabras en píldoras + puntos)
   Mismo mecanismo de siempre: un escenario fijo y el scroll avanza los pasos.
     0 Miradas · 1 Dispersa · 2 Junta · 3 Ordena y relaciona · 4 Capas ·
     5 Tu propia lectura · 6 Oportunidades · 7 Qué podés hacer
   Los puntos se mueven con el scroll; las palabras entran de a una.
   Dos composiciones: horizontal (compu) y vertical (celular).
   ========================================================================= */
(function (A) {
  const s = A.s, I = window.ATLAS_INFORME;
  const sec = document.getElementById("intro-scroll");
  const svg = document.getElementById("intro-svg");
  svg.setAttribute("data-nohand", "");
  const steps = [...document.querySelectorAll(".istep")];
  const STEPS = 8;
  const WT = [1, 1, 1, 1, 1.7, 1, 1, 1.1];
  const CUM = WT.reduce((a, w) => (a.push(a[a.length - 1] + w), a), [0]), TOT = CUM[STEPS];
  const HOLD = k => k === 4 ? .8 : .42;   // v13: el cambio llega antes, con menos scroll

  const VIO = "#796ba9", VIO2 = "#9a90c8", GRN = "#4fa86d", GRN2 = "#79b788", BLU = "#36b1e7", BLU2 = "#75bde8";
  const YEL = "#f5e444", YP = "#efe7a4", INK = "#111", PILL = "#6f6f6a";
  const COLS = [[VIO, VIO2], [GRN, GRN2], [BLU, BLU2], [YEL, "#f7eb6f"]];

  let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const N = 230;
  const dotsData = Array.from({ length: N }, () => {
    const u = rnd();
    const g = u < .3 ? 0 : u < .6 ? 1 : u < .86 ? 2 : 3;
    return { g, sh: rnd() < .45 ? 1 : 0, rs: rnd(), ga: rnd() * Math.PI * 2, gu: Math.max(1e-4, rnd()), cl: Math.floor(rnd() * 3) };
  });
  // grupo de cada punto en los racimos: celeste, verde, violeta (los amarillos se reparten)
  { const cnt = [0, 0, 0]; dotsData.forEach(d => { d.c = d.g < 3 ? [2, 1, 0][d.g] : d.cl; d.j = cnt[d.c]++; }); }

  let lastAsp = 0, manAct = -1, MODE = null, L = null, dots = [], groups = [], poster = null, layerParts = null, lastAct = -2, curK = -1;

  /* ---------- composiciones ---------- */
  const T = (x, y) => [x * .92, 73 + y * .92];   // coordenadas tomadas del diseño
  function layoutFor(mode) {
    if (mode === "h") return widen({
      W: 1000, H: 560, fs: 21, ph: 38,
      p0: { pills: [["En", ...T(155, 100)], ["mismo", ...T(215, 152)], ["territorio", ...T(168, 203)], ["conviven", ...T(398, 203)], ["distintas", ...T(258, 254)], ["miradas", ...T(148, 305)]], arrow: T(392, 305), legend: T(75, 392), lw: 128, poster: [550, 110, 403, 300] },
      p1: { pills: [["La info", ...T(155, 100)], ["está", ...T(330, 100)], ["dispersa", ...T(215, 152)], ["y algunas", ...T(168, 203)], ["voces", ...T(370, 203)], ["pesan más", ...T(258, 254)], ["que otras", ...T(160, 305)]], cloud: T(790, 210), sig: 60 },
      p2: { pills: [["ATLAS", ...T(200, 130)], ["junta", ...T(300, 182)], ["lo que", ...T(200, 234)], ["hay", ...T(300, 286)]], cl: [T(660, 150), T(880, 150), T(770, 340)], sp: 6.6 },
      p3: { pills: [["Ordena", ...T(200, 150)], ["y", ...T(330, 202)], ["Relaciona", ...T(230, 254)]], venn: [...T(790, 232), 98], note: [...T(110, 330), 210] },
      p4: { pills: [["Territorio", ...T(279, 151)], ["medido en", ...T(279, 229)], ["capas", ...T(279, 305)]], stack: [...T(600, 118), 108, 46, 58], lab: T(790, 118) },
      p5: { pills: [["Armá", ...T(279, 152)], ["tu propia", ...T(279, 230)], ["lectura", ...T(279, 307)]], grid: [...T(413, 147), 27.4, 27.7], note: [...T(733, 330), 220] },
      p6: { pills: [["Donde", ...T(155, 133), 0], ["cruzamos", ...T(405, 133), 0], ["conflictos", ...T(243, 183), VIO], ["necesidades", ...T(168, 234), GRN], ["y recursos", ...T(397, 234), BLU], ["aparecen", ...T(258, 286), 0], ["oportunidades", ...T(175, 339), "Y"]], arrow: T(392, 339), venn: [...T(833, 265), 80] },
      p7: { xs: [225, 350, 480, 610, 738, 862].map(x => x * .92), base: 300, giant: [500, 500, 158], lines: ["Qué podés hacer"] }
    });
    return {
      W: 600, H: 1000, fs: 24, ph: 44,
      p0: { pills: [["En", 170, 110], ["mismo", 250, 162], ["territorio", 180, 214], ["conviven", 420, 214], ["distintas", 280, 266], ["miradas", 160, 318]], arrow: [415, 318], legend: [62, 386], lw: 175, poster: [50, 470, 500, 380] },
      p1: { pills: [["La info", 150, 110], ["está", 330, 110], ["dispersa", 480, 110], ["y algunas", 150, 162], ["voces", 330, 162], ["pesan más", 190, 214], ["que otras", 420, 214]], cloud: [300, 560], sig: 86 },
      p2: { pills: [["ATLAS", 130, 120], ["junta", 300, 120], ["lo que", 470, 120], ["hay", 300, 172]], cl: [[190, 440], [410, 440], [300, 660]], sp: 8.6 },
      p3: { pills: [["Ordena", 130, 140], ["y", 300, 140], ["Relaciona", 470, 140]], venn: [300, 500, 140], note: [60, 790, 480] },
      p4: { pills: [["Territorio", 120, 120], ["medido en", 300, 120], ["capas", 480, 120]], stack: [300, 260, 150, 64, 72], lab: [60, 640] },
      p5: { pills: [["Armá", 130, 140], ["tu propia", 300, 140], ["lectura", 470, 140]], grid: [130, 300, 42, 46], note: [60, 760, 480] },
      p6: { pills: [["Donde", 150, 100, 0], ["cruzamos", 420, 100, 0], ["conflictos", 260, 156, VIO], ["necesidades", 160, 212, GRN], ["y recursos", 420, 212, BLU], ["aparecen", 290, 268, 0], ["oportunidades", 175, 324, "Y"]], arrow: [430, 324], venn: [300, 640, 125] },
      p7: { xs: [70, 160, 250, 340, 430, 520], base: 600, giant: [300, 830, 138], lines: ["Qué podés", "hacer"] }
    };
  }

  /* v13: en pantallas anchas el escenario se estira: el texto queda contra el borde izquierdo
     y los gráficos contra el derecho (sin franjas blancas a los costados) */
  function widen(L) {
    const asp = innerWidth / Math.max(1, innerHeight - 56);
    const W = Math.max(1000, Math.round(560 * asp)), ex = W - 1000;
    if (!ex) return L;
    const R = ex * .9, Lf = ex * .06;
    const sh = (arr, d) => arr.forEach(a => { a[1] += d; });
    L.W = W;
    sh(L.p0.pills, Lf); L.p0.arrow[0] += Lf; L.p0.legend[0] += Lf; L.p0.poster[0] += R;
    sh(L.p1.pills, Lf); L.p1.cloud[0] += R;
    sh(L.p2.pills, Lf); L.p2.cl.forEach(c => c[0] += R);
    sh(L.p3.pills, Lf); L.p3.venn[0] += R; L.p3.note[0] += Lf;
    sh(L.p4.pills, Lf); L.p4.stack[0] += R * .8; L.p4.lab[0] += R * .9;
    sh(L.p5.pills, Lf); L.p5.grid[0] += R * .55; L.p5.note[0] += R;
    sh(L.p6.pills, Lf); L.p6.arrow[0] += Lf; L.p6.venn[0] += R;
    L.p7.xs = L.p7.xs.map(x => x * W / 1000); L.p7.giant[0] = W / 2;
    return L;
  }

  /* ---------- piezas ---------- */
  function pill(parent, txt, x, y, o = {}) {
    const g = s("g", { class: "ip" + (o.cls ? " " + o.cls : ""), transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, parent);
    const inner = s("g", { class: "ip-in", style: `--i:${o.i || 0}` }, g);
    const h = L.ph, r = s("rect", { y: -h / 2, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || PILL, "stroke-width": 1.2 }, inner);
    let w = o.w || 0;
    if (txt) {
      const t = s("text", { "text-anchor": "middle", y: L.fs * .35, class: "ip-t", "font-size": L.fs }, inner, txt);
      w = Math.max(w, (t.getComputedTextLength ? t.getComputedTextLength() : txt.length * L.fs * .5) + L.fs * 2.2);
    }
    if (o.arrow) {
      w = Math.max(w, L.fs * 9);
      s("path", { d: `M${w / 2 - 46} 0H${w / 2 - 20}M${w / 2 - 31} -10L${w / 2 - 20} 0L${w / 2 - 31} 10`, fill: "none", stroke: YEL, "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" }, inner);
    }
    r.setAttribute("x", -w / 2); r.setAttribute("width", w);
    return g;
  }

  function build() {
    const mode = innerWidth / Math.max(1, innerHeight - 56) < .95 ? "v" : "h";
    const asp = Math.round(innerWidth / Math.max(1, innerHeight - 56) * 20);
    if (mode === MODE && asp === lastAsp && svg.childNodes.length) return;
    lastAsp = asp;
    MODE = mode; L = layoutFor(mode);
    svg.innerHTML = "";
    svg.setAttribute("viewBox", `0 0 ${L.W} ${L.H}`);
    const defs = s("defs", {}, svg);
    const blur = s("filter", { id: "i12-blur", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    s("feGaussianBlur", { stdDeviation: 5 }, blur);
    const back = s("g", {}, svg);
    const bgroups = Array.from({ length: STEPS }, (_, k) => s("g", { class: "ig ig" + k }, back));
    const dotG = s("g", {}, svg);
    const front = s("g", {}, svg);
    const fgroups = Array.from({ length: STEPS }, (_, k) => s("g", { class: "ig ig" + k }, front));

    /* 0 · En un mismo territorio conviven distintas miradas */
    {
      const g = fgroups[0], P = L.p0;
      P.pills.forEach(([t, x, y], i) => pill(g, t, x, y, { i, w: L.fs * 7.2 }));
      const ar = pill(g, "", P.arrow[0], P.arrow[1], { arrow: 1, i: 6, cls: "ip-go" });
      ar.addEventListener("click", () => goStep(1));
      const lg = [[VIO, "ciudadanía", "experiencias", "necesidades"], [GRN, "sector público", "gestión", "regulaciones"], [BLU, "sector privado", "capacidades", "financiamiento"]];
      lg.forEach(([c, a, b, d], i) => {
        const x = P.legend[0] + i * P.lw, y = P.legend[1];
        const lgG = s("g", { class: "ip", transform: `translate(${x} ${y})` }, g);
        const inn = s("g", { class: "ip-in", style: `--i:${7 + i}` }, lgG);
        s("circle", { cx: 4, cy: -4, r: 4.5, fill: c }, inn);
        [a, "/" + b, "/" + d].forEach((tx, j) => s("text", { x: 16, y: j * 13, class: "i12-small", "font-size": MODE === "h" ? 11.5 : 14, "font-weight": j ? 400 : 600 }, inn, tx));
      });
      // Afiche de puntos: una grilla que se arremolina alrededor del sol
      const [px, py, pw, ph] = P.poster, pg = s("g", { class: "ip i12-poster" }, bgroups[0]);
      const inn = s("g", { class: "ip-in", style: "--i:2" }, pg);
      s("rect", { x: px, y: py, width: pw, height: ph, fill: "#e4e4e0", stroke: INK, "stroke-width": 1.6 }, inn);
      [[px + pw - 64, py + 12], [px + pw - 64, py + 20], [px + pw - 64, py + 28], [px + pw - 64, py + ph - 28], [px + pw - 64, py + ph - 20]].forEach(([x, y], j) => s("rect", { x, y, width: 52 - (j % 2) * 14, height: 2.4, fill: "#8d8d88" }, inn));
      const sun = [px + pw * .6, py + ph * .38], sr = Math.min(pw, ph) * .13;
      s("circle", { cx: sun[0], cy: sun[1], r: sr * 1.6, fill: "#ffffff", opacity: .6, filter: "url(#i12-blur)" }, inn);
      const pd = s("g", {}, inn);
      const cols = MODE === "h" ? 22 : 18, rows = MODE === "h" ? 14 : 13, gx = (pw - 40) / (cols - 1), gy = (ph - 36) / (rows - 1);
      const pts = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x0 = px + 20 + c * gx, y0 = py + 18 + r * gy;
        const dx = x0 - sun[0], dy = y0 - sun[1], d = Math.hypot(dx, dy) || 1;
        const k = Math.exp(-Math.pow(d / (sr * 3.2), 2));
        const a = Math.atan2(dy, dx) + k * 1.4, dd = d * (1 - .45 * k);
        const x = sun[0] + Math.cos(a) * dd, y = sun[1] + Math.sin(a) * dd;
        if (Math.hypot(x - sun[0], y - sun[1]) < sr * 1.15) continue;
        if (x > px + pw * .78 && y < py + ph * .32 && (c + r) % 2) continue;
        pts.push({ k, a, d: dd, el: s("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: (2 + k * .9).toFixed(2), fill: INK }, pd) });
      }
      s("circle", { cx: sun[0], cy: sun[1], r: sr, fill: YEL, filter: "url(#i12-blur)" }, inn);
      s("circle", { cx: sun[0], cy: sun[1], r: sr * .82, fill: YEL }, inn);
      poster = { pts, sun };
    }

    /* 1 · La info está dispersa y algunas voces pesan más que otras */
    L.p1.pills.forEach(([t, x, y], i) => pill(fgroups[1], t, x, y, { i }));

    /* 2 · ATLAS junta lo que hay */
    L.p2.pills.forEach(([t, x, y], i) => pill(fgroups[2], t, x, y, { i, w: L.fs * 5.4 }));

    /* 3 · Ordena y relaciona: tres círculos con su intersección amarilla */
    {
      const [cx, cy, R] = L.p3.venn, d = R * .62;
      const C = [[cx, cy - d], [cx - d * .866, cy + d / 2], [cx + d * .866, cy + d / 2]];
      L.p3.C = C; L.p3.R = R;
      const vg = s("g", { class: "ip" }, bgroups[3]);
      venn(s("g", { class: "ip-in", style: "--i:1" }, vg), C, R, [VIO2, GRN2, BLU2], 1.6);
      L.p3.pills.forEach(([t, x, y], i) => pill(fgroups[3], t, x, y, { i, w: L.fs * 5.6 }));
      note(fgroups[3], L.p3.note, "Cada dato encuentra su tema y su voz. Cruzando información aparecen coincidencias, tensiones y vacíos.");
    }

    /* 4 · Territorio medido en capas */
    {
      const g = bgroups[4], [sx, sy, hw, hh, gap] = L.p4.stack;
      L.p4.pills.forEach(([t, x, y], i) => pill(fgroups[4], t, x, y, { i, w: L.fs * 6 }));
      const GR = I.grupos.slice().reverse();     // de arriba (antecedentes) hacia abajo
      layerParts = GR.map((gr, i) => {
        const y = sy + i * gap;
        const lg = s("g", { class: "ip" }, g), li = s("g", { class: "ip-in", style: `--i:${i}` }, lg);
        const full = s("g", { class: "i12-full" }, li);
        s("path", { d: `M${sx - hw} ${y} L${sx} ${y - hh} L${sx + hw} ${y} L${sx} ${y + hh} Z`, fill: "#fff", stroke: PILL, "stroke-width": 1.3 }, full);
        s("path", { d: `M${sx - hw * .78} ${y} L${sx} ${y - hh * .78} L${sx + hw * .78} ${y} L${sx} ${y + hh * .78} Z`, fill: YEL }, full);
        const v = s("path", { class: "i12-v", d: `M${sx - hw * .92} ${y - hh * .18} L${sx} ${y + hh * .82} L${sx + hw * .92} ${y - hh * .18} M${sx + hw * .92} ${y - hh * .18 - 9} L${sx} ${y + hh * .82 - 9} L${sx - hw * .92} ${y - hh * .18 - 9}`, fill: "none", stroke: PILL, "stroke-width": 1.3, "stroke-linejoin": "round" }, li);
        const lx = L.p4.lab[0], ly = MODE === "h" ? L.p4.lab[1] + i * gap : L.p4.lab[1] + i * 60;
        const lab = s("g", { class: "i12-lab", transform: `translate(${lx} ${ly})` }, s("g", { class: "ip-in", style: `--i:${3 + i}` }, s("g", { class: "ip" }, fgroups[4])));
        s("circle", { cx: -12, cy: -4.5, r: 5, fill: YEL, class: "i12-lab-dot" }, lab);
        s("text", { class: "i12-lab-t", "font-size": MODE === "h" ? 15 : 19 }, lab, gr.nombre.toLowerCase());
        s("text", { class: "i12-lab-c", y: MODE === "h" ? 18 : 22, "font-size": MODE === "h" ? 11.5 : 13.5 }, lab, gr.cats.map(c => c.nombre).join(" · "));
        lab.addEventListener("pointerenter", () => { manAct = i; lastAct = -2; render(A.progress(sec)); });
        lab.addEventListener("pointerleave", () => { manAct = -1; lastAct = -2; render(A.progress(sec)); });
        return { full, v, lab };
      });
    }

    /* 5 · Armá tu propia lectura */
    L.p5.pills.forEach(([t, x, y], i) => pill(fgroups[5], t, x, y, { i, w: L.fs * 5.8 }));
    note(fgroups[5], L.p5.note, "Elegí una mirada, cruzá la evidencia y, si querés, armá un informe para presentar, citar y conocer más el espacio.");

    /* 6 · Donde cruzamos conflictos, necesidades y recursos aparecen oportunidades */
    {
      L.p6.pills.forEach(([t, x, y, c], i) => pill(fgroups[6], t, x, y, { i, stroke: c && c !== "Y" ? c : (c === "Y" ? "#c9b92a" : PILL), fill: c === "Y" ? YEL : "#fff" }));
      const ar = pill(fgroups[6], "", L.p6.arrow[0], L.p6.arrow[1], { arrow: 1, i: 8, cls: "ip-go" });
      ar.addEventListener("click", () => goStep(7));
      const [cx, cy, R] = L.p6.venn, d = R * .62;
      const C = [[cx, cy - d], [cx - d * .866, cy + d / 2], [cx + d * .866, cy + d / 2]];
      const vg = s("g", { class: "ip" }, fgroups[6]), inn = s("g", { class: "ip-in", style: "--i:3" }, vg);
      venn(inn, C, R, [VIO, GRN, BLU], 1.5);
      [["Ciudadanía"], ["Sector", "Público"], ["Sector", "Privado"]].forEach((lns, i) => {
        const ux = (C[i][0] - cx) / d, uy = (C[i][1] - cy) / d, lx = cx + ux * (d + R * .42), ly = cy + uy * (d + R * .42);
        lns.forEach((t, j) => s("text", { x: lx, y: ly + (j - (lns.length - 1) / 2) * 15 + 5, "text-anchor": "middle", class: "i12-vl", "font-size": MODE === "h" ? 13.5 : 16 }, inn, t));
      });
    }

    /* 7 · Qué podés hacer */
    {
      const g = fgroups[7], P = L.p7;
      const items = [["Elegí tu mirada", "umbral/mirada"], ["Seleccioná una puerta", "umbral"], ["Caminá el parque", "recorrido"], ["Explorá oportunidades", "oportunidades"], ["Consultá la evidencia", "archivo"], ["Compará espacios", "compara"]];
      items.forEach(([t, r], i) => {
        const it = s("g", { class: "ip i12-go", transform: `translate(${P.xs[i]} ${P.base})`, role: "link", tabindex: 0, "aria-label": t }, g);
        const inn = s("g", { class: "ip-in", style: `--i:${i}` }, it);
        const tx = s("text", { transform: "rotate(-90)", class: "ip-t i12-vt", "font-size": MODE === "h" ? 21 : 23 }, inn, t);
        const w = tx.getComputedTextLength ? tx.getComputedTextLength() : 160;
        s("line", { x1: 6, y1: 0, x2: 6, y2: -w, stroke: INK, "stroke-width": 1, class: "i12-ul" }, inn);
        s("rect", { x: -24, y: -w - 6, width: 36, height: w + 46, fill: "transparent" }, inn);
        s("path", { class: "i12-arr", d: "M-4 34V14M-12 22L-4 14L4 22", fill: "none", stroke: YEL, "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" }, inn);
        const go = () => { A.intro.done(); location.hash = "#" + r; };
        it.addEventListener("click", go);
        it.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
      });
      const [gx, gy, fs] = P.giant;
      P.lines.forEach((t, j) => {
        const gg = s("g", { class: "ip" }, g);
        const tt = s("text", { x: gx, y: gy + j * fs * .86, "text-anchor": "middle", class: "ip-in i12-giant", style: `--i:${2 + j}`, "font-size": fs }, gg, t);
        const w = tt.getComputedTextLength ? tt.getComputedTextLength() : 0, max = L.W - 36;
        if (w > max) tt.setAttribute("font-size", (fs * max / w).toFixed(1));
      });
    }

    const CATN = I.grupos.flatMap(g => g.cats.map(c => c.nombre)), PER = ["ciudadanía", "sector público", "sector privado", "ATLAS"];
    dots = dotsData.map((d, i) => Object.assign({}, d, { el: s("circle", { r: 0, class: "idot" }, dotG), tema: CATN[i % CATN.length] + " · " + PER[d.g], ox: 0, oy: 0, vx: 0, vy: 0, bx: 0, by: 0, br: 0 }));
    preparePositions();
    groups = bgroups.map((g, k) => [g, fgroups[k]]);
    lastAct = -2; curK = -1;
    render(A.progress(sec));
  }

  let vid = 0;
  function venn(g, C, R, cols, w) {
    const id = "iv" + (vid++), defs = svg.querySelector("defs");
    C.forEach((c, i) => s("circle", { cx: c[0], cy: c[1], r: R }, s("clipPath", { id: id + "-" + i }, defs)));
    const a = s("g", { "clip-path": `url(#${id}-1)` }, g), b = s("g", { "clip-path": `url(#${id}-2)` }, a);
    s("circle", { cx: C[0][0], cy: C[0][1], r: R, fill: YEL }, b);
    C.forEach((c, i) => s("circle", { cx: c[0], cy: c[1], r: R, fill: "none", stroke: cols[i], "stroke-width": w }, g));
  }
  function note(g, [x, y, w], txt) {
    const ng = s("g", { class: "ip", transform: `translate(${x} ${y})` }, g);
    const fo = s("foreignObject", { width: w, height: 110, class: "ip-in", style: "--i:4" }, ng);
    const div = document.createElement("div"); div.className = "i12-note" + (MODE === "v" ? " big" : ""); div.textContent = txt; fo.appendChild(div);
  }

  /* posiciones fijas de cada punto en cada paso */
  function preparePositions() {
    const P1 = L.p1, P2 = L.p2, P3 = L.p3;
    seed = 7;
    dots.forEach(d => {
      const rr = Math.min(Math.sqrt(-2 * Math.log(d.gu)), 2.9) * P1.sig;
      d.p1 = [P1.cloud[0] + Math.cos(d.ga) * rr * (MODE === "h" ? 1.08 : 1), P1.cloud[1] + Math.sin(d.ga) * rr];
      d.r1 = 1.1 + Math.pow(d.rs, 3) * (MODE === "h" ? 6.5 : 8);
      const cc = P2.cl[d.c], a = d.j * 2.39996, rad = P2.sp * Math.sqrt(d.j + .5);
      d.p2 = [cc[0] + Math.cos(a) * rad, cc[1] + Math.sin(a) * rad * .92];
      d.r2 = 1.8 + d.rs * (MODE === "h" ? 5.6 : 6.4);
      if (d.g < 3) {
        const C = P3.C, R = P3.R; let x = C[d.g][0], y = C[d.g][1], ok = false;
        for (let t = 0; t < 300 && !ok; t++) {
          const a2 = rnd() * Math.PI * 2, r2 = Math.sqrt(rnd()) * (R - 8);
          x = C[d.g][0] + Math.cos(a2) * r2; y = C[d.g][1] + Math.sin(a2) * r2;
          ok = C.every((c, j) => j === d.g || Math.hypot(x - c[0], y - c[1]) > R + 6);
        }
        d.p3 = [x, y]; d.r3 = 1.6 + d.rs * (MODE === "h" ? 5 : 6.5);
      } else { d.p3 = [P3.C[0][0], P3.C[0][1] + P3.R * .62]; d.r3 = 0; }
    });
  }

  function layout(k, d, i) {
    const col = COLS[d.g][d.sh];
    switch (k) {
      case 0: return [d.p1[0], d.p1[1], 0, col, 1, col, 0];
      case 1: return [d.p1[0], d.p1[1], d.r1, col, 1, col, 0];
      case 2: return [d.p2[0], d.p2[1], d.r2, col, 1, col, 0];
      case 3: return [d.p3[0], d.p3[1], d.r3, col, 1, col, 0];
      case 4: { const [sx, sy] = L.p4.stack; return [sx, sy + 60, 0, col, 1, col, 0]; }
      case 5: {
        const G = L.p5.grid;
        if (i >= 72) return [G[0] + 4 * G[2], G[1] + 4 * G[3], 0, YP, 0, YP, 0];
        const c = i % 9, r = Math.floor(i / 9), on = c === 3 && r === 5;
        return [G[0] + c * G[2], G[1] + r * G[3], MODE === "h" ? (on ? 8.6 : 8) : (on ? 13 : 12), on ? YEL : YP, on ? 1 : 0, on ? YEL : "#ece39a", 1.1];
      }
      default: { const [cx, cy] = L.p6.venn; return [cx, cy, 0, col, 1, col, 0]; }
    }
  }

  function at(p) {
    const f = A.clamp(p, 0, 1) * TOT;
    let k = 0; while (k < STEPS - 1 && f >= CUM[k + 1]) k++;
    return [k, A.clamp((f - CUM[k]) / WT[k], 0, .9999)];
  }
  const hex = h => [1, 3, 5].map(j => parseInt(h.slice(j, j + 2), 16));
  const mix = (a, b, t) => "#" + hex(a).map((v, j) => Math.round(v + (hex(b)[j] - v) * t).toString(16).padStart(2, "0")).join("");

  function render(p) {
    if (!L) return;
    const [k, local] = at(p);
    const t = A.ease(A.seg(local, HOLD(k), 1)), k2 = Math.min(STEPS - 1, k + 1);
    const shown = t > .5 ? k2 : k;
    if (shown !== curK) {
      curK = shown;
      steps.forEach((el, i) => el.classList.toggle("on", i === shown));
      groups.forEach((gs, i) => gs.forEach(g => g.classList.toggle("on", i === shown)));
      svg.dataset.step = shown;
    }
    dots.forEach((d, i) => {
      const a = layout(k, d, i), b = layout(k2, d, i), e = d.el;
      d.bx = A.lerp(a[0], b[0], t); d.by = A.lerp(a[1], b[1], t); d.br = Math.max(0, A.lerp(a[2], b[2], t));
      e.setAttribute("cx", (d.bx + d.ox).toFixed(1));
      e.setAttribute("cy", (d.by + d.oy).toFixed(1));
      e.setAttribute("r", d.br.toFixed(2));
      e.setAttribute("fill", a[3] === b[3] ? a[3] : mix(a[3], b[3], t));
      e.setAttribute("fill-opacity", A.lerp(a[4], b[4], t).toFixed(2));
      e.setAttribute("stroke", a[5] === b[5] ? a[5] : mix(a[5], b[5], t));
      e.setAttribute("stroke-width", A.lerp(a[6], b[6], t).toFixed(2));
    });
    // capas: se enciende una por vez, de arriba hacia abajo
    if (layerParts) {
      const act = manAct >= 0 && k === 4 ? manAct : k === 4 ? Math.min(4, Math.floor(local / HOLD(4) * 5)) : (k > 4 ? 4 : 0);
      if (act !== lastAct) {
        lastAct = act;
        layerParts.forEach((lp, i) => {
          lp.full.style.opacity = i === act ? 1 : 0;
          lp.v.style.opacity = i === act ? 0 : 1;
          lp.lab.classList.toggle("on", i === act);
        });
      }
    }
    if (p > .97) A.store.set("introVista", true);
  }

  function goStep(k) {
    const total = sec.offsetHeight - innerHeight;
    const y = sec.offsetTop + total * (CUM[k] + .05) / TOT;
    scrollTo({ top: y, behavior: A.reduced ? "auto" : "smooth" });
  }

  // el afiche respira: los puntos giran despacio alrededor del sol
  /* v13: los puntos se corren con el cursor y muestran su tema */
  const tip = document.createElement("div"); tip.className = "bub-tip i13-tip"; document.querySelector("#view-intro .istage").appendChild(tip);
  let pmx = -9999, pmy = -9999;
  svg.addEventListener("pointermove", e => {
    const ctm = svg.getScreenCTM(); if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse()); pmx = p.x; pmy = p.y;
  });
  svg.addEventListener("pointerleave", () => { pmx = pmy = -9999; tip.classList.remove("on"); });
  A.loop(() => {
    if (document.body.dataset.view !== "intro" || !dots.length) return;
    let best = null, bd = 1e9;
    const R = MODE === "h" ? 70 : 90;
    dots.forEach(d => {
      if (d.br < .5) { d.ox *= .8; d.oy *= .8; return; }
      const x = d.bx + d.ox, y = d.by + d.oy, dx = x - pmx, dy = y - pmy, dist = Math.hypot(dx, dy) || .01;
      if (dist < R && curK !== 5) { const f = (1 - dist / R) * 3.2; d.vx += dx / dist * f; d.vy += dy / dist * f; }
      d.vx += -d.ox * .08; d.vy += -d.oy * .08; d.vx *= .78; d.vy *= .78; d.ox += d.vx; d.oy += d.vy;
      d.el.setAttribute("cx", (d.bx + d.ox).toFixed(1)); d.el.setAttribute("cy", (d.by + d.oy).toFixed(1));
      const dd = Math.hypot(d.bx + d.ox - pmx, d.by + d.oy - pmy);
      if (dd < d.br + 8 && dd < bd) { bd = dd; best = d; }
    });
    if (best && curK >= 1 && curK <= 3) {
      const ctm = svg.getScreenCTM(), st = tip.parentElement.getBoundingClientRect();
      const p = new DOMPoint(best.bx + best.ox, best.by + best.oy - best.br).matrixTransform(ctm);
      tip.textContent = best.tema; tip.style.left = (p.x - st.left) + "px"; tip.style.top = (p.y - st.top - 6) + "px"; tip.classList.add("on");
    } else tip.classList.remove("on");
  });
  let tt = 0;
  A.loop(dt => {
    if (document.body.dataset.view !== "intro" || curK !== 0 || !poster) return;
    tt += dt;
    const [sx, sy] = poster.sun;
    poster.pts.forEach(q => {
      const a = q.a + Math.sin(tt * .6) * .07 * q.k, dd = q.d * (1 + Math.sin(tt * .9 + q.a * 2) * .012 * q.k);
      q.el.setAttribute("cx", (sx + Math.cos(a) * dd).toFixed(1));
      q.el.setAttribute("cy", (sy + Math.sin(a) * dd).toFixed(1));
    });
  });

  let rz = null;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(build, 150); });
  A.intro = {
    update() { if (!L) build(); render(A.progress(sec)); },
    done() { A.store.set("introVista", true); }
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { MODE = null; build(); });
  build();
})(window.ATLAS);
