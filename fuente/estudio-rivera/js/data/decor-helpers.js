// Biblioteca compartida de mobiliario arquitectónico, decoración y luminarias emisivas.
// Sin dependencias de Three.js: la misma geometría alimenta los planos SVG y el visor 3D.
// Coordenadas del proyecto (metros): caja = [x0, x1, n0, n1, z0, z1].

export const rect = (x0, x1, n0, n1) => [[x0, n0], [x1, n0], [x1, n1], [x0, n1]];

/** Listones repetidos a lo largo de N (pérgolas). */
export function slats({ x, n, count, width, z }) {
  const step = (n[1] - n[0] - width) / Math.max(count - 1, 1);
  return Array.from({ length: count }, (_, i) => {
    const n0 = n[0] + i * step;
    return [x[0], x[1], n0, n0 + width, z[0], z[1]];
  });
}

/** Silla de comedor o escritorio; back: 'n' | 's' | 'e' | 'w'. */
export function chair(cx, cn, floor, back) {
  const s = 0.21;
  const seat = floor + 0.43;
  const boxes = [[cx - s, cx + s, cn - s, cn + s, seat, seat + 0.04]];
  if (back === 'w') boxes.push([cx - s, cx - s + 0.035, cn - s, cn + s, seat + 0.04, seat + 0.42]);
  else if (back === 'e') boxes.push([cx + s - 0.035, cx + s, cn - s, cn + s, seat + 0.04, seat + 0.42]);
  else if (back === 's') boxes.push([cx - s, cx + s, cn - s, cn - s + 0.035, seat + 0.04, seat + 0.42]);
  else boxes.push([cx - s, cx + s, cn + s - 0.035, cn + s, seat + 0.04, seat + 0.42]);
  for (const dx of [-s + 0.02, s - 0.05]) {
    for (const dn of [-s + 0.02, s - 0.05]) {
      boxes.push([cx + dx, cx + dx + 0.03, cn + dn, cn + dn + 0.03, floor, seat]);
    }
  }
  return boxes;
}

/** Sillón individual (facing: dirección hacia la que mira quien se sienta: 'n'|'s'|'e'|'w'). */
export function armchair({ cx, cn, floor, facing = 'n', w = 0.78, d = 0.78, fabric = 'telaOscura', frame = 'madera' }) {
  const hw = w / 2;
  const hd = d / 2;
  const x0 = cx - hw, x1 = cx + hw;
  const n0 = cn - hd, n1 = cn + hd;
  const legBoxes = [
    [x0 + 0.04, x0 + 0.09, n0 + 0.04, n0 + 0.09, floor, floor + 0.16],
    [x1 - 0.09, x1 - 0.04, n0 + 0.04, n0 + 0.09, floor, floor + 0.16],
    [x0 + 0.04, x0 + 0.09, n1 - 0.09, n1 - 0.04, floor, floor + 0.16],
    [x1 - 0.09, x1 - 0.04, n1 - 0.09, n1 - 0.04, floor, floor + 0.16],
  ];
  const seatBoxes = [[x0, x1, n0, n1, floor + 0.16, floor + 0.43]];
  if (facing === 'n') {
    seatBoxes.push([x0, x1, n0, n0 + 0.17, floor + 0.43, floor + 0.84]);
    seatBoxes.push([x0, x0 + 0.12, n0 + 0.17, n1 - 0.04, floor + 0.43, floor + 0.62]);
    seatBoxes.push([x1 - 0.12, x1, n0 + 0.17, n1 - 0.04, floor + 0.43, floor + 0.62]);
  } else if (facing === 's') {
    seatBoxes.push([x0, x1, n1 - 0.17, n1, floor + 0.43, floor + 0.84]);
    seatBoxes.push([x0, x0 + 0.12, n0 + 0.04, n1 - 0.17, floor + 0.43, floor + 0.62]);
    seatBoxes.push([x1 - 0.12, x1, n0 + 0.04, n1 - 0.17, floor + 0.43, floor + 0.62]);
  } else if (facing === 'e') {
    seatBoxes.push([x0, x0 + 0.17, n0, n1, floor + 0.43, floor + 0.84]);
    seatBoxes.push([x0 + 0.17, x1 - 0.04, n0, n0 + 0.12, floor + 0.43, floor + 0.62]);
    seatBoxes.push([x0 + 0.17, x1 - 0.04, n1 - 0.12, n1, floor + 0.43, floor + 0.62]);
  } else {
    seatBoxes.push([x1 - 0.17, x1, n0, n1, floor + 0.43, floor + 0.84]);
    seatBoxes.push([x0 + 0.04, x1 - 0.17, n0, n0 + 0.12, floor + 0.43, floor + 0.62]);
    seatBoxes.push([x0 + 0.04, x1 - 0.17, n1 - 0.12, n1, floor + 0.43, floor + 0.62]);
  }
  return [
    { material: frame, boxes: legBoxes },
    { material: fabric, boxes: seatBoxes },
  ];
}

