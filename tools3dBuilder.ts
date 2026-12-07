import * as THREE from 'three';
import type { Herramienta3DId } from '../data/herramientas3d';
import type { MaterialLibrary } from './materials';

export interface Tool3DHandle {
  id: Herramienta3DId;
  root: THREE.Group;
  model: THREE.Group;
  hitbox: THREE.Mesh;
  /** Escala cuando reposa en el compartimento y cuando se levanta al centro. */
  trayScale: number;
  inspectScale: number;
  /** Altura extra sobre el fieltro para que ningún objeto se hunda en la base. */
  trayYOffset: number;
  /** Rotación al reposar en el compartimento (vista cenital). */
  trayRotation: THREE.Euler;
  /** Rotación inicial al levantarse para inspección. */
  inspectRotation: THREE.Euler;
  /** Referencias a subcomponentes animados para el gesto propio de cada herramienta. */
  parts: Record<string, THREE.Object3D | THREE.Light>;
}

function addShadows(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function makeHitbox(id: Herramienta3DId): THREE.Mesh {
  const geo = new THREE.BoxGeometry(1.7, 0.9, 1.48);
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 0.35, 0);
  mesh.userData.toolId = id;
  return mesh;
}

/** 01. Lentes para identificar falacias */
function createLentes(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const makeRim = (x: number) => {
    const group = new THREE.Group();
    group.position.set(x, 0, 0);
    const outer = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.036, 16, 40), mats.darkInk);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.015, 12, 36), mats.brass);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.024, 32), mats.clearGlass);
    lens.rotation.x = Math.PI / 2;
    group.add(outer, inner, lens);
    return { group, lens };
  };

  const left = makeRim(-0.34);
  const right = makeRim(0.34);
  parts.leftLens = left.lens;
  parts.rightLens = right.lens;
  model.add(left.group, right.group);

  // Puente curvo de latón
  const bridgeCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.08, 0.05, 0),
    new THREE.Vector3(0, 0.14, 0.03),
    new THREE.Vector3(0.08, 0.05, 0),
  );
  const bridge = new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 16, 0.025, 10, false), mats.brass);
  model.add(bridge);

  // Bisagras laterales y varillas 3D hacia atrás
  [-1, 1].forEach((side) => {
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.06), mats.brass);
    hinge.position.set(side * 0.63, 0.04, -0.02);
    model.add(hinge);

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.64, 0.04, -0.02),
      new THREE.Vector3(side * 0.65, 0.04, -0.55),
      new THREE.Vector3(side * 0.62, -0.06, -0.82),
    ]);
    const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 20, 0.024, 10, false), mats.darkInk);
    model.add(arm);
  });

  // Aros sutiles de enfoque (se iluminan al activar el gesto)
  const focusRingMat = new THREE.MeshStandardMaterial({
    color: '#2c5a8a',
    emissive: '#3b82f6',
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0,
  });
  const focusLeft = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 10, 32), focusRingMat);
  focusLeft.position.set(-0.34, 0, 0.025);
  const focusRight = focusLeft.clone();
  focusRight.position.set(0.34, 0, 0.025);
  parts.focusLeft = focusLeft;
  parts.focusRight = focusRight;
  model.add(focusLeft, focusRight);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('lentes');
  root.add(hitbox);

  return {
    id: 'lentes',
    root,
    model,
    hitbox,
    trayScale: 0.86,
    inspectScale: 1.65,
    trayYOffset: 0.25,
    trayRotation: new THREE.Euler(-0.46, 0.16, 0),
    inspectRotation: new THREE.Euler(0.12, -0.3, 0),
    parts,
  };
}

