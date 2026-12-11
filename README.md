# ATLAS · territorios compartidos

LAB VIII · Fuentes · Oro · Zita · 2026

Sitio sin build: abrí la carpeta con VS Code y usá **Live Server** (o cualquier servidor local).
Todo es HTML, CSS y JavaScript plano.

## Recorrido de la web

1. **¿Qué es ATLAS?** (`#intro`). Es SIEMPRE la entrada. En "13 temas · 5 capas" cada capa se enciende
   y queda unida a su nombre con una línea punteada. En "La oportunidad" los círculos solo se apagan;
   al final queda solo el triángulo negro.
2. **Umbral** (`#umbral`): "¿Cómo querés leer este espacio?". Tres puertas, una por mirada:
   - **Caminar el parque** · conflictos · ciudadanía
   - **Consultar la evidencia** · necesidades · sector público
   - **Explorar oportunidades** · recursos · sector privado
3. **Caminar el parque** (`#recorrido`): mapa de la ciudad → parque actual con sus capas. La última capa,
   **¿Qué dice la gente?**, muestra pelotas para sumarse. Después del scroll viene **Sumá tu voz**
   (`#recorrido/suma-voz`, `js/sumavoz.js`): la única parte para participar, en tres pasos (qué querés
   hacer, contalo, marcá dónde). Lo que se publica alimenta Oportunidades en vivo.
4. **Consultar la evidencia** (`#archivo`): un solo scroll con índice fijo. Cómo se procesa · Cómo se
   recolecta · Relaciones (con descarga del informe) · Qué se puede hacer acá · Patrimonio · Quién viene
   y cuánto vale · Números · Fichas · Noticias · Normativa, manuales y bibliografía · Cargar información
   (solo con la mirada Sector público).
5. **Explorar oportunidades** (`#oportunidades`): abierto para todos. Un mapa del parque fusionado con un
   ranking que se reordena en vivo con cada aporte. Cada oportunidad muestra sus tres miradas (se pide,
   se puede, se sostiene) y el triángulo negro aparece cuando coinciden. Más contexto con cifras claras.
6. **ATLAS Norte** (`#norte`, botón negro arriba a la derecha): SOLO con la mirada Sector privado. Radar de
   oportunidades por rubro, alertas por mail, análisis (tasación, presupuesto, retorno con escenarios,
   pasos, contactos, riesgos), chat libre y dossier descargable en PDF (`js/pdf.js`, sin librerías).
   Con otra mirada, la página muestra que es un servicio exclusivo.
7. **Compará** (`#compara`, botón arriba a la derecha en las tres secciones): de 2 a 4 parques. En vivo,
   arriba de todo el buscador de equipamiento (por ejemplo skate: dónde hay y cuándo conviene ir) y la
   agenda con filtros; después en vivo, horarios, quiénes van, qué hacen y qué prefieren y qué piden,
   todo comparado con círculos.

**Solo en celular**: las tres secciones van en una barra fija abajo y, en Caminar el parque, la parte
participativa (¿Qué dice la gente?) aparece arriba de todo.

## ATLAS Norte

Una IA en la convergencia de las tres miradas: cruza aportes, normativa y mercado, filtra por relevancia y
encuentra oportunidades para el rubro de una empresa suscripta. Le llega un aviso por mail y abre un
dossier (por qué existe, tasación y presupuesto de ejemplo, pasos, con quién hablar, riesgos, qué le
devuelve al barrio, presentación descargable y preguntas). Reglas:
- Los datos ciudadanos, sensores, cámaras y micrófonos son 100% anónimos.
- Sin validación del sector público no hay propuesta.
- Las oportunidades son públicas; lo pago es el análisis profundo.

## Identidad (no sumar nada fuera de esto)

- **Tipografía**: **Neue Montreal** (PP Neue Montreal, de Pangram Pangram). Su licencia no permite
  incluirla acá: descargala desde pangrampangram.com y copiá en `fonts/` los archivos
  `PPNeueMontreal-Book`, `-Medium` y `-SemiBold` (`.woff2` u `.otf`). Si está instalada en la compu
  también la toma. Mientras no esté, se ve Inter Tight (incluida) para que nada se rompa.
  La declaración está al principio de `css/v8.css`.
- **Escala**: está documentada al principio de `css/sistema.css`. Usar solo esos tamaños
  (`--fs-label`, `--fs-small`, `--fs-body`, `--fs-lead`, `--fs-h3`, `--fs-h2`, `--fs-h1`, `--fs-display`).