/** Mueble de exterior tipo sillón lounge de madera y lino (terraza / balcón). */
export function outdoorLounge({ cx, cn, floor, facing = 'n', wood = 'madera', fabric = 'tela' }) {
  return armchair({ cx, cn, floor, facing, w: 0.74, d: 0.76, fabric, frame: wood });
}

/** Credenza / consola arquitectónica con patas delgadas y cubierta. */
export function consoleTable({ x, n, floor, h = 0.78, wood = 'madera', topMat = 'piedra' }) {
  const [x0, x1] = x;
  const [n0, n1] = n;
  const bodyZ0 = floor + 0.24;
  const bodyZ1 = floor + h - 0.03;
  return [
    {
      material: 'perfileria',
      boxes: [
        [x0 + 0.04, x0 + 0.075, n0 + 0.04, n0 + 0.075, floor, bodyZ0],
        [x1 - 0.075, x1 - 0.04, n0 + 0.04, n0 + 0.075, floor, bodyZ0],
        [x0 + 0.04, x0 + 0.075, n1 - 0.075, n1 - 0.04, floor, bodyZ0],
        [x1 - 0.075, x1 - 0.04, n1 - 0.075, n1 - 0.04, floor, bodyZ0],
      ],
    },
    { material: wood, boxes: [[x0, x1, n0, n1, bodyZ0, bodyZ1]] },
    { material: topMat, boxes: [[x0 - 0.01, x1 + 0.01, n0 - 0.01, n1 + 0.01, bodyZ1, floor + h]] },
  ];
}

/** Librero modular con fondo y libros decorativos repartidos en repisas. */
export function shelving({ x, n, z, backSide = 'w', bays = 3, shelves = 5, t = 0.035, wood = 'madera' }) {
  const boxes = [];
  if (backSide === 'w') boxes.push([x[0], x[0] + 0.02, n[0], n[1], z[0], z[1]]);
  else if (backSide === 'e') boxes.push([x[1] - 0.02, x[1], n[0], n[1], z[0], z[1]]);
  else if (backSide === 's') boxes.push([x[0], x[1], n[0], n[0] + 0.02, z[0], z[1]]);
  else boxes.push([x[0], x[1], n[1] - 0.02, n[1], z[0], z[1]]);

  const alongN = n[1] - n[0] >= x[1] - x[0];
  for (let i = 0; i <= bays; i++) {
    if (alongN) {
      const nn = n[0] + ((n[1] - n[0] - t) * i) / bays;
      boxes.push([x[0], x[1], nn, nn + t, z[0], z[1]]);
    } else {
      const xx = x[0] + ((x[1] - x[0] - t) * i) / bays;
      boxes.push([xx, xx + t, n[0], n[1], z[0], z[1]]);
    }
  }
  const books = [];
  for (let j = 0; j <= shelves; j++) {
    const zz = z[0] + ((z[1] - z[0] - t) * j) / shelves;
    boxes.push([x[0], x[1], n[0], n[1], zz, zz + t]);
    // Pequeños bloques de libros y objetos cerámicos en repisas intermedias
    if (j >= 1 && j < shelves) {
      const bh = Math.min(0.24, (z[1] - z[0]) / shelves - 0.09);
      for (let i = 0; i < bays; i++) {
        if ((i + j) % 2 !== 0) continue;
        if (alongN) {
          const span = (n[1] - n[0]) / bays;
          const nb = n[0] + i * span + 0.1;
          const nw = Math.min(0.32, span - 0.24);
          if (nw > 0.08) books.push([x[0] + 0.05, x[1] - 0.05, nb, nb + nw, zz + t, zz + t + bh]);
        } else {
          const span = (x[1] - x[0]) / bays;
          const xb = x[0] + i * span + 0.1;
          const xw = Math.min(0.32, span - 0.24);
          if (xw > 0.08) books.push([xb, xb + xw, n[0] + 0.05, n[1] - 0.05, zz + t, zz + t + bh]);
        }
      }
    }
  }
  const out = [{ material: wood, boxes }];
  if (books.length) out.push({ material: 'tela', boxes: books });
  return out;
}