/** 02. Lámpara para iluminar supuestos */
function createLampara(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D | THREE.Light> = {};

  // Tanque inferior torneado (LatheGeometry)
  const tankPts = [
    new THREE.Vector2(0, -0.45),
    new THREE.Vector2(0.34, -0.45),
    new THREE.Vector2(0.37, -0.35),
    new THREE.Vector2(0.31, -0.18),
    new THREE.Vector2(0.22, -0.14),
    new THREE.Vector2(0, -0.14),
  ];
  const tank = new THREE.Mesh(new THREE.LatheGeometry(tankPts, 28), mats.crimsonEnamel);
  model.add(tank);

  // Placa de latón frontal y collarín
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.24, 0.07, 24), mats.brass);
  collar.position.y = -0.12;
  model.add(collar);

  const frontBadge = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.04), mats.brass);
  frontBadge.position.set(0, -0.3, 0.34);
  model.add(frontBadge);

  // Globo de vidrio
  const globePts = [
    new THREE.Vector2(0.19, -0.09),
    new THREE.Vector2(0.27, 0.05),
    new THREE.Vector2(0.26, 0.23),
    new THREE.Vector2(0.17, 0.34),
  ];
  const globe = new THREE.Mesh(new THREE.LatheGeometry(globePts, 26), mats.clearGlass);
  globe.renderOrder = 2;
  model.add(globe);

  // Sombrero superior de latón
  const capPts = [
    new THREE.Vector2(0.22, 0.34),
    new THREE.Vector2(0.26, 0.38),
    new THREE.Vector2(0.14, 0.48),
    new THREE.Vector2(0.05, 0.51),
    new THREE.Vector2(0, 0.51),
  ];
  const cap = new THREE.Mesh(new THREE.LatheGeometry(capPts, 24), mats.brass);
  model.add(cap);

  // Varillas laterales protectoras y asa superior
  [-1, 1].forEach((side) => {
    const guardCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.24, -0.11, 0),
      new THREE.Vector3(side * 0.31, 0.12, 0),
      new THREE.Vector3(side * 0.21, 0.36, 0),
    ]);
    const guard = new THREE.Mesh(new THREE.TubeGeometry(guardCurve, 16, 0.018, 8, false), mats.darkInk);
    model.add(guard);
  });

  const bailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.2, 0.38, 0),
    new THREE.Vector3(-0.14, 0.67, 0),
    new THREE.Vector3(0.14, 0.67, 0),
    new THREE.Vector3(0.2, 0.38, 0),
  ]);
  const bail = new THREE.Mesh(new THREE.TubeGeometry(bailCurve, 22, 0.018, 8, false), mats.brassDark);
  model.add(bail);

  // Mecha y flama interior
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.11, 14), mats.brassDark);
  wick.position.y = -0.04;
  model.add(wick);

  const flameMat = new THREE.MeshStandardMaterial({
    color: '#e5d4b0',
    emissive: '#f59e0b',
    emissiveIntensity: 0.15,
    roughness: 0.3,
  });
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 14), flameMat);
  flame.position.y = 0.09;
  parts.flame = flame;
  model.add(flame);

  // Haz de luz cálido (se activa al encender la lámpara)
  const beamMat = new THREE.MeshBasicMaterial({
    color: '#fde68a',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.35, 24, 1, true), beamMat);
  beamCone.position.set(0, -0.58, 0);
  beamCone.rotation.x = Math.PI; // abre hacia abajo cuando se enciende
  beamCone.visible = false;
  parts.beamCone = beamCone;
  model.add(beamCone);

  const lampLight = new THREE.PointLight('#fbbf24', 0, 5.5, 1.8);
  lampLight.position.set(0, 0.12, 0);
  parts.lampLight = lampLight;
  model.add(lampLight);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('lampara');
  root.add(hitbox);

  return {
    id: 'lampara',
    root,
    model,
    hitbox,
    trayScale: 0.8,
    inspectScale: 1.55,
    trayYOffset: 0.34,
    trayRotation: new THREE.Euler(-Math.PI * 0.36, 0.18, 0.12),
    inspectRotation: new THREE.Euler(0.08, -0.25, 0),
    parts,
  };
}