- **Colores**: violeta `#796ba9`, verde `#4fa86d`, celeste `#36b1e7`, amarillo `#f5e444`, negro `#111`.
- **Logo**: ΔTLΔS + el triángulo ATLAS (Reuleaux amarillo, símbolo `#simbolo` en `index.html`).
- Entre pantallas hay un fundido corto (sin símbolos que crecen).

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Datos del parque, zonas, capas, Parque Centenario, espacios verdes y su estado | `js/data.js` |
| Fichas de evidencia | `js/data-informe.js` |
| Plano del parque (calles, zonas, pictogramas) | `js/park.js` |
| Capas (textos, juguetes, señalética, encuadre de cada capa) | `js/layers.js` |
| Mapa de la ciudad | `js/city.js` |
| Participación (aportes anónimos, compartidos con Oportunidades) | `js/aportes.js` |
| Explorar oportunidades | `js/oportunidades.js` |
| ATLAS Norte (solo sector privado) y el PDF del dossier | `js/norte.js`, `js/pdf.js` |
| Compará (página) y sus datos | `js/compara.js`, `js/data-compara.js` |
| Evidencia (un solo scroll) | `js/archivo.js` |
| Guía de primera vez | `js/guia.js` |
| Rutas y entrada | `js/router.js` |
| Escala tipográfica | `css/sistema.css` |
| Neue Montreal y componentes de v8 | `css/v8.css` |
| Evidencia, Oportunidades, ATLAS Norte y Compará (v9) | `css/v9.css` |
| Ajustes finales y Sumá tu voz (v10) | `css/v10.css` |

Para cambiar el **parque actual** o sumar uno **completado**, cambiá `estado` en `espacios` (`js/data.js`):
`"activo"` (en curso), `"completado"` o `"pendiente"`.

## Datos

Los datos marcados **real** tienen fuente. Los marcados **ejemplo** son simulados hasta conectar sensores,
conteos y encuestas (Parque Centenario es todo de ejemplo). Los aportes, votos y el informe se guardan en el
navegador de cada persona. Para compartirlos con todos hay que conectar un backend (ver el comentario en
`js/aportes.js`).

## v11 · Nueva identidad gráfica (misma funcionalidad)

Todo lo nuevo vive en dos archivos, cargados al final:

- `css/v11.css`: tipografía, jerarquías, misceláneas, botones, highlight (mancha amarilla), papel con textura de puntos.
- `js/v11.js`: logo que se forma al cargar y en el margen superior izquierdo, palabra gigante al corte en cada pantalla, metadatos verticales en los bordes, trazos finos "a mano" en todos los gráficos.

Además, las hojas `styles / caminos / sistema / v8 / v9 / v10` se pasaron por un filtro que saca bordes redondeados, marquitos de color y cajas (los fondos de color pasan a un halo sin borde).

**Tipografías:** la display (Bricolage Grotesque) y la serif de "Norte" (Instrument Serif) se cargan desde Google Fonts, así que la primera vez hace falta internet. Para cambiar la display por otra (por ejemplo una de Pangram), editá `--display` arriba de todo en `css/v11.css`.

### v11 · correcciones del 26/11
- Sin metadatos en los bordes ni rótulos con puntito sobre los títulos. Botones sin óvalo. Barra superior en negrita con línea fina. Pie centrado.
- Todas las formas de los gráficos: borde de color + interior suave (también el amarillo). Lo hace `recolor()` en `js/v11.js`.
- Palabras gigantes partidas en líneas (Evi/den/cia, Opor/tuni/dades…) y títulos de sección partidos, alternando lado.
- Intro: los cinco pasos alrededor del triángulo. Umbral: mirada en su color y puertas limpias.
- Caminar: tipografía variada en el scroll; capas con menos texto; íconos nuevos; ruido en rojo con botón circular; proyectos con botones distintos; eventos → calendario; noticias sobre el plano.
- Evidencia: números grandes, un solo "Abrir fichas", 5 capas enteras con zoom de a una, recolección compacta, relaciones con etiquetas en dos líneas, "Qué se puede hacer acá" reorganizado.

## v11.5 · Intro (01/12)
- Todos los círculos de la intro: borde de color fuerte + interior suave en todos los pasos (antes se perdía al bajar).
- "Juntamos lo que hay": puntos negros con borde pastel.
- Scroll con pesos por paso: "Ordenamos y relacionamos" más corto; "El territorio, en capas" más largo.
- Capas: se recorren de arriba hacia abajo, las hojas de arriba se abren y la encendida muestra sus temas; nombres más grandes.
- "Armás tu propia lectura": grilla compacta y pegada al texto, con contraste por color de mirada.
- Oportunidad: diagrama más grande con la señal "Dónde actuar"; el título ya no se corta.
- Cinco pasos: anillo por etapas (amarillo creciente) con número, título y texto corto en cada una.

