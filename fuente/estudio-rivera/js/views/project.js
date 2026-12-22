// Vista de proyecto: encabezado, ficha, pestañas y visor (plano SVG, terreno 3D y casa 3D).
import { el, esc, announce, prefersReducedMotion, onReducedMotionChange, detectWebGL, storage, isCoarsePointer, compactQuery, photoSet } from '../core/dom.js';
import { icons, compassSvg, northSvg } from '../core/icons.js';
import { projectHref } from '../core/router.js';
import { projectViews } from '../data/projects.js';
import { formatLevel, terrainLevelAt } from '../data/casa-umbral.js';
import { createPlanView, planLegend, scaleFor } from '../plan/plan-view.js';
import { SEASONS, DEFAULT_SUN, SUN_RANGE, sunTimes, sunPosition, formatClock, dayPhase, seasonInfo } from '../data/sun.js';

const LAYER_SWATCHES = {
  terreno: '#a7ae8c',
  cimentacion: '#8f887c',
  estructura: '#d6d0c5',
  muros: '#efebe3',
  aberturas: '#2a2826',
  mobiliario: '#b98c62',
  iluminacion: '#f4b942',
  cubierta: '#7d8f68',
};

const FLOORS = [
  { id: 'casa', name: 'Casa completa' },
  { id: 'pb', name: 'Planta baja' },
  { id: 'pa', name: 'Planta alta' },
];

const HINTS = {
  terreno: 'Arrastra para girar · rueda o pellizco para acercar · clic derecho o dos dedos para desplazar',
  casa: 'Arrastra para girar · clic en una pieza para identificarla · doble clic para verla en planta',
  planta: 'Arrastra para desplazar · rueda o pellizco para acercar · Esc o «Volver a 3D» para regresar',
};

// En pantallas táctiles la vista chica deja pasar el desplazamiento de la página
const TOUCH_HINTS = {
  terreno: 'Desliza a los lados para girar',
  casa: 'Desliza a los lados para girar',
  planta: 'Pellizca para acercar',
  ampliado: 'Un dedo gira · dos dedos acercan y mueven',
};

let uid = 0;

function toolButton(action, icon, label, { short = null, iconOnly = false } = {}) {
  const text = iconOnly
    ? ''
    : `<span class="tool-label-long">${esc(label)}</span>${short ? `<span class="tool-label-short" aria-hidden="true">${esc(short)}</span>` : ''}`;
  const title = iconOnly ? ` title="${esc(label)}"` : '';
  return `<button type="button" class="tool-btn${iconOnly ? ' tool-btn--icon' : ''}" data-action="${action}" aria-label="${esc(label)}"${title}>${icons[icon]}${text}</button>`;
}

function switchControl({ label, data, swatch = null, checked = true }) {
  const id = `sw-${++uid}`;
  const sw = swatch ? `<span class="switch__swatch" style="--sw: ${swatch}" aria-hidden="true"></span>` : '';
  return `
    <label class="switch" for="${id}">
      <span class="switch__label">${sw}${esc(label)}</span>
      <input type="checkbox" role="switch" id="${id}" ${data}${checked ? ' checked' : ''} />
    </label>`;
}

function sheetToggle(id, label, extra = '') {
  return `<button type="button" class="sheet-toggle" aria-expanded="false" aria-controls="${id}" data-action="sheet"${extra}>
    <span>${esc(label)}</span>${icons.chevronDown}</button>`;
}