/** 03. Lupa para examinar detalles */
function createLupa(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const lupaArm = new THREE.Group();
  parts.lupaArm = lupaArm;
  model.add(lupaArm);

  // Marco y lente convexa
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.042, 16, 44), mats.darkInk);
  outerRing.position.y = 0.24;
  const brassInner = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 12, 40), mats.brass);
  brassInner.position.y = 0.24;
  const glassLens = new THREE.Mesh(new THREE.SphereGeometry(0.31, 28, 18), mats.clearGlass);
  glassLens.scale.set(1, 1, 0.22);
  glassLens.position.y = 0.24;
  lupaArm.add(outerRing, brassInner, glassLens);

  // Virola de latón y mango torneado de madera
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 18), mats.brass);
  ferrule.position.y = -0.15;
  lupaArm.add(ferrule);

  const handlePts = [
    new THREE.Vector2(0.048, -0.21),
    new THREE.Vector2(0.068, -0.38),
    new THREE.Vector2(0.074, -0.58),
    new THREE.Vector2(0.048, -0.72),
    new THREE.Vector2(0, -0.74),
  ];
  const handle = new THREE.Mesh(new THREE.LatheGeometry(handlePts, 20), mats.walnutWood);
  lupaArm.add(handle);

  // Plaquita del titular (visible solo durante inspección al pasar la lupa)
  const headline = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.56, 0.04), mats.lupaHeadline);
  headline.position.set(0, -0.05, -0.24);
  headline.visible = false;
  parts.headline = headline;
  model.add(headline);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('lupa');
  root.add(hitbox);

  return {
    id: 'lupa',
    root,
    model,
    hitbox,
    trayScale: 0.78,
    inspectScale: 1.5,
    trayYOffset: 0.14,
    trayRotation: new THREE.Euler(-Math.PI / 2, 0, -0.78),
    inspectRotation: new THREE.Euler(0.08, -0.22, -0.25),
    parts,
  };
}

/** 04. Espejo de sesgos propios */
function createEspejo(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const mirrorGroup = new THREE.Group();
  parts.mirrorGroup = mirrorGroup;
  model.add(mirrorGroup);

  // Marco ovalado de latón y tapa trasera sólida
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.042, 16, 44), mats.brass);
  frame.scale.set(0.86, 1.08, 1);
  frame.position.y = 0.24;

  const backPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.036, 36), mats.brassDark);
  backPlate.rotation.x = Math.PI / 2;
  backPlate.scale.set(0.86, 1, 1.08);
  backPlate.position.set(0, 0.24, -0.015);

  // Superficie reflejante real
  const mirrorDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.02, 36), mats.mirrorGlass);
  mirrorDisc.rotation.x = Math.PI / 2;
  mirrorDisc.scale.set(0.86, 1, 1.08);
  mirrorDisc.position.set(0, 0.24, 0.014);

  // Virola y mango
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.1, 18), mats.brass);
  ferrule.position.y = -0.18;

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.068, 0.44, 18), mats.walnutWood);
  handle.position.y = -0.44;

  mirrorGroup.add(frame, backPlate, mirrorDisc, ferrule, handle);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('espejo');
  root.add(hitbox);

  return {
    id: 'espejo',
    root,
    model,
    hitbox,
    trayScale: 0.78,
    inspectScale: 1.55,
    trayYOffset: 0.14,
    trayRotation: new THREE.Euler(-Math.PI / 2, 0, 0.72),
    inspectRotation: new THREE.Euler(0.08, -0.55, 0),
    parts,
  };
}