## v11.6 · Tipografías, portadas, textos con movimiento (01/12)
- Solo tres familias:
  - Elite Danger Bold Expanded: la marca ATLAS.
  - PP Right Grotesk Light/Regular: títulos.
  - Neue Montreal Light/Regular/Medium: textos.
- Archivos que tiene que tener `fonts/`. Si falta alguno, la web usa el más cercano y sigue funcionando.
  - `EliteDanger-BoldExpanded.otf`
  - `PPRightGrotesk-Light.otf` (ya está)
  - `PPRightGrotesk-Regular.otf`
  - `NeueMontreal-Light.otf`
  - `NeueMontreal-Regular.otf`
  - `NeueMontreal-Medium.otf`
- Portadas (Evidencia, Oportunidades, Compará, Tu voz): el título gigante y la información que lo explica entran en la misma pantalla. El título se arma con una animación al entrar.
- Texturas al pasar el cursor en:
  - las 3 puertas;
  - los módulos de Norte;
  - los temas de Fichas;
  - las cifras.
- Ritmo editorial:
  - Norte, Oportunidades en vivo, Números y Fichas tienen filetes y números grandes y livianos.
  - La primera cifra de cada fila es la más grande.
- Evidencia:
  - menos scroll en "La evidencia en círculos";
  - los círculos de estado tienen borde de color e interior suave;
  - el gráfico de las 5 capas no se corta y la caja no salta.
- Relaciones: ocupa todo el ancho, entra en la pantalla de la compu y los actores quedan pegados a los bordes.
- Tu voz va en una línea, con menos espacio antes y después.

## v12 · diseño nuevo (diciembre 2026)

- **Paleta**: violeta `#796ba9`, verde `#4fa86d`, celeste `#36b1e7`, amarillo `#f5e444` (en toda la web).
- **Hoja nueva**: `css/v12.css` (se carga última). Píldoras (`.pill12`), flechas amarillas (`.arr12`), tarjetas redondeadas.
- **¿Qué es ATLAS?** (`js/intro.js` reescrito): ocho pantallas con palabras en píldoras y puntos que se mueven
  con el scroll (miradas · dispersa · junta · ordena y relaciona · capas · tu propia lectura · oportunidades ·
  qué podés hacer). Las seis palabras verticales del final llevan a cada parte de la web. Composición
  horizontal en compu y vertical en celular.
- **Caminar el territorio** (`js/city.js` + `index.html`): los textos del mapa son paneles fijos que cambian con
  el scroll (Caminá el territorio · Buenos Aires · Organizada… · Cada barrio… · ATLAS es itinerante · Parque
  Ferroviario Colegiales). El parque, en el zoom, es un rectángulo negro.
- **El parque**: cifras en píldoras, íconos sin caja (el activo con círculo amarillo), minimapa redondeado.
- **Sumá tu voz** (`js/sumavoz.js`): cinco íconos amarillos (Reclamá ● · Pedí ■ · Proponé ⬟ · Aconsejá ◆ ·
  Avisá ⬢) con su palabra vertical y el título gigante. Los pasos 2 y 3 siguen igual.
- **¿Cómo querés leer este espacio?** (`js/umbral.js`): tres tarjetas con ícono; al pasar el cursor se pintan de
  amarillo. El signo de pregunta gigante va detrás.

## v13 · identidad sistematizada y más fluida

- **Menos scroll**: la intro pasa de 880vh a 520vh y cambia de pantalla antes; el mapa de la ciudad de 620vh a 380vh;
  los capítulos del parque están más cerca; "Armá tu propio informe" ya no es un tramo de scroll.
- **Una sola lógica**: texto a la izquierda, gráfico a la derecha, en toda la web (también en la intro y en los
  encabezados que antes se alternaban a la derecha). En pantallas anchas la intro se estira hasta los bordes.
- **Burbujas** (`js/bubbles.js`): racimos de círculos amarillos donde cada círculo es un tema; se corren con el
  cursor, muestran su nombre y algunos se pueden tocar. Están en cada encabezado de sección (Evidencia,
  Oportunidades, Compará) y en "Armá tu propio informe" (cada círculo es una ficha). Los puntos de la intro
  también se corren con el cursor y muestran su tema.
- **Evidencia**: portada con las fichas por estado en píldoras; "Qué quiere saber la gente" con tarjetas;
  encabezados de sección con título grande, etiqueta amarilla, burbujas y número amarillo al borde.
- **Hover sistematizado** (`css/v13.css` + `js/v13.js`): toda pieza con información responde igual al cursor
  (sube un poco, línea amarilla), las píldoras y tarjetas tienen un leve efecto imán.
