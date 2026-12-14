# ATLAS · v22

## Cómo abrirla en Visual Studio Code
1. Descomprimí el zip. Te queda la carpeta `ATLAS-v22`.
2. En VS Code: **Archivo → Abrir carpeta…** y elegí `ATLAS-v22`.
3. Instalá la extensión **Live Server** (de Ritwick Dey), si no la tenés.
4. Abrí `index.html`, hacé clic derecho y elegí **Open with Live Server**. La web se abre en el navegador y se recarga sola cada vez que guardás.
   Con doble clic sobre index.html también abre, pero el micrófono de "¿Dónde hace ruido?" solo funciona con Live Server.

## Dónde está cada cosa
- `index.html`: la estructura y los textos fijos (intro, umbral, barra de arriba).
- `css/`: estilos. Las hojas se aplican en orden y la última manda: `v17.css` (identidad), `v18.css` (juego), `v19.css` (ajustes de esta revisión).
- `js/`: cada sección en su archivo:
  - `intro.js`: intro
  - `umbral.js`: elegir mirada y puertas
  - `city.js`, `park.js`, `layers.js`, `main.js`: Caminá el parque
  - `sumavoz.js`: Sumá tu voz
  - `archivo.js`: Evidencia
  - `oportunidades.js`: Oportunidades
  - `norte.js`: ATLAS Norte
  - `compara.js`: Compará
  - `v17.js`: palabras en píldoras y flechas
  - `v18.js`: formas, sonido, cursor y cintas
  - `v19.js`: ajustes
- Los datos están en `js/data.js`, `js/data-informe.js` y `js/data-compara.js`.

## Publicar (misma URL y mismo QR)
En el repo **Atlas** de GitHub: **Add file → Upload files**, arrastrá todo el contenido de la carpeta (no la carpeta) y hacé **Commit**.

# ATLAS · v18 · una web viva

Igual que v17 (interfaz de atlas-version-mil, identidad de la web publicada, mismas tipografías) más `css/v18.css` + `js/v18.js`:
- Teclado y clic en el fondo: aparecen las formas de las voces, como en patatap.com. Cada letra tiene su forma, su color, su movimiento y su nota.
- Botón Sonido abajo a la izquierda. Arranca apagado y la web recuerda si lo prendiste.
- Los círculos grandes de las miradas se estiran y cantan cuando pasás por encima (Blob Opera). Cada mirada tiene su nota.
- Las palabras-píldora de los títulos entran de a una, se corren del cursor, se pueden arrastrar y se balancean con el scroll.
- Hay un cursor que acompaña, las puertas y las tarjetas se inclinan en 3D, y las cifras cuentan al aparecer.
- Los títulos de sección suben palabra por palabra. Hay una barra amarilla de lectura arriba.
- Dos cintas de palabras corren más rápido cuando scrolleás: "reclamá · pedí · proponé…" antes de Sumá tu voz, y las miradas debajo de las puertas.
- Detrás de la intro flotan formas en profundidad, que se mueven con el scroll y con el mouse.
- Con "reducir movimiento" activado en la compu, todo esto se apaga.

# ATLAS · v17

Interfaz: atlas-version-mil, sin cambios de recorridos, secciones, textos ni datos.
Diseño: la identidad de la web publicada (juanifuentescool.github.io/Atlas).

- `css/v17.css` + `js/v17.js` (se cargan últimos):
  - Las palabras de los títulos van dentro de píldoras; una palabra clave va en amarillo.
  - Las flechas son amarillas. Se resalta con la franja amarilla. Las líneas son grises y finas.
  - Las tarjetas y las puertas son blancas, redondeadas, y se ponen amarillas con el hover.
  - Las cifras de Evidencia y del parque van en píldoras.
  - Sumá tu voz tiene las cinco formas amarillas con la flecha amarilla.
  - Los círculos de la intro, la evidencia, el mapa de oportunidades, Compará y los dibujos de las puertas se corren con el cursor.
- Menos scroll: intro 480vh (antes 900vh), mapa de la ciudad 380vh (antes 620vh), evidencia en círculos 120vh (antes 200vh), capítulos del parque más juntos.
- Neue Montreal: si ponés `NeueMontreal-Regular.otf` y `NeueMontreal-Medium.otf` en `fonts/`, se usa para todos. Si no, se usa Inter Tight.