/** 05. Desarmador de argumentos */
function createDesarmador(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const driver = new THREE.Group();
  parts.driver = driver;
  model.add(driver);

  // Mango estriado carmesí
  const handleCore = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.56, 20), mats.crimsonEnamel);
  handleCore.position.x = -0.42;
  handleCore.rotation.z = Math.PI / 2;
  driver.add(handleCore);

  // Pomo redondeado
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), mats.crimsonEnamel);
  pommel.position.x = -0.7;
  driver.add(pommel);

  // 6 costillas de agarre en el mango
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 10), mats.darkInk);
    rib.rotation.z = Math.PI / 2;
    rib.position.set(-0.42, Math.cos(a) * 0.105, Math.sin(a) * 0.105);
    driver.add(rib);
  }

  // Collarín de latón
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.092, 0.11, 18), mats.brass);
  collar.rotation.z = Math.PI / 2;
  collar.position.x = -0.09;
  driver.add(collar);

  // Vástago de acero y punta plana biselada
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 16), mats.steel);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.27;
  driver.add(shaft);

  const tip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.088), mats.steel);
  tip.position.x = 0.62;
  driver.add(tip);

  // 3 piezas desmontables de argumento (se separan al girar el mango)
  const pieceColors = [mats.lapisAccent, mats.brass, mats.crimsonEnamel];
  [-0.22, 0, 0.22].forEach((offset, idx) => {
    const piece = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.22), pieceColors[idx]);
    piece.position.set(0.12 + offset, -0.34, 0);
    piece.visible = false;
    parts[`piece${idx}`] = piece;
    model.add(piece);
  });

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('desarmador');
  root.add(hitbox);

  return {
    id: 'desarmador',
    root,
    model,
    hitbox,
    trayScale: 0.92,
    inspectScale: 1.55,
    trayYOffset: 0.14,
    trayRotation: new THREE.Euler(-Math.PI / 2, 0, 0.32),
    inspectRotation: new THREE.Euler(0.12, -0.35, 0.12),
    parts,
  };
}

/** 06. Nivel de doble vara (con burbuja visible dentro del tubo) */
function createNivel(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const beamGroup = new THREE.Group();
  parts.beamGroup = beamGroup;
  model.add(beamGroup);

  // Dos tramos laterales de madera clara dejando ventana central abierta arriba y al frente
  [-0.48, 0.48].forEach((x) => {
    const sideBlock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.22), mats.oakLightWood);
    sideBlock.position.x = x;
    beamGroup.add(sideBlock);
  });

  // Base inferior y puente trasero que unen la ventana
  const bottomRail = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.07, 0.22), mats.oakLightWood);
  bottomRail.position.y = -0.095;
  beamGroup.add(bottomRail);

  const backRail = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.04), mats.walnutWood);
  backRail.position.set(0, 0.01, -0.09);
  beamGroup.add(backRail);

  // Remates de nogal oscuro en ambos extremos + remaches de latón
  [-0.72, 0.72].forEach((x) => {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.27, 0.23), mats.walnutWood);
    cap.position.x = x;
    beamGroup.add(cap);
  });
  [-0.48, 0.48].forEach((x) => {
    const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.24, 12), mats.brass);
    rivet.rotation.x = Math.PI / 2;
    rivet.position.x = x;
    beamGroup.add(rivet);
  });

  // Tubo de vidrio translúcido con líquido verde salvia
  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.5, 22), mats.sageLiquid);
  vial.rotation.z = Math.PI / 2;
  vial.position.set(0, 0.04, 0.02);
  vial.renderOrder = 2;
  beamGroup.add(vial);

  // Marcas de calibración negras sobre el tubo
  [-0.085, 0.085].forEach((x) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.008, 8, 24), mats.darkInk);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(x, 0.04, 0.02);
    beamGroup.add(ring);
  });

  // BURBUJA VISIBLE dentro del tubo con aro de contraste
  const bubbleGroup = new THREE.Group();
  bubbleGroup.position.set(0, 0.052, 0.02);
  const bubbleCore = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 14), mats.bubbleWhite);
  bubbleCore.scale.set(1.5, 0.9, 0.9);
  const bubbleOutline = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 8, 22), mats.darkInk);
  bubbleOutline.scale.set(1.42, 0.88, 1);
  bubbleGroup.add(bubbleCore, bubbleOutline);
  parts.bubble = bubbleGroup;
  beamGroup.add(bubbleGroup);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('nivel');
  root.add(hitbox);

  return {
    id: 'nivel',
    root,
    model,
    hitbox,
    trayScale: 0.92,
    inspectScale: 1.55,
    trayYOffset: 0.14,
    trayRotation: new THREE.Euler(-Math.PI * 0.42, 0, 0),
    inspectRotation: new THREE.Euler(0.18, -0.2, 0),
    parts,
  };
}

