// Avatar en primera persona ("monito") con cuerpo estilizado y carita feliz.
// Se ubica en la capa 1 de Three.js: la cámara de 1ª persona (capa 0) nunca choca con su propia cabeza,
// mientras que los espejos reales (Reflector) activan la capa 1 para reflejarlo de cuerpo completo.
import * as THREE from 'three';

function smileyHeadTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Piel cálida suave
  ctx.fillStyle = '#f6d6b8';
  ctx.fillRect(0, 0, w, h);

  // Cabello estilizado oscuro en coronilla y nuca (sin cubrir la frente en u = 0.5)
  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, w, h * 0.34);
  // Curva de fleco limpio sobre la cara (centrada en x = w * 0.5)
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.52, w * 0.16, h * 0.28, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f6d6b8';
  ctx.fill();
  // Lados de cabello atrás y costados
  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, h * 0.28, w * 0.28, h * 0.34);
  ctx.fillRect(w * 0.72, h * 0.28, w * 0.28, h * 0.34);

  // Carita feliz centrada exactamente en u = 0.5 (al rotar la esfera +90° en Y mira hacia −Z)
  const cx = w * 0.5;
  const cy = h * 0.54;

  // Mejillas sonrosadas suaves
  ctx.fillStyle = 'rgba(232, 122, 114, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx - 34, cy + 12, 11, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 34, cy + 12, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ojos expresivos con brillo blanco
  ctx.fillStyle = '#1d2128';
  ctx.beginPath();
  ctx.arc(cx - 21, cy - 6, 7.5, 0, Math.PI * 2);
  ctx.arc(cx + 21, cy - 6, 7.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 18.5, cy - 9, 2.5, 0, Math.PI * 2);
  ctx.arc(cx + 23.5, cy - 9, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Cejas amigables
  ctx.strokeStyle = '#2d3138';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx - 21, cy - 12, 11, Math.PI * 1.22, Math.PI * 1.78);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + 21, cy - 12, 11, Math.PI * 1.22, Math.PI * 1.78);
  ctx.stroke();

  // Gran sonrisa feliz
  ctx.strokeStyle = '#1d2128';
  ctx.lineWidth = 5.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy + 4, 23, Math.PI * 0.16, Math.PI * 0.84);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Construye el monito articulado en la capa 1 (solo visible en espejos reales). */