/** Maceta arquitectónica con planta escultórica de interior o terraza. */
export function pottedPlant({ cx, cn, floor, r = 0.21, h = 1.05, potMat = 'terracotaMaceta', foliageMat = 'follajeOscuro' }) {
  const potH = Math.min(0.42, h * 0.42);
  const topZ = floor + h;
  const midZ = floor + potH + (h - potH) * 0.45;
  return [
    {
      material: potMat,
      boxes: [
        [cx - r, cx + r, cn - r, cn + r, floor, floor + potH],
        [cx - r - 0.02, cx + r + 0.02, cn - r - 0.02, cn + r + 0.02, floor + potH - 0.04, floor + potH + 0.01],
      ],
    },
    {
      material: 'tronco',
      boxes: [[cx - 0.03, cx + 0.03, cn - 0.03, cn + 0.03, floor + potH, midZ + 0.08]],
    },
    {
      material: foliageMat,
      boxes: [
        [cx - r * 1.15, cx + r * 1.15, cn - r * 1.15, cn + r * 1.15, floor + potH + 0.08, midZ + 0.16],
        [cx - r * 0.85, cx + r * 0.85, cn - r * 0.85, cn + r * 0.85, midZ + 0.08, topZ - 0.08],
        [cx - r * 0.48, cx + r * 0.48, cn - r * 0.48, cn + r * 0.48, topZ - 0.12, topZ],
      ],
    },
  ];
}

/** Cuadro arquitectónico enmarcado sobre muro (eje 'x' = muro corre en X, 'n' = muro corre en N). */
export function wallArt({ wallAxis, pos, outDir, span, z, frameMat = 'perfileria', canvasMat = 'arteArena' }) {
  const d0 = outDir > 0 ? pos : pos - 0.035;
  const d1 = outDir > 0 ? pos + 0.035 : pos;
  const cd0 = outDir > 0 ? pos + 0.015 : pos - 0.038;
  const cd1 = outDir > 0 ? pos + 0.038 : pos - 0.015;
  const f = 0.04;
  const [s0, s1] = span;
  const [z0, z1] = z;
  const B = (a0, a1, b0, b1, c0, c1) => (wallAxis === 'x' ? [a0, a1, b0, b1, c0, c1] : [b0, b1, a0, a1, c0, c1]);
  return [
    {
      material: frameMat,
      boxes: [
        B(s0, s1, d0, d1, z0, z0 + f),
        B(s0, s1, d0, d1, z1 - f, z1),
        B(s0, s0 + f, d0, d1, z0 + f, z1 - f),
        B(s1 - f, s1, d0, d1, z0 + f, z1 - f),
      ],
    },
    {
      material: canvasMat,
      boxes: [B(s0 + f, s1 - f, cd0, cd1, z0 + f, z1 - f)],
    },
  ];
}

/** Espejo arquitectónico con marco negro mate y superficie reflectante real en 3D. */
export function wallMirror({ wallAxis, pos, outDir, span, z }) {
  const res = wallArt({ wallAxis, pos, outDir, span, z, frameMat: 'perfileria', canvasMat: 'espejo' });
  res[1].mirror = { wallAxis, pos, outDir, span: [span[0] + 0.04, span[1] - 0.04], z: [z[0] + 0.04, z[1] - 0.04] };
  return res;
}

// ── Luminarias arquitectónicas (devuelven { part, light } con posición 3D exacta del foco) ──

