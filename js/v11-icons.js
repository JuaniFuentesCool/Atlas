/* =========================================================================
   ATLAS v11 · ÍCONOS
   Familia propia: grilla de 24, trazo 1,75, puntas y uniones redondeadas.
   Uso: A.ico("binoculares")  →  <svg> listo para insertar
        A.icoPaths("dron")     →  sólo los trazos (para dibujar dentro de otro SVG)
   ========================================================================= */
(function (A) {
  const I = {
    accesibilidad: '<circle cx="13.5" cy="4" r="1.6"/><path d="M8 8.5l5-1 2.5 3.5H11l2 4h4.5l1.5 4"/><path d="M8.6 12.6A5 5 0 1 0 14 19.6"/>',
    subir: '<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4.5 14v4.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    bajar: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M4.5 14v4.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    tablet: '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="17.5" r=".6"/>',
    arbol: '<path d="M12 3l-4 5h2.2L7 12.5h2.4L6 17h12l-3.4-4.5H17L13.8 8H16z"/><path d="M12 17v4"/>',
    filtro: '<path d="M4 7h16M7 12h10M10 17h4"/>',
    comparar: '<circle cx="6.5" cy="5.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/><path d="M6.5 7.5V14a3 3 0 0 0 3 3h2"/><path d="M17.5 16.5V10a3 3 0 0 0-3-3h-2"/><path d="M10 15l1.5 2L10 19M14 5l-1.5 2L14 9"/>',
    charla: '<path d="M4 5h11v7H8.5L5.5 14.5V12H4z"/><path d="M15 9h5v7h-1.5v2.5L15.5 16H10v-2"/>',
    lugar: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/>',
    recorrido: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h8"/>',
    red: '<rect x="9.5" y="3.5" width="5" height="4" rx=".8"/><rect x="3.5" y="16.5" width="5" height="4" rx=".8"/><rect x="15.5" y="16.5" width="5" height="4" rx=".8"/><path d="M12 7.5v4.5M6 16.5V12h12v4.5"/>',
    privado: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 7h.01M12 7h.01M15 7h.01M9 10h.01M12 10h.01M15 10h.01M9 13h.01M12 13h.01M15 13h.01"/><path d="M10 21v-3.5h4V21"/>',
    publico: '<path d="M3.5 9L12 4l8.5 5z"/><path d="M5.5 9v8M9.5 9v8M14.5 9v8M18.5 9v8M3.5 20h17M4.5 17h15"/>',
    sol: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    sonido: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    wifi: '<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a7.6 7.6 0 0 1 11 0M9.4 16a3.4 3.4 0 0 1 5.2 0"/><circle cx="12" cy="19" r=".9" fill="currentColor"/>',
    capas: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12L12 16.5 20.5 12"/><path d="M3.5 15.5L12 20l8.5-4.5"/>',
    documento: '<rect x="5.5" y="3" width="13" height="18" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
    dron: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.2 8.2L10.5 10.5M15.8 8.2l-2.3 2.3M8.2 15.8l2.3-2.3M15.8 15.8l-2.3-2.3"/><path d="M12 9.6l2.6 4.4H9.4z"/>',
    libro: '<path d="M12 6.5C9.5 4.8 6.5 4.5 3.5 5v13c3-.5 6-.2 8.5 1.5 2.5-1.7 5.5-2 8.5-1.5V5c-3-.5-6-.2-8.5 1.5z"/><path d="M12 6.5v13"/>',
    binoculares: '<circle cx="7" cy="16" r="3.5"/><circle cx="17" cy="16" r="3.5"/><path d="M4 15.5L6 5h3.5l.5 8M20 15.5L18 5h-3.5l-.5 8M10.5 15.5h3"/>',
    personas: '<circle cx="12" cy="6" r="2.3"/><circle cx="5.8" cy="8.5" r="1.8"/><circle cx="18.2" cy="8.5" r="1.8"/><path d="M8.5 20v-5.5a3.5 3.5 0 0 1 7 0V20"/><path d="M3 20v-4a2.8 2.8 0 0 1 5-1.7M21 20v-4a2.8 2.8 0 0 0-5-1.7"/><path d="M3 20h18"/>',
    camara: '<rect x="3.5" y="7" width="17" height="12" rx="2"/><circle cx="12" cy="13" r="3.4"/><path d="M9 7l1-2.5h4L15 7"/>',
    celular: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10.8 17.5h2.4"/>',
    triangulo: '<path d="M12 4.2A13.6 13.6 0 0 1 18.8 15.9A13.6 13.6 0 0 1 5.2 15.9A13.6 13.6 0 0 1 12 4.2Z" fill="currentColor"/>'
  };
  A.ICONOS = I;
  A.icoPaths = name => I[name] || "";
  A.ico = (name, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ""}</svg>`;
})(window.ATLAS);