/** 07. Carrete para seguir el hilo hasta la fuente (hilo enrollado real) */
function createCarrete(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const spool = new THREE.Group();
  parts.spool = spool;
  model.add(spool);

  // Tapas superior e inferior de madera torneada
  const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.08, 30), mats.oakLightWood);
  topFlange.position.y = 0.3;
  const botFlange = topFlange.clone();
  botFlange.position.y = -0.3;
  spool.add(topFlange, botFlange);

  // Orificio central oscuro
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.7, 20), mats.darkInk);
  spool.add(bore);

  // Hilo enrollado visible en capas reales (anillos apretados alrededor del núcleo)
  const coreThread = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.52, 26), mats.threadCrimson);
  spool.add(coreThread);

  for (let i = 0; i < 11; i++) {
    const y = -0.23 + i * 0.046;
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.025, 10, 32), mats.threadCrimson);
    coil.rotation.x = Math.PI / 2;
    coil.position.y = y;
    spool.add(coil);
  }

  // Hilo suelto que sale del carrete (se extiende al jalarlo)
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.24, -0.1, 0),
    new THREE.Vector3(0.44, -0.18, 0.14),
    new THREE.Vector3(0.56, -0.28, -0.08),
    new THREE.Vector3(0.72, -0.26, 0.12),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 26, 0.017, 8, false), mats.threadCrimson);
  parts.threadTail = tail;
  model.add(tail);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('carrete');
  root.add(hitbox);

  return {
    id: 'carrete',
    root,
    model,
    hitbox,
    trayScale: 0.88,
    inspectScale: 1.55,
    trayYOffset: 0.28,
    trayRotation: new THREE.Euler(-Math.PI * 0.34, 0.2, 0.12),
    inspectRotation: new THREE.Euler(0.22, -0.35, 0),
    parts,
  };
}

/** 08. Llave para abrir otras explicaciones (acabado latón real) */
function createLlave(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const keyGroup = new THREE.Group();
  parts.keyGroup = keyGroup;
  model.add(keyGroup);

  // Cabeza trilobulada de latón
  const mainBow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.036, 14, 34), mats.brass);
  mainBow.position.set(-0.46, 0, 0);
  const topLobe = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.026, 12, 24), mats.brass);
  topLobe.position.set(-0.52, 0.15, 0);
  const botLobe = topLobe.clone();
  botLobe.position.set(-0.52, -0.15, 0);
  keyGroup.add(mainBow, topLobe, botLobe);

  // Collarín ornamental
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.09, 18), mats.brassDark);
  collar.rotation.z = Math.PI / 2;
  collar.position.set(-0.24, 0, 0);
  keyGroup.add(collar);

  // Caña cilíndrica de latón
  const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 18), mats.brass);
  shank.rotation.z = Math.PI / 2;
  shank.position.set(0.14, 0, 0);
  keyGroup.add(shank);

  const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 12), mats.brass);
  tipCap.position.set(0.5, 0, 0);
  keyGroup.add(tipCap);

  // Paletón con dientes escalonados (ExtrudeGeometry)
  const teethShape = new THREE.Shape();
  teethShape.moveTo(0, 0);
  teethShape.lineTo(0.26, 0);
  teethShape.lineTo(0.26, -0.19);
  teethShape.lineTo(0.19, -0.19);
  teethShape.lineTo(0.19, -0.11);
  teethShape.lineTo(0.13, -0.11);
  teethShape.lineTo(0.13, -0.17);
  teethShape.lineTo(0.06, -0.17);
  teethShape.lineTo(0.06, -0.09);
  teethShape.lineTo(0, -0.09);
  teethShape.closePath();

  const teethGeo = new THREE.ExtrudeGeometry(teethShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  teethGeo.center();
  const teethMesh = new THREE.Mesh(teethGeo, mats.brass);
  teethMesh.position.set(0.32, -0.11, 0);
  keyGroup.add(teethMesh);

  // Dos puertecitas explicativas que se abren al girar la llave
  const doorsGroup = new THREE.Group();
  doorsGroup.position.set(0, -0.25, -0.24);
  doorsGroup.visible = false;
  parts.doorsGroup = doorsGroup;

  const doorLeftPivot = new THREE.Group();
  doorLeftPivot.position.set(-0.34, 0, 0);
  const doorLeftMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.04), mats.lapisAccent);
  doorLeftMesh.position.x = 0.16;
  doorLeftPivot.add(doorLeftMesh);
  parts.doorLeft = doorLeftPivot;

  const doorRightPivot = new THREE.Group();
  doorRightPivot.position.set(0.34, 0, 0);
  const doorRightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.04), mats.crimsonEnamel);
  doorRightMesh.position.x = -0.16;
  doorRightPivot.add(doorRightMesh);
  parts.doorRight = doorRightPivot;

  doorsGroup.add(doorLeftPivot, doorRightPivot);
  model.add(doorsGroup);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('llave');
  root.add(hitbox);

  return {
    id: 'llave',
    root,
    model,
    hitbox,
    trayScale: 0.92,
    inspectScale: 1.55,
    trayYOffset: 0.11,
    trayRotation: new THREE.Euler(-Math.PI / 2, 0, 0.38),
    inspectRotation: new THREE.Euler(0.16, -0.3, 0.12),
    parts,
  };
}