export function createProjectView(project, allProjects = []) {
  const { site, levels, footprints: fp, model } = project;
  const hasPA = !!model.plan?.pa;
  const floors = hasPA
    ? FLOORS
    : [
        { id: 'casa', name: 'Completo' },
        { id: 'pb', name: 'Planta principal' },
      ];
  const ids = {
    planKeys: `${project.id}-plan-keys`,
    keys3d: `${project.id}-3d-keys`,
    planBody: `${project.id}-plano-body`,
    terrainBody: `${project.id}-terreno-body`,
    houseBody: `${project.id}-casa-body`,
    explode: `${project.id}-explode`,
    sun: `${project.id}-sun`,
  };
  const rawDiff = site.frontLevel - site.backLevel;
  const fall = Math.abs(rawDiff).toFixed(2);
  const slope = Math.round((Math.abs(rawDiff) / site.depth) * 100);
  const slopeText = Math.abs(rawDiff) < 0.02 ? 'Terreno plano' : `${slope || 2} % ${rawDiff > 0 ? 'baja al norte' : 'sube al norte'}`;
  const contourStep = Math.abs((site.backLevel - site.frontLevel) / Math.max(site.contours.length - 1, 1)).toFixed(2);
  const floorName = `floor-${project.id}`;
  const seasonName = `season-${project.id}`;
  const planLevelName = `plan-level-${project.id}`;
  const geo = project.geo;
  const defaultSunText = (() => {
    const t = sunTimes(geo, DEFAULT_SUN.season);
    const e = sunPosition(geo, DEFAULT_SUN.season, DEFAULT_SUN.minutes).elevation;
    return { clock: formatClock(DEFAULT_SUN.minutes), phase: dayPhase(e, DEFAULT_SUN.minutes, t.noon), rise: formatClock(t.sunrise), set: formatClock(t.sunset) };
  })();
  let webgl = detectWebGL();
  const others = allProjects.filter((p) => p.id !== project.id);

  const tabs = projectViews
    .map(
      (v, i) => `
      <a href="${projectHref(project.id, v.id)}" data-tab="${v.id}">
        <span class="num" aria-hidden="true">${i + 1}</span><span class="tab-long">${esc(v.name)}</span><span class="tab-short" aria-hidden="true">${esc(v.short)}</span>
      </a>`
    )
    .join('');

  const planPanel = `
    <section class="panel" data-panel="plano" aria-labelledby="${project.id}-panel-plano">
      <div class="panel__head">
        <h2 class="panel__title" id="${project.id}-panel-plano">Plano del terreno</h2>
        <p class="panel__lede">Predio de ${site.width} × ${site.depth} m con la calle al sur y el norte hacia arriba. Arrastra para desplazar; rueda, pellizco o doble clic para acercar. De cerca aparece la planta baja de la casa.</p>
      </div>
      <div class="panel__always">
        <fieldset class="panel__section">
          <legend>Mostrar en el plano</legend>
          <div class="panel__toggles">
            ${switchControl({ label: 'Cotas', data: 'data-plan-layer="cotas"' })}
            ${switchControl({ label: 'Curvas de nivel', data: 'data-plan-layer="curvas"' })}
            ${switchControl({ label: 'Huella de la casa', data: 'data-plan-layer="huella"' })}
          </div>
        </fieldset>
      </div>
      ${sheetToggle(ids.planBody, 'Leyenda y datos del predio')}
      <div class="panel__body" id="${ids.planBody}" data-collapsed="true">
        <section class="panel__section">
          <h3 class="panel__section-title">Leyenda</h3>
          <ul class="legend">
            ${planLegend.map((l) => `<li><svg viewBox="0 0 30 14" aria-hidden="true">${l.svg}</svg>${esc(l.label)}</li>`).join('')}
          </ul>
        </section>
        <section class="panel__section">
          <h3 class="panel__section-title">Predio</h3>
          <dl class="data-list">
            <dt>Superficie</dt><dd>${site.area} m²</dd>
            <dt>Frente (este-oeste)</dt><dd>${site.width.toFixed(2)} m</dd>
            <dt>Fondo (sur-norte)</dt><dd>${site.depth.toFixed(2)} m</dd>
            <dt>Nivel de calle</dt><dd>${formatLevel(site.frontLevel)}</dd>
            <dt>Nivel al fondo</dt><dd>${formatLevel(site.backLevel)}</dd>
            <dt>Pendiente</dt><dd>${slopeText}</dd>
            <dt>Huella ${esc(fp.groundFloor.name.toLowerCase())}</dt><dd>${fp.groundFloor.area} m²</dd>
            ${fp.upperFloor ? `<dt>Planta alta</dt><dd>${fp.upperFloor.area} m²</dd>` : `<dt>Cubierta</dt><dd>${formatLevel(levels.roofTop)}</dd>`}
          </dl>
        </section>
      </div>
    </section>`;

  const terrainPanel = `
    <section class="panel" data-panel="terreno" aria-labelledby="${project.id}-panel-terreno">
      <div class="panel__head">
        <h2 class="panel__title" id="${project.id}-panel-terreno">Terreno 3D</h2>
        <p class="panel__lede">${esc(site.terrainLabel || `El predio como maqueta: desnivel de ${fall} m de la calle al fondo con espesor topográfico visible.`)}</p>
      </div>
      <div class="panel__always" data-webgl>
        <fieldset class="panel__section">
          <legend>Mostrar sobre el terreno</legend>
          <div class="panel__toggles">
            ${switchControl({ label: 'Curvas de nivel', data: 'data-overlay="curvas"' })}
            ${switchControl({ label: 'Huella de la casa', data: 'data-overlay="huella"' })}
            ${switchControl({ label: 'Cotas y desnivel', data: 'data-overlay="cotas"' })}
          </div>
        </fieldset>
      </div>
      ${sheetToggle(ids.terrainBody, 'Datos del terreno')}
      <div class="panel__body" id="${ids.terrainBody}" data-collapsed="true">
        <section class="panel__section">
          <h3 class="panel__section-title">Niveles</h3>
          <dl class="data-list">
            <dt>Frente · calle</dt><dd>${formatLevel(site.frontLevel)}</dd>
            <dt>Fondo · N = ${site.depth}</dt><dd>${formatLevel(site.backLevel)}</dd>
            <dt>Desnivel</dt><dd>${Math.abs(rawDiff) < 0.02 ? '0.00 m' : `${fall} m`}</dd>
            <dt>Pendiente</dt><dd>${slopeText}</dd>
            <dt>Curvas de nivel</dt><dd>${site.contours.length}${Math.abs(rawDiff) >= 0.02 ? ` · ref. cada ${contourStep} m` : ' líneas de referencia'}</dd>
            <dt>Piso principal</dt><dd>${formatLevel(levels.groundFloor)}</dd>
          </dl>
        </section>
        <p class="panel__note" data-webgl>Arrastra para girar, usa la rueda o pellizca para acercar y arrastra con clic derecho o dos dedos para desplazar. Las flechas del teclado también giran la vista.</p>
      </div>
    </section>`;

  const housePanel = `
    <section class="panel" data-panel="casa" aria-labelledby="${project.id}-panel-casa">
      <div class="panel__head">
        <h2 class="panel__title" id="${project.id}-panel-casa">Modelo 3D</h2>
        <p class="panel__lede" data-webgl>Separa niveles, oculta capas o aísla una planta. Toca una pieza para identificarla.</p>
        <p class="panel__lede" data-nowebgl>Vistas fijas del modelo arquitectónico.</p>
      </div>
      <div class="panel__always" data-webgl>
        <div class="panel__section walk-panel-cta">
          <button type="button" class="btn btn--primary btn--small btn--block" data-action="walk-enter">${icons.gamepad} Recorrer por dentro (1ª persona)</button>
          <div class="walk-panel-spawns" role="group" aria-label="Ir directo a un espacio" hidden>
            <span class="walk-panel-spawns__label">Ir directo a:</span>
            ${(model.walkSpawns || [])
              .map((s, i) => `<button type="button" class="walk-spawn-btn" data-walk-spawn="${esc(s.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(s.label)}</button>`)
              .join('')}
          </div>
        </div>
        <div class="panel__section range-field">
          <div class="panel__row">
            <label class="panel__section-title" for="${ids.explode}">Separar capas</label>
            <output for="${ids.explode}" class="explode-out">0 %</output>
          </div>
          <input class="range" type="range" id="${ids.explode}" min="0" max="100" step="1" value="0" aria-valuetext="0 %, casa ensamblada" />
          <div class="range-scale" aria-hidden="true"><span>Ensamblada</span><span>Separada</span></div>
        </div>
        <div class="panel__section range-field sun-field">
          <div class="panel__row">
            <label class="panel__section-title" for="${ids.sun}">Sol y sombras</label>
            <output for="${ids.sun}" class="sun-out">${defaultSunText.clock} · ${defaultSunText.phase}</output>
          </div>
          <div class="sun-field__controls">
            <button type="button" class="sun-play" data-action="sun-play" aria-pressed="false" aria-label="Reproducir el recorrido del sol" title="Reproducir el recorrido del sol">${icons.play}</button>
            <input class="range range--sun" type="range" id="${ids.sun}" min="${SUN_RANGE.start}" max="${SUN_RANGE.end}" step="${SUN_RANGE.step}" value="${DEFAULT_SUN.minutes}" aria-valuetext="${defaultSunText.clock}, ${defaultSunText.phase}" />
          </div>
          <div class="segmented segmented--dates" role="radiogroup" aria-label="Época del año">
            ${SEASONS.map((x) => `<label><input type="radio" name="${seasonName}" value="${x.id}"${x.id === DEFAULT_SUN.season ? ' checked' : ''} /><span><b>${x.name}</b><small>${x.date}</small></span></label>`).join('')}
          </div>
          <p class="sun-note">${esc(seasonInfo(DEFAULT_SUN.season).long)}: sale a las ${defaultSunText.rise} y se pone a las ${defaultSunText.set} (hora del centro de México)</p>
          <div class="panel__toggles" style="margin-top: 8px">
            ${switchControl({ label: 'Lámparas interiores encendidas', swatch: '#f4b942', data: 'data-lamps="true"' })}
          </div>
        </div>
      </div>
      ${sheetToggle(ids.houseBody, 'Capas, plantas y restablecer', ' data-webgl')}
      <div class="panel__body" id="${ids.houseBody}" data-collapsed="true" data-webgl>
        <fieldset class="panel__section">
          <legend>Capas <span class="layer-count">${model.layers.length} de ${model.layers.length}</span></legend>
          <div class="panel__toggles">
            ${model.layers.map((l) => switchControl({ label: l.name, swatch: LAYER_SWATCHES[l.id], data: `data-layer="${l.id}"` })).join('')}
          </div>
          <div class="panel__actions">
            <button type="button" class="btn btn--ghost btn--small btn--block" data-action="show-all-layers">${icons.layers} Mostrar todas las capas</button>
          </div>
        </fieldset>
        <fieldset class="panel__section">
          <legend>Planta</legend>
          <div class="segmented" style="grid-template-columns: repeat(${floors.length}, minmax(0, 1fr))">
            ${floors.map((f) => `<label><input type="radio" name="${floorName}" value="${f.id}"${f.id === 'casa' ? ' checked' : ''} /><span>${f.name}</span></label>`).join('')}
          </div>
        </fieldset>
        <div class="panel__section panel__actions">
          <button type="button" class="btn btn--primary btn--small btn--block" data-action="reset-model">${icons.resetCamera} Restablecer modelo</button>
        </div>
      </div>
      <div class="panel__static" data-nowebgl>
        <section class="panel__section">
          <h3 class="panel__section-title">Programa</h3>
          <dl class="data-list data-list--stacked">
            <dt>${esc(fp.groundFloor.name)} · ${fp.groundFloor.area} m² · NPT ${formatLevel(levels.groundFloor)}</dt><dd>${esc(project.program?.[0]?.desc || 'Estancia, comedor, cocina, baño de visitas y escalera')}</dd>
            ${fp.upperFloor ? `<dt>Planta alta · ${fp.upperFloor.area} m² · NPT ${formatLevel(levels.upperFloor)}</dt><dd>${esc(project.program?.[1]?.desc || 'Recámara principal, segunda recámara, baño y zona de estudio')}</dd>` : ''}
            <dt>Cubierta · ${formatLevel(levels.roofTop)}</dt><dd>Losa de cubierta arquitectónica</dd>
          </dl>
        </section>
      </div>
    </section>`;

  const node = el(`
    <article class="project" aria-labelledby="${project.id}-title">
      <header class="project-head">
        <div>
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/proyectos">Proyectos</a><span aria-hidden="true">/</span><span aria-current="page">${esc(project.name)}</span>
          </nav>
          <h1 id="${project.id}-title">${esc(project.name)}</h1>
          <p class="project-head__meta">
            <span>${esc(project.location)}</span>
            <span>${esc(project.type)}</span>
            <span class="tag">${esc(project.status)}</span>
          </p>
        </div>
        <dl class="ficha" aria-label="Ficha del proyecto">
          <div><dt>Predio</dt><dd>${site.area} m²<small>${site.width} × ${site.depth} m</small></dd></div>
          <div><dt>${esc(fp.groundFloor.name)}</dt><dd>${fp.groundFloor.area} m²<small>NPT ${formatLevel(levels.groundFloor)}</small></dd></div>
          ${fp.upperFloor ? `<div><dt>Planta alta</dt><dd>${fp.upperFloor.area} m²<small>NPT ${formatLevel(levels.upperFloor)}</small></dd></div>` : `<div><dt>Tipología</dt><dd>${esc(project.categoryLabel || project.type)}<small>${esc(project.year || '2026')}</small></dd></div>`}
          <div><dt>Construido</dt><dd>${project.builtArea} m²<small>Cubierta ${formatLevel(levels.roofTop)}</small></dd></div>
          <div><dt>Topografía</dt><dd>${Math.abs(rawDiff) < 0.02 ? 'Plana' : `${fall} m`}<small>${formatLevel(site.frontLevel)} a ${formatLevel(site.backLevel)} al norte</small></dd></div>
        </dl>
      </header>

      <nav class="view-tabs" aria-label="Vistas del proyecto">${tabs}</nav>

      <section class="viewer${webgl ? '' : ' is-static'}" aria-label="Visor de ${esc(project.name)}">
        <div class="viewer__stage">
          <div class="stage stage--plan" tabindex="0" role="group" aria-label="Plano del terreno interactivo" aria-describedby="${ids.planKeys}">
            <p class="sr-only" id="${ids.planKeys}">Arrastra para desplazar el plano. Con el teclado: flechas para desplazar, más y menos para acercar o alejar, cero para restablecer la vista.</p>
            <div class="stage-ui">
              <div class="plan-north" aria-hidden="true">${northSvg}</div>
              <div class="plan-hud" aria-hidden="true">
                <div class="plan-scale"><span class="plan-scale__bar"></span><span class="plan-scale__label">5 m</span></div>
                <p class="plan-hud__row"><span class="plan-zoom-readout">100 %</span><span class="plan-coords"></span></p>
              </div>
              <div class="tool-group tool-group--br" role="toolbar" aria-label="Zoom del plano">
                ${toolButton('plan-zoom-out', 'minus', 'Alejar', { iconOnly: true })}
                ${toolButton('plan-zoom-in', 'plus', 'Acercar', { iconOnly: true })}
                <span class="tool-sep" aria-hidden="true"></span>
                ${toolButton('plan-house', 'floorPlan', 'Acercar a la planta baja', { short: 'Casa' })}
                ${toolButton('plan-reset', 'fit', 'Restablecer vista', { short: 'Restablecer' })}
              </div>
            </div>
          </div>

          <div class="stage stage--3d is-hidden" tabindex="0" role="group" aria-label="Modelo 3D" aria-describedby="${ids.keys3d}">
            <p class="sr-only" id="${ids.keys3d}">Con el ratón: arrastra para girar, rueda para acercar y clic derecho para desplazar; doble clic en una pieza la muestra en planta. En pantallas táctiles: un dedo gira, dos dedos acercan y desplazan. Con el teclado: flechas para girar e inclinar, más y menos para acercar, cero para restablecer la cámara y Escape para quitar la selección. En la vista en planta las flechas desplazan y Escape vuelve a la vista 3D.</p>
            <div class="labels-layer" aria-hidden="true"></div>
            <div class="stage-ui" data-webgl>
              <div class="tool-group tool-group--tl" role="toolbar" aria-label="Cámara">
                ${toolButton('cam-top', 'topView', 'Vista superior', { short: 'Superior' })}
                ${toolButton('cam-iso', 'isoView', 'Vista isométrica', { short: 'Isométrica' })}
                ${toolButton('cam-reset', 'resetCamera', 'Restablecer cámara', { short: 'Restablecer' })}
                <span class="tool-sep tool-sep--casa" aria-hidden="true"></span>
                ${toolButton('plan-enter', 'floorPlan', 'Ver en planta', { short: 'Planta' })}
                <button type="button" class="tool-btn tool-btn--walk" data-action="walk-enter" aria-label="Recorrer en primera persona" title="Entrar al modelo y recorrerlo como videojuego">
                  ${icons.gamepad}<span class="tool-label-long">Recorrer 3D</span><span class="tool-label-short" aria-hidden="true">Recorrer</span>
                </button>
              </div>
              <div class="walk-bar" role="toolbar" aria-label="Recorrido en primera persona" hidden>
                <button type="button" class="tool-btn plan-bar__back" data-action="walk-exit" aria-label="Salir del recorrido" title="Salir del recorrido">${icons.arrowLeft}<span>Salir</span></button>
                <span class="walk-bar__room" aria-live="polite"></span>
              </div>
              <div class="walk-crosshair" aria-hidden="true" hidden></div>
              <button type="button" class="walk-interact" data-action="walk-interact" hidden><kbd>E</kbd><span></span></button>
              <div class="walk-toast" role="status" aria-live="polite" hidden></div>
              <div class="walk-hud" hidden>
                <span><kbd>WASD</kbd> Mover</span>
                <span><kbd>E</kbd> Interactuar</span>
                <span><kbd>C</kbd> Agacharse</span>
                <span class="walk-lock-tip">Clic o arrastra · <kbd>Esc</kbd> salir</span>
              </div>
              <div class="walk-pad" role="group" aria-label="Controles de movimiento" hidden>
                <button type="button" class="walk-pad__btn walk-pad__up" data-walk-pad="forward" aria-label="Avanzar">${icons.arrowUp}</button>
                <button type="button" class="walk-pad__btn walk-pad__left" data-walk-pad="turnLeft" aria-label="Girar a la izquierda">${icons.arrowLeft}</button>
                <button type="button" class="walk-pad__btn walk-pad__down" data-walk-pad="back" aria-label="Retroceder">${icons.arrowDown}</button>
                <button type="button" class="walk-pad__btn walk-pad__right" data-walk-pad="turnRight" aria-label="Girar a la derecha">${icons.arrowRight}</button>
              </div>
              <div class="walk-touch" hidden>
                <div class="walk-stick" role="group" aria-label="Palanca para caminar: arrástrala hacia donde quieras ir">
                  <span class="walk-stick__base" aria-hidden="true"><i class="walk-stick__knob"></i></span>
                </div>
                <div class="walk-keys">
                  <button type="button" class="walk-key" data-action="walk-places" aria-expanded="false" aria-controls="${project.id}-places">${icons.mapPin}<span>Ir a</span></button>
                  <button type="button" class="walk-key" data-action="walk-crouch" aria-pressed="false">${icons.crouch}<span>Agacharse</span></button>
                </div>
                <div class="walk-places" id="${project.id}-places" role="group" aria-label="Ir directo a un espacio" hidden>
                  ${(model.walkSpawns || [])
                    .map((s, i) => `<button type="button" class="walk-spawn-btn" data-walk-spawn="${esc(s.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(s.label)}</button>`)
                    .join('')}
                </div>
              </div>
              <div class="plan-bar" role="toolbar" aria-label="Vista en planta" hidden>
                <button type="button" class="tool-btn plan-bar__back" data-action="plan-exit" aria-label="Volver a la vista 3D" title="Volver a la vista 3D">${icons.arrowLeft}<span>Volver a 3D</span></button>
                <div class="plan-bar__levels" role="radiogroup" aria-label="Planta mostrada">
                  <label><input type="radio" name="${planLevelName}" value="pb" checked /><span aria-hidden="true">PB</span><span class="sr-only">Planta baja</span></label>
                  ${hasPA ? `<label><input type="radio" name="${planLevelName}" value="pa" /><span aria-hidden="true">PA</span><span class="sr-only">Planta alta</span></label>` : ''}
                </div>
                <p class="plan-bar__info"></p>
              </div>
              <div class="compass" aria-hidden="true">${compassSvg}</div>
              <div class="tool-group tool-group--br tool-group--vertical" role="toolbar" aria-label="Zoom y giro" aria-orientation="vertical">
                ${toolButton('zoom-in', 'plus', 'Acercar', { iconOnly: true })}
                ${toolButton('zoom-out', 'minus', 'Alejar', { iconOnly: true })}
                <span class="tool-sep" aria-hidden="true"></span>
                ${toolButton('rotate-left', 'rotateLeft', 'Girar a la izquierda', { iconOnly: true })}
                ${toolButton('rotate-right', 'rotateRight', 'Girar a la derecha', { iconOnly: true })}
              </div>
              <p class="stage-hint"></p>
              <div class="selection-card" hidden>
                <p class="selection-card__kicker">Pieza seleccionada</p>
                <p class="selection-card__name"></p>
                <p class="selection-card__meta"></p>
                ${toolButton('clear-selection', 'close', 'Quitar selección', { iconOnly: true })}
                <button type="button" class="selection-card__plan" data-action="plan-selection" hidden>${icons.floorPlan}<span>Ver en planta</span><small></small></button>
              </div>
            </div>
            <div class="stage-fallback" data-nowebgl>
              <figure data-fallback="terreno">
                <img src="${esc(project.images.staticTerrain)}" width="1600" height="1000" loading="lazy" decoding="async"
                  alt="Vista en ángulo del terreno: el predio de ${site.width} × ${site.depth} m baja de la calle hacia el norte, con siete curvas de nivel, la huella de la casa y el corte que muestra el espesor del terreno." />
              </figure>
              <div class="fallback-gallery" data-fallback="casa">
                <figure>
                  <img src="${esc(project.images.staticHouse)}" width="1600" height="1000" loading="lazy" decoding="async"
                    alt="Casa Umbral completa sobre el terreno: base de concreto claro sobre apoyos, volumen superior de madera desplazado, terraza con pérgola y ventanales hacia el jardín." />
                  <figcaption>Casa completa</figcaption>
                </figure>
                <figure>
                  <img src="${esc(project.images.staticExploded)}" width="1600" height="1000" loading="lazy" decoding="async"
                    alt="La casa con sus capas separadas en altura: cimentación, planta baja, planta alta y cubierta." />
                  <figcaption>Capas separadas</figcaption>
                </figure>
              </div>
              <p class="fallback-note" role="note">Este navegador no puede mostrar gráficos WebGL, así que el terreno y la casa se presentan como imágenes fijas generadas con el mismo modelo. El plano del terreno sigue siendo interactivo.</p>
            </div>
            <div class="stage-status" data-webgl role="status">
              <div class="loader" aria-hidden="true"></div>
              <p class="stage-status__text">Cargando el modelo 3D…</p>
            </div>
          </div>

          <div class="tool-group tool-group--tr viewer__expand">
            ${toolButton('expand', 'expand', 'Ampliar visor', { iconOnly: true })}
          </div>
          <button type="button" class="panel-fab" data-action="panel-toggle" aria-expanded="false" aria-controls="${project.id}-ajustes">${icons.sliders}<span>Ajustes</span></button>
        </div>

        <div class="viewer__panel" id="${project.id}-ajustes">
          <div class="panel-grip"><strong>Ajustes</strong><button type="button" class="btn btn--tonal btn--small" data-action="panel-toggle">Listo</button></div>
          ${planPanel}
          ${terrainPanel}
          ${housePanel}
        </div>
      </section>

      <section class="project-renders" aria-labelledby="${project.id}-renders">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Visualización fotográfica</p>
            <h2 id="${project.id}-renders">Renders conceptuales de ${esc(project.name)}</h2>
          </div>
          <span class="tag">Imágenes originales generadas para el proyecto</span>
        </div>
        <div class="project-renders__grid${project.images.interior ? '' : ' project-renders__grid--single'}">
          <figure class="render-frame">
            <img src="${esc(project.images.render)}"${photoSet(project.images.render)} width="${project.images.interior ? '1344' : '1152'}" height="${project.images.interior ? '756' : '864'}" loading="lazy" decoding="async"
              alt="Render fotográfico exterior de ${esc(project.name)} en ${esc(project.location)}." />
            <figcaption><strong>${esc(project.name)} · Vista exterior</strong><span>${esc(project.location)} · ${esc(project.type)}</span></figcaption>
          </figure>
          ${
            project.images.interior
              ? `<figure class="render-frame">
            <img src="${esc(project.images.interior)}"${photoSet(project.images.interior)} width="1344" height="756" loading="lazy" decoding="async"
              alt="Render interior de la estancia y comedor de ${esc(project.name)}." />
            <figcaption><strong>Estancia y comedor · Planta baja</strong><span>Relación directa interior-exterior con ventilación cruzada y luz de mañana</span></figcaption>
          </figure>`
              : ''
          }
        </div>
      </section>

      <section class="project-notes" aria-labelledby="${project.id}-notes">
        <div>
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Memoria breve</p>
          <h2 id="${project.id}-notes">Concepto y programa arquitectónico</h2>
          <p>${esc(project.summary)}</p>
          ${project.concept.map((p) => `<p>${esc(p)}</p>`).join('')}
          <dl class="program-list">
            ${
              project.program
                ? project.program.map((pr) => `<div><dt>${esc(pr.area)}</dt><dd>${esc(pr.desc)}</dd></div>`).join('')
                : `
              <div><dt>Planta baja · ${fp.groundFloor.area} m²</dt><dd>Estancia, comedor, cocina, baño de visitas y escalera.</dd></div>
              <div><dt>Planta alta · ${fp.upperFloor.area} m²</dt><dd>Recámara principal, segunda recámara, baño y zona de estudio.</dd></div>
              <div><dt>Exterior</dt><dd>Patio de acceso al sur, terraza con pérgola y jardín al norte, franja lateral libre al oriente.</dd></div>`
            }
          </dl>
        </div>
        <div>
          <table class="levels-table">
            <caption class="sr-only">Niveles del proyecto</caption>
            <thead><tr><th scope="col">Nivel</th><th scope="col">Cota</th></tr></thead>
            <tbody>
              ${
                project.elevationTable
                  ? project.elevationTable.map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`).join('')
                  : `
                <tr><th scope="row">Cubierta · nivel superior</th><td>${formatLevel(levels.roofTop)}</td></tr>
                <tr><th scope="row">Planta alta · piso terminado</th><td>${formatLevel(levels.upperFloor)}</td></tr>
                <tr><th scope="row">Planta baja · piso terminado</th><td>${formatLevel(levels.groundFloor)}</td></tr>
                <tr><th scope="row">Calle y frente del predio</th><td>${formatLevel(site.frontLevel)}</td></tr>
                <tr><th scope="row">Fondo del predio</th><td>${formatLevel(site.backLevel)}</td></tr>`
              }
            </tbody>
          </table>
          <p class="coords-note">Origen en la esquina suroeste del predio: X crece hacia el este y N hacia el norte. Cotas en metros, referidas al nivel de la calle.</p>
          ${
            project.bioclimatic
              ? `<dl class="bio-list">${project.bioclimatic.map((b) => `<div><dt>${esc(b.label)}</dt><dd>${esc(b.value)}</dd></div>`).join('')}</dl>`
              : ''
          }
          <ul class="material-board material-board--compact" aria-label="Materiales principales">
            ${(project.materials || [])
              .map(
                (m) => `
              <li>
                <span class="material-board__swatch" style="--sw:${esc(m.swatch)}" aria-hidden="true"></span>
                <div><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></div>
              </li>`
              )
              .join('')}
          </ul>
          <p class="tag">${esc(project.status)}</p>
        </div>
      </section>

      ${
        others.length
          ? `<section class="related-projects" aria-labelledby="${project.id}-related">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow">Explorar otros modelos 3D</p>
            <h2 id="${project.id}-related">Otros proyectos interactivos</h2>
          </div>
          <a class="btn btn--ghost btn--small" href="#/proyectos">Ver catálogo completo ${icons.arrowRight}</a>
        </div>
        <div class="related-grid">
          ${others
            .map(
              (o) => `
            <a class="related-card" href="${projectHref(o.id, 'casa')}">
              <div class="related-card__img">
                <img src="${esc(o.images.render || o.images.card)}"${photoSet(o.images.render || o.images.card, '(max-width: 860px) 94vw, 32vw')} width="${o.images.interior ? '1344' : '1152'}" height="${o.images.interior ? '756' : '864'}" loading="lazy" decoding="async" alt="${esc(o.name)}" />
              </div>
              <div class="related-card__body">
                <span>${esc(o.index)} · ${esc(o.location)}</span>
                <strong>${esc(o.name)}</strong>
                <small>${o.builtArea} m² · Abrir modelo 3D interactivo</small>
              </div>
            </a>`
            )
            .join('')}
        </div>
      </section>`
          : ''
      }
    </article>
  `);

  const $ = (sel) => node.querySelector(sel);
  const viewerEl = $('.viewer');
  const stagePlan = $('.stage--plan');
  const stage3d = $('.stage--3d');
  const status = $('.stage-status');
  const statusText = $('.stage-status__text');
  const hint = $('.stage-hint');
  const card = $('.selection-card');
  const cardPlanBtn = $('.selection-card__plan');
  const planBar = $('.plan-bar');
  const planInfo = $('.plan-bar__info');
  const walkBar = $('.walk-bar');
  const walkRoom = $('.walk-bar__room');
  const walkCrosshair = $('.walk-crosshair');
  const walkInteractBtn = $('.walk-interact');
  const walkInteractText = $('.walk-interact span');
  const walkToast = $('.walk-toast');
  const walkHud = $('.walk-hud');
  const walkLockTip = $('.walk-lock-tip');
  const walkPad = $('.walk-pad');
  const walkTouch = $('.walk-touch');
  const walkPlaces = $('.walk-places');
  const walkPlacesBtn = $('[data-action="walk-places"]');
  const walkCrouchBtn = $('[data-action="walk-crouch"]');
  const walkPanelBtn = $('.walk-panel-cta button');
  const walkPanelSpawns = $('.walk-panel-spawns');
  let selectedInfo = null;
  let planState = { active: false, busy: false, level: null };
  let walkActive = false;
  const expandBtn = $('[data-action="expand"]');
  const range = $('.range');
  const explodeOut = $('.explode-out');
  const layerCount = $('.layer-count');
  const sunRange = $('.range--sun');
  const sunOut = $('.sun-out');
  const sunNote = $('.sun-note');
  const sunPlayBtn = $('[data-action="sun-play"]');
  let pendingSun = null; // cambios hechos antes de que cargue el visor
  const readout = $('.plan-zoom-readout');
  const scaleBar = $('.plan-scale__bar');
  const scaleLabel = $('.plan-scale__label');
  const coordsOut = $('.plan-coords');
  const tabsEl = $('.view-tabs');
  const stageWrap = $('.viewer__stage');
  const panelFab = $('.panel-fab');

  // Modo táctil: palanca y botones grandes en el recorrido, y gestos que no atrapan la página.
  // En equipos con pantalla táctil y ratón cambia según lo que se esté usando.
  let touch = false;
  function setTouch(on) {
    if (touch === on) return;
    touch = on;
    viewerEl.classList.toggle('is-touch', on);
    syncHint();
  }
  viewerEl.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'touch') setTouch(true);
      else if (e.pointerType === 'mouse' && !isCoarsePointer()) setTouch(false);
    },
    true
  );

  // Alto del panel inferior (móvil, visor ampliado) para que no tape los controles del visor
  new ResizeObserver(([entry]) => {
    viewerEl.style.setProperty('--sheet-h', `${Math.round(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height)}px`);
  }).observe($('.viewer__panel'));

  const plan = createPlanView(stagePlan, project, {
    obstacles: () => [...stagePlan.querySelectorAll('.stage-ui > *'), expandBtn],
    onZoomChange: (z, pxPerMeter) => {
      readout.textContent = `${Math.round(z * 100)} %`;
      // escala gráfica en pantalla: una longitud redonda que cabe en el espacio disponible
      const s = scaleFor(pxPerMeter, stagePlan.clientWidth < 480 ? 72 : 110);
      scaleBar.style.width = `${s.px.toFixed(1)}px`;
      scaleLabel.textContent = `${s.meters} m`;
    },
    onPointer: (p) => {
      if (!p) {
        coordsOut.textContent = '';
        return;
      }
      const inSite = p.x >= 0 && p.x <= site.width && p.n >= 0 && p.n <= site.depth;
      coordsOut.textContent = `X ${p.x.toFixed(2)} · N ${p.n.toFixed(2)}${inSite ? ` · terreno ${formatLevel(terrainLevelAt(site, p.n))}` : ''}`;
    },
  });

  let tab = null;
  let active = false;
  let viewer = null;
  let loading = null;
  let expanded = false;

  // ── Visor 3D (carga diferida) ──
  function goStatic(message) {
    webgl = false;
    viewerEl.classList.add('is-static');
    // sin modelo interactivo, el escenario deja de ser un control enfocable
    stage3d.removeAttribute('tabindex');
    stage3d.removeAttribute('aria-describedby');
    stage3d.setAttribute('aria-label', tab === 'casa' ? 'Vistas fijas de la casa' : 'Vista fija del terreno');
    if (message) $('.fallback-note').textContent = message;
    updateFallback();
  }

  function updateFallback() {
    for (const f of node.querySelectorAll('[data-fallback]')) f.hidden = f.dataset.fallback !== tab;
  }
  if (!webgl) goStatic(); // navegador sin WebGL desde el inicio

  function loadViewer() {
    if (loading) return loading;
    loading = import('../three/viewer.js')
      .then(async ({ createViewer }) => {
        const v = createViewer(stage3d, project, {
          labelsLayer: $('.labels-layer'),
          compassNeedle: $('.stage--3d .compass__needle'),
          reducedMotion: prefersReducedMotion,
          storage: storage(),
          onSelect: showSelection,
          onState: syncControls,
          onSun: showSun,
          onPlan: showPlan,
          onWalk: showWalk,
          onContextLost: () => {
            statusText.textContent = 'Recuperando el visor 3D…';
            status.classList.remove('is-done');
          },
          onContextRestored: () => status.classList.add('is-done'),
        });
        await v.warmup();
        viewer = v;
        // aplica lo elegido antes de la carga, o muestra el asoleamiento guardado en la sesión
        v.setSun(pendingSun || {});
        pendingSun = null;
        if (new URLSearchParams(window.location.search).has('debug')) window.__viewer = v;
        syncViewer();
        requestAnimationFrame(() => status.classList.add('is-done'));
        flashHint();
      })
      .catch((error) => {
        if (expanded) setExpanded(false);
        console.error('No se pudo iniciar el visor 3D:', error);
        goStatic('El visor 3D no pudo iniciarse en este navegador, así que el terreno y la casa se muestran como imágenes fijas del mismo modelo. El plano del terreno sigue siendo interactivo.');
      });
    return loading;
  }

  function syncViewer() {
    const is3d = tab === 'terreno' || tab === 'casa';
    if (!active || !is3d) {
      viewer?.setActive(false);
      return;
    }
    if (!webgl) return;
    if (!viewer) {
      loadViewer();
      return;
    }
    viewer.setActive(true);
    viewer.setMode(tab);
  }

  onReducedMotionChange((reduced) => viewer?.setReducedMotion(reduced));

  // Pausa las animaciones WebGL continuas (agua/sol) cuando el visor queda fuera de pantalla
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        viewer?.setInViewport(entry ? entry.isIntersecting : true);
      },
      { threshold: 0.01 }
    );
    io.observe(stage3d);
  }

  // Lleva el visor a la vista (bajo la cabecera y las pestañas) si no está completo en pantalla
  function revealStage(smooth) {
    if (expanded) return;
    const header = document.querySelector('.site-header');
    const top0 = (header ? header.getBoundingClientRect().height : 0) + tabsEl.getBoundingClientRect().height;
    const r = stageWrap.getBoundingClientRect();
    if (r.top >= top0 - 1 && r.bottom <= window.innerHeight + 1) return;
    const top = Math.max(0, window.scrollY + r.top - top0 - 12);
    window.scrollTo({ top, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto' });
  }

  // ── Pestañas ──
  function show(nextTab) {
    if (nextTab !== tab) {
      // la primera vista aparece sin transición entre escenarios
      if (tab === null) {
        viewerEl.classList.add('is-instant');
        requestAnimationFrame(() => requestAnimationFrame(() => viewerEl.classList.remove('is-instant')));
      }
      tab = nextTab;
      viewerEl.dataset.tab = tab;
      for (const a of node.querySelectorAll('.view-tabs a')) {
        if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      for (const p of node.querySelectorAll('.panel')) p.classList.toggle('is-active', p.dataset.panel === tab);
      const is3d = tab !== 'plano';
      stagePlan.classList.toggle('is-hidden', is3d);
      stage3d.classList.toggle('is-hidden', !is3d);
      if (is3d) {
        const what = tab === 'casa' ? 'de la casa' : 'del terreno';
        stage3d.setAttribute('aria-label', webgl ? `Modelo 3D ${what}` : tab === 'casa' ? 'Vistas fijas de la casa' : 'Vista fija del terreno');
        syncHint();
        if (tab !== 'casa') {
          card.hidden = true;
          viewer?.clearSelection();
        }
        updateFallback();
      }
    }
    syncViewer();
  }

  // ── Pista de uso ──
  function syncHint() {
    if (!tab || tab === 'plano') return;
    const key = planState.active ? 'planta' : tab;
    hint.textContent = touch ? TOUCH_HINTS[expanded && key !== 'planta' ? 'ampliado' : key] : HINTS[key];
  }
  let hintTimer = 0;
  function flashHint(ms = 4500) {
    if (!touch || !card.hidden) return;
    syncHint();
    window.clearTimeout(hintTimer);
    hint.classList.remove('is-faded');
    hintTimer = window.setTimeout(() => hint.classList.add('is-faded'), ms);
  }

  // ── Selección y estado ──
  function showSelection(info) {
    selectedInfo = info;
    syncCardPlan();
    if (!info) {
      card.hidden = true;
      return;
    }
    $('.selection-card__name').textContent = info.name;
    $('.selection-card__meta').textContent = `${info.level} · ${info.layer}`;
    card.hidden = false;
    hint.classList.add('is-faded');
    announce(`Seleccionado: ${info.name}. ${info.level}.`);
  }

  function syncControls(s) {
    for (const input of node.querySelectorAll('input[data-overlay]')) input.checked = !!s.overlays[input.dataset.overlay];
    for (const input of node.querySelectorAll('input[data-layer]')) input.checked = !!s.layers[input.dataset.layer];
    for (const input of node.querySelectorAll('input[data-lamps]')) input.checked = s.lampsOn !== false;
    for (const input of node.querySelectorAll(`input[name="${floorName}"]`)) input.checked = input.value === s.floor;
    const visible = Object.values(s.layers).filter(Boolean).length;
    layerCount.textContent = `${visible} de ${model.layers.length}`;
    const pct = Math.round(s.explode * 100);
    if (Number(range.value) !== pct) range.value = String(pct);
    range.style.setProperty('--val', `${pct}%`);
    explodeOut.textContent = `${pct} %`;
    range.setAttribute('aria-valuetext', pct === 0 ? '0 %, casa ensamblada' : `${pct} %, capas separadas`);
  }

  // ── Vista en planta ──
  function syncCardPlan() {
    const level = selectedInfo?.planLevel;
    cardPlanBtn.hidden = !level || planState.active;
    if (level) cardPlanBtn.querySelector('small').textContent = level === 'pa' ? '· planta alta' : '· planta baja';
  }
  function showPlan(p) {
    const was = planState;
    planState = p;
    viewerEl.classList.toggle('is-plan3d', p.active);
    planBar.hidden = !p.active;
    for (const input of node.querySelectorAll(`input[name="${planLevelName}"]`)) {
      if (p.level) input.checked = input.value === p.level;
      input.disabled = p.busy;
    }
    planInfo.textContent = p.active ? `${p.name} · corte a ${p.cutHeight.toFixed(2)} m · NPT ${formatLevel(p.floor)} · ${p.area} m²` : '';
    // en planta la casa está ensamblada
    range.disabled = p.active || walkActive;
    syncCardPlan();
    if (tab === 'casa') {
      syncHint();
      // la pista de la planta aparece un momento, salvo que la tarjeta de selección ocupe su lugar
      if (p.active && !was.active && card.hidden) {
        hint.classList.remove('is-faded');
        window.setTimeout(() => hint.classList.add('is-faded'), 4500);
      }
    }
    if (p.active && !p.busy && (!was.active || was.busy || was.level !== p.level)) {
      const rooms = p.rooms?.length ? ` Espacios: ${p.rooms.join('; ')}.` : '';
      announce(`Vista en planta: ${p.name}, cortada a ${p.cutHeight.toFixed(2)} m sobre el piso.${rooms} Arrastra o usa las flechas para desplazar; Escape vuelve a la vista 3D.`);
    } else if (!p.active && was.active) announce('Vista 3D de la casa.');
  }

  // ── Recorrido en primera persona (videojuego) ──
  function showWalk(w) {
    const was = walkActive;
    walkActive = !!w.active;
    viewerEl.classList.toggle('is-walk', walkActive);
    viewerEl.classList.toggle('is-walk-locked', walkActive && !!w.locked);
    walkBar.hidden = !walkActive;
    walkHud.hidden = !walkActive;
    walkPad.hidden = !walkActive;
    walkCrosshair.hidden = !(walkActive && (w.locked || touch));
    walkTouch.hidden = !walkActive;
    if (!walkActive) {
      setPlaces(false);
      dropStick();
    }
    walkCrouchBtn.setAttribute('aria-pressed', String(!!w.crouch));
    if (walkInteractBtn) {
      const hasTarget = walkActive && !!w.interact;
      walkInteractBtn.hidden = !hasTarget;
      if (hasTarget) walkInteractText.textContent = w.interact.verb;
    }
    if (walkToast) {
      const hasToast = walkActive && !!w.toast;
      walkToast.hidden = !hasToast;
      if (hasToast) walkToast.textContent = w.toast;
    }
    if (walkPanelSpawns) walkPanelSpawns.hidden = !walkActive;
    range.disabled = walkActive || planState.active;
    if (walkPanelBtn) {
      walkPanelBtn.innerHTML = walkActive
        ? `${icons.arrowLeft} Salir del recorrido`
        : `${icons.gamepad} Recorrer por dentro (1ª persona)`;
      walkPanelBtn.dataset.action = walkActive ? 'walk-exit' : 'walk-enter';
    }
    if (walkActive) {
      if (w.roomText) walkRoom.textContent = w.roomText;
      walkLockTip.innerHTML = w.locked
        ? 'Ratón activo · <kbd>Esc</kbd> para liberar'
        : 'Clic o arrastra para mirar · <kbd>Esc</kbd> salir';
      for (const b of node.querySelectorAll('[data-walk-spawn]')) {
        b.setAttribute('aria-pressed', String(b.dataset.walkSpawn === w.spawnId));
      }
      if (!was) {
        hint.classList.add('is-faded');
        const how = touch ? 'Usa la palanca para caminar y desliza el dedo para mirar.' : 'Usa W, A, S y D o las flechas para caminar y el ratón para mirar.';
        announce(`Recorrido en primera persona iniciado en ${w.room || 'el acceso'}. ${how}`);
      }
    } else if (was) {
      announce('Regresaste a la vista 3D orbital.');
      // el recorrido abrió la pantalla completa por su cuenta: al salir se cierra
      if (autoExpanded) setExpanded(false);
    }
  }

  // Controles táctiles / ratón del D-pad en pantalla
  const padMap = {
    forward: { forward: 1 },
    back: { forward: -1 },
    turnLeft: { turn: 1 },
    turnRight: { turn: -1 },
  };
  const stopPad = () => viewer?.setWalkVirtual({ forward: 0, right: 0, turn: 0 });
  walkPad.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('[data-walk-pad]');
    if (!btn) return;
    e.preventDefault();
    btn.setPointerCapture?.(e.pointerId);
    viewer?.setWalkVirtual({ forward: 0, right: 0, turn: 0, ...(padMap[btn.dataset.walkPad] || {}) });
  });
  walkPad.addEventListener('pointerup', stopPad);
  walkPad.addEventListener('pointercancel', stopPad);

  // Palanca táctil: la dirección y qué tanto se empuja deciden hacia dónde y qué tan rápido se camina
  const stick = $('.walk-stick');
  const knob = $('.walk-stick__knob');
  let stickId = null;
  function moveStick(e) {
    const r = stick.getBoundingClientRect();
    const reach = 46;
    let dx = e.clientX - (r.left + r.width / 2);
    let dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    const run = d > reach * 1.5;
    if (d > reach) {
      dx *= reach / d;
      dy *= reach / d;
    }
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    // zona muerta corta para que el pulgar en reposo no camine solo
    const push = Math.min(d / reach, 1);
    const k = push < 0.16 ? 0 : 1 / reach;
    stick.classList.toggle('is-run', run);
    viewer?.setWalkVirtual({ forward: -dy * k, right: dx * k, turn: 0, run });
  }
  function dropStick() {
    stickId = null;
    knob.style.transform = '';
    stick.classList.remove('is-on', 'is-run');
    viewer?.setWalkVirtual({ forward: 0, right: 0, turn: 0, run: false });
  }
  stick.addEventListener('pointerdown', (e) => {
    if (stickId !== null) return;
    e.preventDefault();
    stickId = e.pointerId;
    stick.setPointerCapture?.(e.pointerId);
    stick.classList.add('is-on');
    setPlaces(false);
    moveStick(e);
  });
  stick.addEventListener('pointermove', (e) => {
    if (e.pointerId === stickId) moveStick(e);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    stick.addEventListener(type, (e) => {
      if (e.pointerId === stickId) dropStick();
    });
  }
  // sin menú contextual ni lupa al dejar el dedo puesto sobre los controles
  stage3d.addEventListener('contextmenu', (e) => {
    if (walkActive || touch) e.preventDefault();
  });

  function setPlaces(open) {
    walkPlaces.hidden = !open;
    walkPlacesBtn.setAttribute('aria-expanded', String(open));
  }

  // Entra al recorrido; si el modelo aún carga o termina de armarse, espera en lugar de ignorar el toque
  let walkWait = 0;
  function startWalk(tries = 0) {
    window.clearTimeout(walkWait);
    if (!active || tab !== 'casa' || !webgl) return;
    if (viewer?.enterWalk()) {
      stage3d.focus({ preventScroll: true });
      if (touch) viewer.walkNotify('Palanca: caminar · Desliza: mirar', 4200);
    } else if (tries < 80) walkWait = window.setTimeout(() => startWalk(tries + 1), 150);
  }

  // ── Sol y sombras ──
  // la pista del control dibuja el cielo del día elegido: noche, alba, día y atardecer
  function skyGradient(season) {
    const t = sunTimes(geo, season);
    const at = (m) => `${Math.min(Math.max(((m - SUN_RANGE.start) / (SUN_RANGE.end - SUN_RANGE.start)) * 100, 0), 100).toFixed(1)}%`;
    return `linear-gradient(to right, #3a4a6b ${at(t.sunrise - 40)}, #f2b487 ${at(t.sunrise + 8)}, #d8e8fc ${at(t.sunrise + 80)}, #eaf3ff ${at(t.noon)}, #d8e8fc ${at(t.sunset - 80)}, #f2b487 ${at(t.sunset - 8)}, #3a4a6b ${at(t.sunset + 40)})`;
  }
  let shownSeason = null;
  let shownPlaying = null;
  function showSun(sun) {
    const t = sunTimes(geo, sun.season);
    const clock = formatClock(sun.minutes);
    const phase = dayPhase(sun.elevation, sun.minutes, t.noon);
    sunOut.textContent = `${clock} · ${phase}`;
    const v = String(Math.round(sun.minutes / SUN_RANGE.step) * SUN_RANGE.step);
    if (sunRange.value !== v) sunRange.value = v;
    sunRange.setAttribute('aria-valuetext', `${clock}, ${phase}`);
    if (shownSeason !== sun.season) {
      shownSeason = sun.season;
      for (const input of node.querySelectorAll(`input[name="${seasonName}"]`)) input.checked = input.value === sun.season;
      sunRange.style.setProperty('--sky', skyGradient(sun.season));
      sunNote.textContent = `${seasonInfo(sun.season).long}: sale a las ${formatClock(t.sunrise)} y se pone a las ${formatClock(t.sunset)} (hora del centro de México)`;
    }
    if (shownPlaying !== sun.playing) {
      shownPlaying = sun.playing;
      const label = sun.playing ? 'Pausar el recorrido del sol' : 'Reproducir el recorrido del sol';
      sunPlayBtn.innerHTML = sun.playing ? icons.pause : icons.play;
      sunPlayBtn.setAttribute('aria-pressed', String(sun.playing));
      sunPlayBtn.setAttribute('aria-label', label);
      sunPlayBtn.title = label;
    }
  }
  // antes de cargar el visor, la interfaz se actualiza sola (el visor aplicará el cambio al iniciar)
  function setSunFromUI(change) {
    if (viewer) {
      if (viewer.sun.playing) viewer.playSun(false);
      viewer.setSun(change);
      return;
    }
    pendingSun = { ...(pendingSun || DEFAULT_SUN), ...change };
    const e = sunPosition(geo, pendingSun.season, pendingSun.minutes).elevation;
    showSun({ ...pendingSun, elevation: e, playing: false });
  }
  showSun({ ...DEFAULT_SUN, elevation: sunPosition(geo, DEFAULT_SUN.season, DEFAULT_SUN.minutes).elevation, playing: false });

  sunRange.addEventListener('input', () => setSunFromUI({ minutes: Number(sunRange.value) }));

  // ── Visor ampliado ──
  let autoExpanded = false;
  let nativeFull = false; // pantalla completa del navegador (oculta sus barras donde se puede)
  function setPanelOpen(open) {
    if (open) {
      // se desliza al abrir y cerrar, pero no al ampliar el visor
      viewerEl.classList.add('is-panel-anim');
      void viewerEl.offsetWidth;
    }
    viewerEl.classList.toggle('is-panel-open', open);
    panelFab.setAttribute('aria-expanded', String(open));
  }
  function setExpanded(on, { auto = false } = {}) {
    if (expanded === on) return;
    expanded = on;
    autoExpanded = on && auto;
    setPanelOpen(false);
    viewerEl.classList.remove('is-panel-anim');
    viewerEl.classList.toggle('is-expanded', on);
    document.body.classList.toggle('is-locked', on);
    if (on && touch && viewerEl.requestFullscreen) {
      viewerEl
        .requestFullscreen({ navigationUI: 'hide' })
        .then(() => {
          nativeFull = true;
          if (!expanded) document.exitFullscreen?.().catch(() => {});
        })
        .catch(() => {}); // el visor ya cubre la ventana aunque el navegador no lo permita (iPhone)
    } else if (!on && document.fullscreenElement === viewerEl) document.exitFullscreen().catch(() => {});
    if (on) flashHint();
    else {
      syncHint();
      if (active) requestAnimationFrame(() => revealStage(false));
    }
    const label = on ? 'Salir de la vista ampliada' : 'Ampliar visor';
    expandBtn.innerHTML = on ? icons.collapse : icons.expand;
    expandBtn.setAttribute('aria-label', label);
    expandBtn.title = label;
    announce(on ? (touch ? 'Visor en pantalla completa.' : 'Visor ampliado. Pulsa Escape para salir.') : 'Visor en tamaño normal.');
  }
  // «Atrás» de Android o un gesto del sistema también cierran la vista ampliada
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === viewerEl || !nativeFull) return;
    nativeFull = false;
    if (!expanded) return;
    if (walkActive) viewer?.exitWalk();
    setExpanded(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !node.isConnected) return;
    if (walkActive && !viewer?.walk.locked) {
      viewer?.exitWalk();
      stage3d.focus({ preventScroll: true });
      return;
    }
    if (expanded) {
      setExpanded(false);
      expandBtn.focus();
    }
  });

  // ── Controles ──
  node.addEventListener('click', (e) => {
    const spawnBtn = e.target.closest('[data-walk-spawn]');
    if (spawnBtn && node.contains(spawnBtn)) {
      viewer?.walkTeleport(spawnBtn.dataset.walkSpawn);
      setPlaces(false);
      stage3d.focus({ preventScroll: true });
      return;
    }
    const btn = e.target.closest('[data-action]');
    if (!btn || !node.contains(btn)) return;
    switch (btn.dataset.action) {
      case 'plan-zoom-in':
        plan.zoomBy(1.5);
        break;
      case 'plan-zoom-out':
        plan.zoomBy(1 / 1.5);
        break;
      case 'plan-reset':
        plan.reset();
        announce('Vista del plano restablecida.');
        break;
      case 'plan-house':
        plan.focusHouse();
        announce('Planta baja de la casa: muros cortados a 1.20 m, puertas, muebles y espacios.');
        break;
      case 'cam-top':
        viewer?.cameraPreset('top');
        break;
      case 'plan-enter': {
        if (!viewer) break;
        // la planta aislada en el panel decide cuál se muestra; si no, la planta baja
        const level = viewer.state.floor === 'pa' ? 'pa' : 'pb';
        if (viewer.enterPlan(level)) stage3d.focus({ preventScroll: true });
        break;
      }
      case 'plan-selection':
        if (viewer && selectedInfo?.planLevel && viewer.enterPlan(selectedInfo.planLevel)) stage3d.focus({ preventScroll: true });
        break;
      case 'plan-exit':
        viewer?.exitPlan();
        stage3d.focus({ preventScroll: true });
        break;
      case 'walk-enter':
        // con el dedo el recorrido va siempre a pantalla completa: así no compite con la página
        if (touch) setExpanded(true, { auto: !expanded });
        setPanelOpen(false);
        startWalk();
        break;
      case 'walk-places':
        setPlaces(walkPlaces.hidden);
        break;
      case 'walk-crouch':
        viewer?.walkCrouch();
        break;
      case 'panel-toggle':
        setPanelOpen(!viewerEl.classList.contains('is-panel-open'));
        break;
      case 'walk-exit':
        viewer?.exitWalk();
        stage3d.focus({ preventScroll: true });
        break;
      case 'walk-interact':
        viewer?.walkInteract();
        stage3d.focus({ preventScroll: true });
        break;
      case 'cam-iso':
        viewer?.cameraPreset('iso');
        break;
      case 'cam-reset':
        viewer?.cameraPreset('default');
        announce('Cámara restablecida.');
        break;
      case 'zoom-in':
        viewer?.zoom(0.72);
        break;
      case 'zoom-out':
        viewer?.zoom(1 / 0.72);
        break;
      case 'rotate-left':
        viewer?.rotate(-30);
        break;
      case 'rotate-right':
        viewer?.rotate(30);
        break;
      case 'clear-selection':
        viewer?.clearSelection();
        stage3d.focus({ preventScroll: true });
        break;
      case 'show-all-layers':
        viewer?.showAllLayers();
        announce('Todas las capas están visibles.');
        break;
      case 'reset-model':
        viewer?.resetModel();
        announce('Modelo restablecido: casa ensamblada, todas las capas visibles y encuadre inicial.');
        break;
      case 'expand':
        setExpanded(!expanded);
        break;
      case 'sun-play': {
        if (!viewer) break;
        const on = !viewer.sun.playing;
        viewer.playSun(on);
        announce(on ? (prefersReducedMotion() ? 'Recorrido del sol en marcha, de hora en hora.' : 'Recorrido del sol en marcha.') : 'Recorrido del sol en pausa.');
        break;
      }
      case 'sheet': {
        const body = node.querySelector(`#${btn.getAttribute('aria-controls')}`);
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        body.dataset.collapsed = String(!open);
        break;
      }
    }
  });

  node.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('input[data-plan-layer]')) plan.setLayer(t.dataset.planLayer, t.checked);
    else if (t.matches('input[data-overlay]')) viewer?.setOverlay(t.dataset.overlay, t.checked);
    else if (t.matches('input[data-layer]')) viewer?.setLayer(t.dataset.layer, t.checked);
    else if (t.matches('input[data-lamps]')) {
      viewer?.setLamps(t.checked);
      announce(t.checked ? 'Lámparas interiores encendidas.' : 'Lámparas interiores apagadas.');
    }
    else if (t.matches(`input[name="${floorName}"]`)) viewer?.setFloor(t.value);
    else if (t.matches(`input[name="${planLevelName}"]`)) viewer?.setPlanLevel(t.value);
    else if (t.matches(`input[name="${seasonName}"]`)) {
      setSunFromUI({ season: t.value });
      const times = sunTimes(geo, t.value);
      announce(`${seasonInfo(t.value).long}: el sol sale a las ${formatClock(times.sunrise)} y se pone a las ${formatClock(times.sunset)}.`);
    }
  });

  range.addEventListener('input', () => {
    const pct = Number(range.value);
    range.style.setProperty('--val', `${pct}%`);
    explodeOut.textContent = `${pct} %`;
    viewer?.setExplode(pct / 100);
  });

  // Teclado sobre el visor 3D (solo cuando el foco está en el propio visor)
  stage3d.addEventListener('keydown', (e) => {
    if (!viewer || viewer.walk.active || e.target !== stage3d || e.altKey || e.ctrlKey || e.metaKey) return;
    let handled = true;
    if (viewer.plan.active) {
      switch (e.key) {
        case 'ArrowLeft':
          viewer.pan(-0.12, 0);
          break;
        case 'ArrowRight':
          viewer.pan(0.12, 0);
          break;
        case 'ArrowUp':
          viewer.pan(0, 0.12);
          break;
        case 'ArrowDown':
          viewer.pan(0, -0.12);
          break;
        case '+':
        case '=':
          viewer.zoom(0.8);
          break;
        case '-':
        case '_':
          viewer.zoom(1.25);
          break;
        case '0':
        case 'Home':
          viewer.fitPlan();
          break;
        case 'Escape':
          if (viewer.hasSelection()) viewer.clearSelection();
          else viewer.exitPlan();
          e.stopPropagation();
          break;
        default:
          handled = false;
      }
      if (handled) e.preventDefault();
      return;
    }
    switch (e.key) {
      case 'ArrowLeft':
        viewer.rotate(-15);
        break;
      case 'ArrowRight':
        viewer.rotate(15);
        break;
      case 'ArrowUp':
        viewer.tilt(8);
        break;
      case 'ArrowDown':
        viewer.tilt(-8);
        break;
      case '+':
      case '=':
        viewer.zoom(0.8);
        break;
      case '-':
      case '_':
        viewer.zoom(1.25);
        break;
      case '0':
      case 'Home':
        viewer.cameraPreset('default');
        break;
      case 'Escape':
        if (viewer.hasSelection()) {
          viewer.clearSelection();
          e.stopPropagation();
        } else handled = false;
        break;
      default:
        handled = false;
    }
    if (handled) e.preventDefault();
  });

  // La pista se desvanece con la primera interacción
  stage3d.addEventListener('pointerdown', () => window.setTimeout(() => hint.classList.add('is-faded'), 1800), { once: true });

  if (isCoarsePointer()) setTouch(true);
  compactQuery.addEventListener?.('change', () => setPanelOpen(false));

  return {
    node,
    enter(route) {
      active = true;
      show(route.tab);
      // un enlace directo a una vista 3D muestra el visor completo desde el inicio
      if (route.tab !== 'plano') requestAnimationFrame(() => revealStage(false));
    },
    update(route) {
      const changed = route.tab !== tab;
      show(route.tab);
      if (changed) {
        revealStage(true);
        announce(`Vista: ${projectViews.find((v) => v.id === route.tab)?.name ?? ''}.`);
      }
    },
    leave() {
      active = false;
      window.clearTimeout(walkWait);
      setExpanded(false);
      syncViewer();
      // los celulares tienen poca memoria gráfica: al salir del proyecto se libera el modelo
      // (cámara, capas y sol quedan guardados en la sesión y vuelven al entrar)
      if (viewer && isCoarsePointer()) {
        showSelection(null);
        viewer.dispose();
        viewer = null;
        loading = null;
        status.classList.remove('is-done');
      }
    },
  };
}