export function createPlayerAvatar() {
  const root = new THREE.Group();
  root.name = 'avatar-monito';
  root.visible = false;

  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const headTex = smileyHeadTexture();
  const matHead = new THREE.MeshStandardMaterial({ map: headTex, roughness: 0.62, metalness: 0.02, emissive: '#3a2e25', emissiveIntensity: 0.14 });
  const matSkin = new THREE.MeshStandardMaterial({ color: '#f6d6b8', roughness: 0.68, emissive: '#3a2e25', emissiveIntensity: 0.12 });
  const matShirt = new THREE.MeshStandardMaterial({ color: '#1a73e8', roughness: 0.58, emissive: '#0c2f63', emissiveIntensity: 0.16 });
  const matCollar = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.75, emissive: '#334155', emissiveIntensity: 0.1 });
  const matPants = new THREE.MeshStandardMaterial({ color: '#2b323c', roughness: 0.8 });
  const matShoes = new THREE.MeshStandardMaterial({ color: '#f1f3f4', roughness: 0.58, emissive: '#334155', emissiveIntensity: 0.1 });

  const disposables = [headTex, matHead, matSkin, matShirt, matCollar, matPants, matShoes];
  const makeMesh = (geo, mat) => {
    disposables.push(geo);
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = false;
    m.receiveShadow = true;
    m.raycast = () => {};
    return m;
  };

  // Cabeza con carita feliz (al rotar +π/2 en Y, u=0.5 apunta exactamente hacia −Z = frente del jugador)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.44, 0);
  const head = makeMesh(new THREE.SphereGeometry(0.155, 24, 18), matHead);
  head.position.set(0, 0.11, 0);
  head.rotation.y = Math.PI / 2;
  headPivot.add(head);
  // Orejitas discretas
  for (const s of [-1, 1]) {
    const ear = makeMesh(new THREE.SphereGeometry(0.032, 10, 8), matSkin);
    ear.position.set(s * 0.15, 0.1, 0);
    headPivot.add(ear);
  }
  bodyRig.add(headPivot);

  // Cuello y torso (suéter azul Google + cuello blanco)
  const neck = makeMesh(new THREE.CylinderGeometry(0.055, 0.062, 0.09, 12), matSkin);
  neck.position.set(0, 1.41, 0);
  bodyRig.add(neck);

  const collar = makeMesh(new THREE.CylinderGeometry(0.088, 0.115, 0.055, 16), matCollar);
  collar.position.set(0, 1.36, 0);
  bodyRig.add(collar);

  const torso = makeMesh(new THREE.CapsuleGeometry(0.155, 0.34, 8, 16), matShirt);
  torso.scale.set(1.12, 1, 0.74);
  torso.position.set(0, 1.09, 0);
  bodyRig.add(torso);

  // Brazos articulados desde los hombros
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.225, 1.31, 0);
    const upper = makeMesh(new THREE.CapsuleGeometry(0.048, 0.38, 6, 12), matShirt);
    upper.position.set(0, -0.22, 0);
    const hand = makeMesh(new THREE.SphereGeometry(0.052, 12, 10), matSkin);
    hand.position.set(0, -0.45, 0);
    pivot.add(upper, hand);
    return pivot;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyRig.add(leftArm, rightArm);

  // Piernas y tenis articulados desde la cadera
  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.092, 0.82, 0);
    const leg = makeMesh(new THREE.CapsuleGeometry(0.06, 0.62, 6, 12), matPants);
    leg.position.set(0, -0.37, 0);
    const shoe = makeMesh(new THREE.BoxGeometry(0.11, 0.09, 0.22), matShoes);
    shoe.position.set(0, -0.76, -0.04);
    pivot.add(leg, shoe);
    return pivot;
  }
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyRig.add(leftLeg, rightLeg);

  // Todo el monito va en capa 1 para verse en espejos pero jamás tapar la cámara de 1ª persona
  root.traverse((o) => o.layers.set(1));

  let waveTime = 0;

  function update({ x, n, footY, yaw, pitch, moving, bobPhase, posture = 'stand', dt = 0.016 }) {
    root.position.set(x, footY, -n);
    root.rotation.y = yaw;
    headPivot.rotation.x = THREE.MathUtils.clamp(pitch * 0.65, -0.55, 0.55);

    if (waveTime > 0) waveTime = Math.max(0, waveTime - dt);

    const stride = moving ? Math.sin(bobPhase) * 0.45 : 0;
    if (posture === 'sit') {
      bodyRig.position.y = -0.36;
      leftLeg.rotation.x = 1.38;
      rightLeg.rotation.x = 1.38;
      leftArm.rotation.x = 0.42;
      rightArm.rotation.x = 0.42;
      leftArm.rotation.z = -0.08;
      rightArm.rotation.z = 0.08;
    } else if (posture === 'lie') {
      bodyRig.position.y = -0.58;
      leftLeg.rotation.x = 1.5;
      rightLeg.rotation.x = 1.5;
      leftArm.rotation.x = 0.2;
      rightArm.rotation.x = 0.2;
      leftArm.rotation.z = -0.08;
      rightArm.rotation.z = 0.08;
    } else if (posture === 'crouch') {
      bodyRig.position.y = -0.44;
      leftLeg.rotation.x = 0.65 + stride * 0.5;
      rightLeg.rotation.x = 0.65 - stride * 0.5;
      leftArm.rotation.x = -stride * 0.6;
      rightArm.rotation.x = stride * 0.6;
      leftArm.rotation.z = -0.08;
      rightArm.rotation.z = 0.08;
    } else {
      bodyRig.position.y = 0;
      leftLeg.rotation.x = stride;
      rightLeg.rotation.x = -stride;
      leftArm.rotation.x = -stride * 0.75;
      rightArm.rotation.x = stride * 0.75;
      leftArm.rotation.z = -0.06;
      rightArm.rotation.z = 0.06;
    }

    // Saludo alegre con el brazo derecho (hacia afuera y arriba) al interactuar frente a un espejo
    if (waveTime > 0) {
      const k = Math.min(1, waveTime / 0.35) * Math.min(1, (2.2 - waveTime) / 0.25 + 0.2);
      rightArm.rotation.z = 2.45 * Math.min(k, 1) + Math.sin(waveTime * 14) * 0.26;
      rightArm.rotation.x = 0.25;
    }
  }

  return {
    group: root,
    update,
    triggerWave() {
      waveTime = 2.2;
    },
    get waving() {
      return waveTime > 0;
    },
    dispose() {
      for (const d of disposables) d.dispose?.();
    },
  };
}