/** 09. Reloj de arena para aplazar el juicio */
function createReloj(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const pivot = new THREE.Group();
  parts.pivot = pivot;
  model.add(pivot);

  // Tapas de madera superior e inferior
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.075, 28), mats.walnutWood);
  topCap.position.y = 0.44;
  const botCap = topCap.clone();
  botCap.position.y = -0.44;
  pivot.add(topCap, botCap);

  // 3 columnas de latón
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.84, 12), mats.brass);
    pillar.position.set(Math.cos(a) * 0.26, 0, Math.sin(a) * 0.26);
    pivot.add(pillar);
  }

  // Ampolla de vidrio doble (LatheGeometry)
  const glassPts = [
    new THREE.Vector2(0.22, -0.4),
    new THREE.Vector2(0.22, -0.24),
    new THREE.Vector2(0.09, -0.07),
    new THREE.Vector2(0.032, 0),
    new THREE.Vector2(0.09, 0.07),
    new THREE.Vector2(0.22, 0.24),
    new THREE.Vector2(0.22, 0.4),
  ];
  const bulb = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 28), mats.clearGlass);
  bulb.renderOrder = 2;
  pivot.add(bulb);

  // Arena superior, arena inferior y chorro central
  const topSand = new THREE.Mesh(new THREE.ConeGeometry(0.185, 0.2, 22), mats.sandGold);
  topSand.rotation.x = Math.PI;
  topSand.position.y = 0.22;
  parts.topSand = topSand;

  const botSand = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.16, 22), mats.sandGold);
  botSand.position.y = -0.32;
  parts.botSand = botSand;

  const sandStream = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 10), mats.sandGold);
  sandStream.position.y = -0.12;
  parts.sandStream = sandStream;

  pivot.add(topSand, botSand, sandStream);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('reloj');
  root.add(hitbox);

  return {
    id: 'reloj',
    root,
    model,
    hitbox,
    trayScale: 0.78,
    inspectScale: 1.55,
    trayYOffset: 0.26,
    trayRotation: new THREE.Euler(-Math.PI * 0.38, 0.18, 0),
    inspectRotation: new THREE.Euler(0.14, -0.25, 0),
    parts,
  };
}

