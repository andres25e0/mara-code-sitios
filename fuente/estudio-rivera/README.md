# Estudio Rivera · Casa Umbral

> **Demostración de Mara Code.** Aquí se edita; `npm run build` deja la versión lista en `../../sitios/estudio-rivera/` (borra y vuelve a crear solo sus carpetas `js`, `css` y `assets`). No edites los archivos de `sitios/estudio-rivera`: se pierden al compilar.

Sitio de portafolio del arquitecto Alejandro Rivera (personaje y proyecto ficticios, datos de ejemplo), hecho con HTML, CSS y JavaScript sin framework. Incluye la portada, el portafolio y el proyecto **Casa Umbral** con tres vistas enlazadas: plano del terreno (SVG interactivo), terreno 3D y casa 3D (Three.js).

> Anteproyecto ficticio · Visualización conceptual.

## Requisitos

- Node.js 18 o superior, solo para el servidor local y la compilación.
- El sitio no usa servicios externos: Three.js, las tipografías y las imágenes están dentro del proyecto (`vendor/` y `assets/`).
- `npm install` solo hace falta para compilar (`esbuild`) o para volver a copiar Three.js y las tipografías.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Sirve el proyecto sin compilar en http://localhost:5173 |
| `npm run build` | Genera la versión de producción en `../../sitios/estudio-rivera/` |
| `npm run renders` | Sirve el proyecto en el puerto 5174 y permite guardar las imágenes generadas (ver abajo) |
| `npm run vendor` | Copia Three.js y las tipografías desde `node_modules` a `vendor/` y `assets/fonts/` |

Primera vez:

```powershell
npm install
```

```powershell
npm start
```

## Celular y pantallas táctiles

- La versión compacta se activa con `(max-width: 860px)` o en un celular acostado. La misma condición está en `css/main.css` y en `compactQuery` (`js/core/dom.js`): si cambias una, cambia la otra.
- Sobre el modelo y el plano, el dedo en vertical desplaza la página y en horizontal gira. Ampliado, todo el gesto es del visor.
- «Recorrer» con el dedo abre la pantalla completa: palanca para caminar (empujar más allá del borde acelera), arrastrar para mirar, un toque usa lo que está enfrente, botones «Ir a» y «Agacharse», y «Ajustes» para el sol y las capas. En iPhone, donde el navegador no permite pantalla completa, el visor cubre la ventana.
- Si el equipo va lento, el visor baja la nitidez por pasos (`watchPace` en `js/three/viewer.js`); quieto no dibuja, y al salir del proyecto libera la memoria gráfica.
- Fotos: los `.jpg` son los originales; al sitio van `x.webp` y `x-m.webp` (800 px para celular).

## Rutas

- `#/` portada
- `#/proyectos` portafolio · `#/estudio` bloque sobre el arquitecto
- `#/proyectos/casa-umbral` proyecto (abre el plano)
- `#/proyectos/casa-umbral/plano`, `…/terreno`, `…/casa` enlaces directos a cada pestaña

La cámara de cada vista 3D y el estado del modelo (capas, planta y separación) se conservan durante la sesión del navegador.

Parámetros útiles para pruebas: `?webgl=0` fuerza las vistas fijas que se muestran sin WebGL; `?debug` expone el visor como `window.__viewer`.

## Estructura

```
index.html            documento único con import map (Three.js desde vendor/)
css/main.css          estilos (escritorio, móvil, movimiento reducido)
js/main.js            arranque y rutas
js/core/              utilidades de DOM, iconos y enrutador por hash
js/data/              datos del proyecto (predio, niveles, huellas, programa)
js/plan/plan-view.js  plano SVG: zoom, desplazamiento, interruptores y teclado
js/three/             visor 3D: terreno, casa por piezas, materiales y cámara
js/views/             portada, portafolio, proyecto y 404
assets/               tipografías, favicon e imágenes generadas del modelo
vendor/three/         Three.js r187 y los complementos usados
tools/                servidor local, compilación, copia de dependencias y generador de imágenes
```

### Datos y coordenadas

Todo sale de `js/data/casa-umbral.js` y `js/data/casa-umbral-modelo.js`:

- Predio de 18 m (este-oeste) × 30 m (sur-norte), origen en la esquina suroeste. X crece al este y N al norte; en Three.js, `x = X`, `y = altura` y `z = −N`.
- La calle queda al sur, a +0.00. El terreno baja de forma uniforme hasta −1.50 en N = 30, con siete curvas de nivel cada 0.25 m.
- Planta baja: X 4–14, N 7–19, NPT +0.15, 120 m². Planta alta: X 4–12, N 8–18, NPT +3.25, 80 m². Cubierta a +6.35.

El plano, el terreno 3D, la casa 3D y las imágenes fijas usan esos mismos datos.

## Imágenes del sitio

Las imágenes de la portada, del portafolio y las vistas fijas sin WebGL se generan con el mismo modelo 3D:

```powershell
npm run renders
```

Después abre http://localhost:5174/tools/render.html?save=1 y espera a que diga «Listo». Las imágenes se guardan en `assets/renders/`. Con `?shot=portada` (o `tarjeta`, `terreno`, `casa`, `capas`, `portada-movil`) se ve una sola sin guardarla.

## Compilación

`npm run build` empaqueta y minifica con esbuild:

- `js/main-[hash].js` y un fragmento compartido en `js/chunks/`: el código inicial (unos 21 KB con gzip en total).
- `js/chunks/viewer-[hash].js`, el visor con Three.js (unos 170 KB con gzip). Solo se descarga al abrir Terreno 3D o Casa 3D.
- `css/main-[hash].css`, y una copia de `assets/`.

`dist/` es un sitio estático: se puede publicar en cualquier servidor de archivos. Usa rutas con `#`, así que no necesita reglas de reescritura.

## Licencias de terceros

- Three.js: MIT (`vendor/three/LICENSE`).
- Google Sans Flex y Google Sans Code: SIL Open Font License (`assets/fonts/`).
