import * as THREE from 'three';
import type { Herramienta3DId } from '../data/herramientas3d';
import type { MaterialLibrary } from './materials';

export interface CompartmentSlot {
  id: Herramienta3DId;
  center: THREE.Vector3;
}

export interface ToolboxSceneBuild {
  root: THREE.Group;
  slots: Map<Herramienta3DId, CompartmentSlot>;
  lidGroup: THREE.Group;
}

const COMPARTMENT_ORDER: Herramienta3DId[] = [
  'lentes',
  'lampara',
  'lupa',
  'espejo',
  'desarmador',
  'nivel',
  'carrete',
  'llave',
  'reloj',
  'brujula',
  'prisma',
  'estetoscopio',
];

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 126);
  grad.addColorStop(0, 'rgba(38, 24, 12, 0.38)');
  grad.addColorStop(0.6, 'rgba(38, 24, 12, 0.16)');
  grad.addColorStop(1, 'rgba(38, 24, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Construye la mesa de trabajo y la caja de madera abierta con doce compartimentos (4 × 3),
 * bisagras de latón, broches frontales y placa interior grabada en la tapa.
 */
export function buildWorkbenchAndToolbox(mats: MaterialLibrary): ToolboxSceneBuild {
  const root = new THREE.Group();
  root.name = 'WorkbenchAndToolbox';

  // 1. Mesa de trabajo (superficie cálida de taller)
  const deskGeo = new THREE.BoxGeometry(24, 0.4, 16);
  const deskMesh = new THREE.Mesh(deskGeo, mats.workbenchWood);
  deskMesh.position.set(0, -0.22, 0);
  deskMesh.receiveShadow = true;
  root.add(deskMesh);

  // Sombra de contacto suave debajo de la caja
  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.PlaneGeometry(11.4, 8.6);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, 0.005, 0.25);
  root.add(shadowPlane);

  // Dimensiones de la caja (4 columnas x 3 filas)
  const cols = 4;
  const rows = 3;
  const cellW = 1.95;
  const cellD = 1.72;
  const dividerThickness = 0.09;
  const wallThickness = 0.24;
  const trayHeight = 0.72;
  const baseThickness = 0.14;

  const innerW = cols * cellW + (cols - 1) * dividerThickness;
  const innerD = rows * cellD + (rows - 1) * dividerThickness;
  const outerW = innerW + wallThickness * 2;
  const outerD = innerD + wallThickness * 2;

  const boxGroup = new THREE.Group();
  boxGroup.position.set(0, 0.02, 0.45);
  root.add(boxGroup);

  // Fondo de madera de la caja
  const bottomFloor = new THREE.Mesh(
    new THREE.BoxGeometry(outerW, baseThickness, outerD),
    mats.walnutWood,
  );
  bottomFloor.position.set(0, baseThickness / 2, 0);
  bottomFloor.castShadow = true;
  bottomFloor.receiveShadow = true;
  boxGroup.add(bottomFloor);

  // Revestimiento de lino/fieltro dentro de los 12 compartimentos
  const feltBed = new THREE.Mesh(
    new THREE.PlaneGeometry(innerW, innerD),
    mats.feltLiner,
  );
  feltBed.rotation.x = -Math.PI / 2;
  feltBed.position.set(0, baseThickness + 0.004, 0);
  feltBed.receiveShadow = true;
  boxGroup.add(feltBed);

  // 4 paredes exteriores de nogal
  const wallH = trayHeight - baseThickness;
  const wallY = baseThickness + wallH / 2;

  const frontWall = new THREE.Mesh(
    new THREE.BoxGeometry(outerW, wallH, wallThickness),
    mats.walnutWood,
  );
  frontWall.position.set(0, wallY, outerD / 2 - wallThickness / 2);
  frontWall.castShadow = true;
  frontWall.receiveShadow = true;
  boxGroup.add(frontWall);

  const backWall = frontWall.clone();
  backWall.position.z = -outerD / 2 + wallThickness / 2;
  boxGroup.add(backWall);

  const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(wallThickness, wallH, innerD),
    mats.walnutWood,
  );
  leftWall.position.set(-outerW / 2 + wallThickness / 2, wallY, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  boxGroup.add(leftWall);

  const rightWall = leftWall.clone();
  rightWall.position.x = outerW / 2 - wallThickness / 2;
  boxGroup.add(rightWall);

  // Rejilla divisoria de 12 compartimentos
  const divH = wallH * 0.72;
  const divY = baseThickness + divH / 2;

  for (let c = 1; c < cols; c++) {
    const x = -innerW / 2 + c * cellW + (c - 0.5) * dividerThickness;
    const divX = new THREE.Mesh(
      new THREE.BoxGeometry(dividerThickness, divH, innerD),
      mats.walnutWood,
    );
    divX.position.set(x, divY, 0);
    divX.castShadow = true;
    divX.receiveShadow = true;
    boxGroup.add(divX);
  }

  for (let r = 1; r < rows; r++) {
    const z = -innerD / 2 + r * cellD + (r - 0.5) * dividerThickness;
    const divZ = new THREE.Mesh(
      new THREE.BoxGeometry(innerW, divH, dividerThickness),
      mats.walnutWood,
    );
    divZ.position.set(0, divY, z);
    divZ.castShadow = true;
    divZ.receiveShadow = true;
    boxGroup.add(divZ);
  }

  // Asa frontal y broche de latón
  const claspPlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.28, 0.08),
    mats.brass,
  );
  claspPlate.position.set(0, trayHeight * 0.58, outerD / 2 + 0.04);
  claspPlate.castShadow = true;
  boxGroup.add(claspPlate);

  const handleBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 1.5, 16),
    mats.brassDark,
  );
  handleBar.rotation.z = Math.PI / 2;
  handleBar.position.set(0, trayHeight * 0.42, outerD / 2 + 0.14);
  boxGroup.add(handleBar);

  [-0.68, 0.68].forEach((hx) => {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.16, 12),
      mats.brass,
    );
    post.rotation.x = Math.PI / 2;
    post.position.set(hx, trayHeight * 0.42, outerD / 2 + 0.07);
    boxGroup.add(post);
  });

  // Bisagras de latón traseras (sobre el borde posterior)
  [-outerW * 0.27, outerW * 0.27].forEach((hx) => {
    const hingePin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.72, 16),
      mats.brass,
    );
    hingePin.rotation.z = Math.PI / 2;
    hingePin.position.set(hx, trayHeight, -outerD / 2 + 0.02);
    hingePin.castShadow = true;
    boxGroup.add(hingePin);
  });

  // Tapa superior articulada (abierta hacia atrás a ~106°)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, trayHeight, -outerD / 2 + 0.04);
  lidGroup.rotation.x = -Math.PI * 0.59; // Inclinada hacia atrás abierta
  boxGroup.add(lidGroup);

  const lidDepth = outerD;
  const lidThick = 0.18;
  const lidPanel = new THREE.Mesh(
    new THREE.BoxGeometry(outerW, lidThick, lidDepth),
    mats.walnutWood,
  );
  lidPanel.position.set(0, lidThick / 2, lidDepth / 2);
  lidPanel.castShadow = true;
  lidPanel.receiveShadow = true;
  lidGroup.add(lidPanel);

  // Marco interior de la tapa
  const lidRimH = 0.2;
  const lidFrontRim = new THREE.Mesh(
    new THREE.BoxGeometry(outerW, lidRimH, wallThickness),
    mats.walnutWood,
  );
  lidFrontRim.position.set(0, -lidRimH / 2, lidDepth - wallThickness / 2);
  lidGroup.add(lidFrontRim);

  // Placa interior ilustrada dentro de la tapa abierta
  const plaqueW = innerW * 0.94;
  const plaqueD = innerD * 0.72;
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(plaqueW, plaqueD),
    mats.lidPlaque,
  );
  plaque.rotation.x = Math.PI / 2;
  plaque.position.set(0, -0.008, lidDepth / 2);
  lidGroup.add(plaque);

  // 4 tornillos de latón en la placa de la tapa
  [
    [-plaqueW / 2 + 0.2, -plaqueD / 2 + 0.2],
    [plaqueW / 2 - 0.2, -plaqueD / 2 + 0.2],
    [-plaqueW / 2 + 0.2, plaqueD / 2 - 0.2],
    [plaqueW / 2 - 0.2, plaqueD / 2 - 0.2],
  ].forEach(([sx, sz]) => {
    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.03, 12),
      mats.brass,
    );
    screw.position.set(sx, -0.02, lidDepth / 2 + sz);
    lidGroup.add(screw);
  });

  // Calcular coordenadas del centro de cada uno de los 12 compartimentos en mundo
  const slots = new Map<Herramienta3DId, CompartmentSlot>();
  COMPARTMENT_ORDER.forEach((id, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    const localX = -innerW / 2 + cellW / 2 + col * (cellW + dividerThickness);
    const localZ = -innerD / 2 + cellD / 2 + row * (cellD + dividerThickness);

    const worldPos = new THREE.Vector3(
      localX,
      0.02 + baseThickness + 0.02,
      0.45 + localZ,
    );
    slots.set(id, { id, center: worldPos });
  });

  return { root, slots, lidGroup };
}