/** 10. Brújula de juicio crítico */
function createBrujula(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  const body = new THREE.Group();
  parts.body = body;
  model.add(body);

  // Caja circular de latón + bisel
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 40), mats.brass);
  casing.rotation.x = Math.PI / 2;
  body.add(casing);

  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.032, 14, 44), mats.brassDark);
  bezel.position.z = 0.045;
  body.add(bezel);

  // Argolla superior
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 12, 24), mats.brass);
  loop.position.set(0, 0.5, 0);
  body.add(loop);

  // Carátula frontal con «Razones y evidencia», «Satanizar», «Glorificar»
  const frontDial = new THREE.Mesh(new THREE.CircleGeometry(0.385, 40), mats.compassFrontDial);
  frontDial.position.z = 0.052;
  body.add(frontDial);

  // Reverso grabado con la pregunta especial
  const backPlate = new THREE.Mesh(new THREE.CircleGeometry(0.39, 40), mats.compassBackEngraving);
  backPlate.rotation.y = Math.PI;
  backPlate.position.z = -0.052;
  body.add(backPlate);

  // Aguja 3D real orientada al norte + eje «Juicio crítico»
  const needleGroup = new THREE.Group();
  needleGroup.position.z = 0.068;
  parts.needleGroup = needleGroup;

  const northHalf = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.25, 4), mats.lapisAccent);
  northHalf.position.y = 0.125;
  const southHalf = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.25, 4), mats.steel);
  southHalf.rotation.z = Math.PI;
  southHalf.position.y = -0.125;
  needleGroup.add(northHalf, southHalf);
  body.add(needleGroup);

  const pivotCap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.062, 0.036, 24), mats.brass);
  pivotCap.rotation.x = Math.PI / 2;
  pivotCap.position.z = 0.075;
  body.add(pivotCap);

  // Tapa de vidrio
  const glassTop = new THREE.Mesh(new THREE.CircleGeometry(0.39, 36), mats.clearGlass);
  glassTop.position.z = 0.095;
  glassTop.renderOrder = 2;
  body.add(glassTop);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('brujula');
  root.add(hitbox);

  return {
    id: 'brujula',
    root,
    model,
    hitbox,
    trayScale: 0.88,
    inspectScale: 1.65,
    trayYOffset: 0.12,
    trayRotation: new THREE.Euler(-Math.PI * 0.45, 0, 0),
    inspectRotation: new THREE.Euler(0.12, 0, 0),
    parts,
  };
}

/** 11. Prisma para distinguir matices (vidrio óptico + haz espectral) */
function createPrisma(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  // Pedestal sutil de latón
  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.06, 28), mats.brassDark);
  baseRing.position.y = -0.34;
  model.add(baseRing);

  // Prisma triangular equilátero biselado (ExtrudeGeometry)
  const prismPivot = new THREE.Group();
  parts.prismPivot = prismPivot;
  model.add(prismPivot);

  const r = 0.34;
  const triShape = new THREE.Shape();
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) triShape.moveTo(x, y);
    else triShape.lineTo(x, y);
  }
  triShape.closePath();

  const prismGeo = new THREE.ExtrudeGeometry(triShape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  prismGeo.center();

  const prismMesh = new THREE.Mesh(prismGeo, mats.prismGlass);
  prismMesh.rotation.y = Math.PI / 2;
  prismMesh.renderOrder = 2;
  prismPivot.add(prismMesh);

  const prismEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(prismGeo, 24),
    new THREE.LineBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.85 }),
  );
  prismEdges.rotation.y = Math.PI / 2;
  prismPivot.add(prismEdges);

  // Haz incidente blanco + 3 rayos de matices cromáticos
  const beamGroup = new THREE.Group();
  beamGroup.visible = false;
  parts.beamGroup = beamGroup;

  const whiteRayMat = new THREE.MeshBasicMaterial({
    color: '#fffbeb',
    transparent: true,
    opacity: 0.92,
  });
  const whiteRay = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.82, 10), whiteRayMat);
  whiteRay.rotation.z = Math.PI / 2;
  whiteRay.position.set(-0.62, 0.04, 0);
  beamGroup.add(whiteRay);

  const raySpecs: Array<{ color: string; angle: number; y: number }> = [
    { color: '#f59e0b', angle: 0.28, y: 0.18 },
    { color: '#2563eb', angle: 0.02, y: 0.02 },
    { color: '#dc2626', angle: -0.24, y: -0.14 },
  ];

  raySpecs.forEach(({ color, angle, y }) => {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 });
    const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.88, 10), mat);
    ray.rotation.z = Math.PI / 2 + angle;
    ray.position.set(0.68, y, 0);
    beamGroup.add(ray);
  });

  model.add(beamGroup);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('prisma');
  root.add(hitbox);

  return {
    id: 'prisma',
    root,
    model,
    hitbox,
    trayScale: 0.96,
    inspectScale: 1.55,
    trayYOffset: 0.34,
    trayRotation: new THREE.Euler(0.18, 0.42, 0),
    inspectRotation: new THREE.Euler(0.15, -0.35, 0),
    parts,
  };
}