/** Lámpara colgante lineal sobre comedor o isla de cocina. */
export function pendantLinear({
  id, name, level, cx, cn, ceiling, drop = 1.0, len = 1.6, along = 'n',
  intensity = 2.6, distance = 7.8, color = '#ffd296',
}) {
  const barZ = ceiling - drop;
  const hl = len / 2;
  const rodOff = Math.max(0.25, hl - 0.24);
  const w = 0.045;
  const frameBoxes = [];
  const glowBoxes = [];
  if (along === 'n') {
    frameBoxes.push(
      [cx - 0.05, cx + 0.05, cn - hl * 0.72, cn + hl * 0.72, ceiling - 0.035, ceiling],
      [cx - 0.01, cx + 0.01, cn - rodOff - 0.01, cn - rodOff + 0.01, barZ + 0.06, ceiling - 0.035],
      [cx - 0.01, cx + 0.01, cn + rodOff - 0.01, cn + rodOff + 0.01, barZ + 0.06, ceiling - 0.035],
      [cx - w, cx + w, cn - hl, cn + hl, barZ + 0.02, barZ + 0.075]
    );
    glowBoxes.push([cx - w * 0.78, cx + w * 0.78, cn - hl + 0.04, cn + hl - 0.04, barZ, barZ + 0.022]);
  } else {
    frameBoxes.push(
      [cx - hl * 0.72, cx + hl * 0.72, cn - 0.05, cn + 0.05, ceiling - 0.035, ceiling],
      [cx - rodOff - 0.01, cx - rodOff + 0.01, cn - 0.01, cn + 0.01, barZ + 0.06, ceiling - 0.035],
      [cx + rodOff - 0.01, cx + rodOff + 0.01, cn - 0.01, cn + 0.01, barZ + 0.06, ceiling - 0.035],
      [cx - hl, cx + hl, cn - w, cn + w, barZ + 0.02, barZ + 0.075]
    );
    glowBoxes.push([cx - hl + 0.04, cx + hl - 0.04, cn - w * 0.78, cn + w * 0.78, barZ, barZ + 0.022]);
  }
  return {
    part: {
      id, name, level, layer: 'iluminacion', overhead: true, explode: `${level}-env`,
      meshes: [
        { material: 'perfileria', boxes: frameBoxes },
        { material: 'luzCalida', boxes: glowBoxes },
      ],
    },
    light: { id: `${id}-luz`, level, pos: [cx, cn, barZ - 0.12], intensity, distance, decay: 1.55, color },
  };
}

/** Lámpara colgante de pantalla/domo para estancias, vestíbulos y estudios. */
export function pendantDome({
  id, name, level, cx, cn, ceiling, drop = 0.62, r = 0.24, shadeMat = 'laton',
  intensity = 2.5, distance = 8.0, color = '#ffd399',
}) {
  const z = ceiling - drop;
  return {
    part: {
      id, name, level, layer: 'iluminacion', overhead: true, explode: `${level}-env`,
      meshes: [
        {
          material: 'perfileria',
          boxes: [
            [cx - 0.06, cx + 0.06, cn - 0.06, cn + 0.06, ceiling - 0.035, ceiling],
            [cx - 0.012, cx + 0.012, cn - 0.012, cn + 0.012, z + 0.16, ceiling - 0.035],
          ],
        },
        {
          material: shadeMat,
          boxes: [
            [cx - r * 0.55, cx + r * 0.55, cn - r * 0.55, cn + r * 0.55, z + 0.11, z + 0.17],
            [cx - r, cx + r, cn - r, cn + r, z + 0.03, z + 0.11],
          ],
        },
        {
          material: 'luzCalida',
          boxes: [[cx - r * 0.62, cx + r * 0.62, cn - r * 0.62, cn + r * 0.62, z - 0.02, z + 0.04]],
        },
      ],
    },
    light: { id: `${id}-luz`, level, pos: [cx, cn, z - 0.14], intensity, distance, decay: 1.55, color },
  };
}

/** Lámpara de pie escultórica con base pesada, fuste de latón/acero y pantalla cálida. */
export function floorLamp({
  id, name, level, cx, cn, floor, h = 1.62, stemMat = 'laton',
  intensity = 2.0, distance = 6.5, color = '#ffce8a',
}) {
  const shadeZ0 = floor + h - 0.34;
  const shadeZ1 = floor + h;
  const sr = 0.19;
  return {
    part: {
      id, name, level, layer: 'iluminacion', explode: `${level}-base`,
      meshes: [
        { material: 'perfileria', boxes: [[cx - 0.16, cx + 0.16, cn - 0.16, cn + 0.16, floor, floor + 0.035]] },
        { material: stemMat, boxes: [[cx - 0.018, cx + 0.018, cn - 0.018, cn + 0.018, floor + 0.035, shadeZ0 + 0.06]] },
        { material: 'pantallaLuz', boxes: [[cx - sr, cx + sr, cn - sr, cn + sr, shadeZ0, shadeZ1]] },
        { material: 'luzCalida', boxes: [[cx - 0.07, cx + 0.07, cn - 0.07, cn + 0.07, shadeZ0 + 0.04, shadeZ0 + 0.18]] },
      ],
    },
    light: { id: `${id}-luz`, level, pos: [cx, cn, (shadeZ0 + shadeZ1) / 2], intensity, distance, decay: 1.6, color },
  };
}