/** 12. Estetoscopio para escuchar lo que al otro le importa */
function createEstetoscopio(mats: MaterialLibrary): Tool3DHandle {
  const model = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};

  // Tubos binaurales metálicos + olivas
  [-1, 1].forEach((side) => {
    const earCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.16, 0.48, 0),
      new THREE.Vector3(side * 0.28, 0.34, 0),
      new THREE.Vector3(side * 0.2, 0.1, 0),
      new THREE.Vector3(0, 0, 0),
    ]);
    const earTube = new THREE.Mesh(new THREE.TubeGeometry(earCurve, 22, 0.022, 10, false), mats.steel);
    model.add(earTube);

    const earTip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), mats.darkInk);
    earTip.position.set(side * 0.15, 0.49, 0);
    model.add(earTip);
  });

  // Arco tensor de latón
  const springCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.24, 0.25, 0),
    new THREE.Vector3(0, 0.12, 0),
    new THREE.Vector3(0.24, 0.25, 0),
  );
  const spring = new THREE.Mesh(new THREE.TubeGeometry(springCurve, 16, 0.015, 8, false), mats.brass);
  model.add(spring);

  // Manguera flexible en Y (slateRubber)
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, -0.24, 0.04),
    new THREE.Vector3(0.18, -0.44, 0.12),
    new THREE.Vector3(0.32, -0.36, 0.18),
  ]);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 26, 0.028, 12, false), mats.slateRubber);
  model.add(hose);

  // Campana acústica torneada (acero + anillo de latón)
  const chestpiece = new THREE.Group();
  chestpiece.position.set(0.34, -0.35, 0.18);
  parts.chestpiece = chestpiece;

  const bellPts = [
    new THREE.Vector2(0.04, 0.09),
    new THREE.Vector2(0.08, 0.05),
    new THREE.Vector2(0.16, -0.02),
    new THREE.Vector2(0.16, -0.06),
    new THREE.Vector2(0, -0.06),
  ];
  const bell = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 24), mats.steel);
  bell.rotation.x = Math.PI / 2;

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 10, 28), mats.brass);
  rim.position.z = -0.05;

  chestpiece.add(bell, rim);
  model.add(chestpiece);

  addShadows(model);
  const root = new THREE.Group();
  root.add(model);
  const hitbox = makeHitbox('estetoscopio');
  root.add(hitbox);

  return {
    id: 'estetoscopio',
    root,
    model,
    hitbox,
    trayScale: 0.82,
    inspectScale: 1.55,
    trayYOffset: 0.14,
    trayRotation: new THREE.Euler(-Math.PI * 0.44, 0, 0.15),
    inspectRotation: new THREE.Euler(0.12, -0.25, 0),
    parts,
  };
}

export function buildAll3DTools(mats: MaterialLibrary): Map<Herramienta3DId, Tool3DHandle> {
  const handles: Tool3DHandle[] = [
    createLentes(mats),
    createLampara(mats),
    createLupa(mats),
    createEspejo(mats),
    createDesarmador(mats),
    createNivel(mats),
    createCarrete(mats),
    createLlave(mats),
    createReloj(mats),
    createBrujula(mats),
    createPrisma(mats),
    createEstetoscopio(mats),
  ];

  const map = new Map<Herramienta3DId, Tool3DHandle>();
  handles.forEach((h) => map.set(h.id, h));
  return map;
}