/** Lámpara de mesa / buró / escritorio. */
export function tableLamp({
  id, name, level, cx, cn, baseZ, h = 0.42, baseMat = 'laton',
  intensity = 1.3, distance = 4.8, color = '#ffca82',
}) {
  const shadeZ0 = baseZ + h * 0.44;
  const shadeZ1 = baseZ + h;
  const sr = 0.125;
  return {
    part: {
      id, name, level, layer: 'iluminacion', explode: `${level}-base`,
      meshes: [
        {
          material: baseMat,
          boxes: [
            [cx - 0.08, cx + 0.08, cn - 0.08, cn + 0.08, baseZ, baseZ + 0.04],
            [cx - 0.025, cx + 0.025, cn - 0.025, cn + 0.025, baseZ + 0.04, shadeZ0 + 0.03],
          ],
        },
        { material: 'pantallaLuz', boxes: [[cx - sr, cx + sr, cn - sr, cn + sr, shadeZ0, shadeZ1]] },
        { material: 'luzCalida', boxes: [[cx - 0.05, cx + 0.05, cn - 0.05, cn + 0.05, shadeZ0 + 0.03, shadeZ0 + 0.13]] },
      ],
    },
    light: { id: `${id}-luz`, level, pos: [cx, cn, (shadeZ0 + shadeZ1) / 2 + 0.06], intensity, distance, decay: 1.65, color },
  };
}

/** Arbotante / aplique arquitectónico de muro (baños, pasillos, accesos, terrazas). */
export function wallSconce({
  id, name, level, wallAxis, pos, outDir, alongPos, z, len = 0.42,
  intensity = 1.5, distance = 5.4, color = '#ffd49c',
}) {
  const b0 = outDir > 0 ? pos : pos - 0.05;
  const b1 = outDir > 0 ? pos + 0.05 : pos;
  const g0 = outDir > 0 ? pos + 0.05 : pos - 0.095;
  const g1 = outDir > 0 ? pos + 0.095 : pos - 0.05;
  const B = (s0, s1, d0, d1, z0, z1) => (wallAxis === 'x' ? [s0, s1, d0, d1, z0, z1] : [d0, d1, s0, s1, z0, z1]);
  const lp = wallAxis === 'x' ? [alongPos, pos + outDir * 0.2, z] : [pos + outDir * 0.2, alongPos, z];
  return {
    part: {
      id, name, level, layer: 'iluminacion', explode: `${level}-env`,
      meshes: [
        { material: 'perfileria', boxes: [B(alongPos - 0.04, alongPos + 0.04, b0, b1, z - len / 2, z + len / 2)] },
        { material: 'luzCalida', boxes: [B(alongPos - 0.032, alongPos + 0.032, g0, g1, z - len / 2 + 0.03, z + len / 2 - 0.03)] },
      ],
    },
    light: { id: `${id}-luz`, level, pos: lp, intensity, distance, decay: 1.6, color },
  };
}

/** Luminaria empotrada de plafón (baños, pasillos, cocinas y galerías). */
export function ceilingDownlight({
  id, name, level, cx, cn, ceiling,
  intensity = 1.85, distance = 6.2, color = '#ffd8a4',
}) {
  return {
    part: {
      id, name, level, layer: 'iluminacion', overhead: true, explode: `${level}-env`,
      meshes: [
        { material: 'perfileria', boxes: [[cx - 0.11, cx + 0.11, cn - 0.11, cn + 0.11, ceiling - 0.03, ceiling]] },
        { material: 'luzCalida', boxes: [[cx - 0.085, cx + 0.085, cn - 0.085, cn + 0.085, ceiling - 0.038, ceiling - 0.01]] },
      ],
    },
    light: { id: `${id}-luz`, level, pos: [cx, cn, ceiling - 0.18], intensity, distance, decay: 1.6, color },
  };
}

/** Separa una lista de luminarias { part, light } en { parts, lights } para añadir al modelo. */
export function collectFixtures(fixtures) {
  return {
    parts: fixtures.map((f) => f.part),
    lights: fixtures.map((f) => f.light),
  };
}
