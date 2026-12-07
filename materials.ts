import * as THREE from 'three';

export interface MaterialLibrary {
  isSoftwareGl: boolean;
  walnutWood: THREE.MeshStandardMaterial;
  oakLightWood: THREE.MeshStandardMaterial;
  workbenchWood: THREE.MeshStandardMaterial;
  feltLiner: THREE.MeshStandardMaterial;
  brass: THREE.MeshPhysicalMaterial;
  brassDark: THREE.MeshStandardMaterial;
  steel: THREE.MeshPhysicalMaterial;
  darkInk: THREE.MeshStandardMaterial;
  crimsonEnamel: THREE.MeshStandardMaterial;
  slateRubber: THREE.MeshStandardMaterial;
  lapisAccent: THREE.MeshStandardMaterial;
  sandGold: THREE.MeshStandardMaterial;
  threadCrimson: THREE.MeshStandardMaterial;
  sageLiquid: THREE.MeshPhysicalMaterial;
  bubbleWhite: THREE.MeshStandardMaterial;
  mirrorGlass: THREE.MeshPhysicalMaterial;
  clearGlass: THREE.MeshPhysicalMaterial;
  prismGlass: THREE.MeshPhysicalMaterial;
  compassFrontDial: THREE.MeshStandardMaterial;
  compassBackEngraving: THREE.MeshStandardMaterial;
  lidPlaque: THREE.MeshStandardMaterial;
  lupaHeadline: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function makeWoodTexture(
  baseHex: string,
  grainHex: string,
  highlightHex: string,
  size = 512,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 140; i++) {
    const y = (i / 140) * size;
    ctx.strokeStyle = i % 3 === 0 ? highlightHex : grainHex;
    ctx.globalAlpha = i % 5 === 0 ? 0.24 : 0.12;
    ctx.lineWidth = 1 + (i % 4) * 0.7;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      const wave = Math.sin(x * 0.018 + i * 0.45) * 4.5;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeLidPlaqueTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f6efe2';
  ctx.fillRect(0, 0, 1024, 384);

  ctx.strokeStyle = '#b4883a';
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 22, 980, 340);

  ctx.fillStyle = '#6c533c';
  ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TALLER DE FILOSOFÍA E INTELIGENCIA ARTIFICIAL', 512, 94);

  ctx.fillStyle = '#1f1812';
  ctx.font = '700 50px Georgia, serif';
  ctx.fillText('Caja de herramientas para', 512, 182);
  ctx.fillText('el pensamiento crítico', 512, 244);

  ctx.fillStyle = '#4c3b2b';
  ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Elige una herramienta para examinarla en tres dimensiones', 512, 314);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCompassFrontTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#faf3e4';
  ctx.fillRect(0, 0, 512, 512);

  // Outer degree ticks
  ctx.save();
  ctx.translate(256, 256);
  ctx.strokeStyle = '#b8996f';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 7]);
  ctx.beginPath();
  ctx.arc(0, 0, 198, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let i = 0; i < 36; i++) {
    const a = (i * 10 * Math.PI) / 180;
    const major = i % 9 === 0;
    ctx.strokeStyle = major ? '#231b14' : '#7b6855';
    ctx.lineWidth = major ? 3.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * (major ? 202 : 212), -Math.cos(a) * (major ? 202 : 212));
    ctx.lineTo(Math.sin(a) * 226, -Math.cos(a) * 226);
    ctx.stroke();
  }

  // Colored arcs left/right
  ctx.strokeStyle = 'rgba(158, 59, 46, 0.35)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, 210, Math.PI * 0.85, Math.PI * 1.15);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(183, 121, 31, 0.38)';
  ctx.beginPath();
  ctx.arc(0, 0, 210, -Math.PI * 0.15, Math.PI * 0.15);
  ctx.stroke();

  // North triangle
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.moveTo(0, -196);
  ctx.lineTo(11, -174);
  ctx.lineTo(-11, -174);
  ctx.closePath();
  ctx.fill();

  ctx.font = '700 23px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1e3a5f';
  ctx.fillText('Razones y evidencia', 0, -148);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#8e2d24';
  ctx.fillText('Satanizar', -196, 0);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#8b5a12';
  ctx.fillText('Glorificar', 196, 0);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#473321';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Juicio crítico', 0, 92);

  ctx.fillStyle = '#6f5b48';
  ctx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('SUR', 0, 178);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCompassBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(200, 190, 20, 256, 256, 260);
  grad.addColorStop(0, '#dcb25c');
  grad.addColorStop(1, '#9c7124');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(42, 27, 10, 0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(256, 256, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 256, 208, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#2d1c0a';
  ctx.textAlign = 'center';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('GRABADO EN EL REVERSO', 256, 134);

  ctx.font = '700 25px Georgia, serif';
  const lines = [
    '«¿Qué mérito me cuesta',
    'reconocer en lo que critico',
    'y qué defecto me cuesta ver',
    'en lo que admiro?»',
  ];
  lines.forEach((line, idx) => {
    ctx.fillText(line, 256, 206 + idx * 38);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLupaHeadlineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#faf5ea';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#c4b49c';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 240);

  ctx.fillStyle = '#1f1812';
  ctx.font = '700 28px Georgia, serif';
  ctx.fillText('«Nuevo hábito garantiza', 28, 72);
  ctx.fillText('resultados inmediatos»', 28, 108);

  ctx.fillStyle = '#7b634b';
  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Letra pequeña: muestra de 14 personas · 2019 · sin grupo control', 28, 186);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMaterialLibrary(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): MaterialLibrary {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const walnutTex = makeWoodTexture('#5c3c27', '#3f2616', '#7a5237');
  walnutTex.anisotropy = maxAniso;

  const oakTex = makeWoodTexture('#c28946', '#8d5b27', '#d8a666');
  oakTex.anisotropy = maxAniso;

  const deskTex = makeWoodTexture('#d7c2a3', '#b89b74', '#e5d4ba');
  deskTex.repeat.set(4, 3);
  deskTex.anisotropy = maxAniso;

  const lidTex = makeLidPlaqueTexture();
  lidTex.anisotropy = maxAniso;

  const compassFrontTex = makeCompassFrontTexture();
  compassFrontTex.anisotropy = maxAniso;

  const compassBackTex = makeCompassBackTexture();
  compassBackTex.anisotropy = maxAniso;

  const lupaTex = makeLupaHeadlineTexture();
  lupaTex.anisotropy = maxAniso;

  const walnutWood = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.62,
    metalness: 0.04,
  });

  const oakLightWood = new THREE.MeshStandardMaterial({
    map: oakTex,
    roughness: 0.52,
    metalness: 0.03,
  });

  const workbenchWood = new THREE.MeshStandardMaterial({
    map: deskTex,
    roughness: 0.76,
    metalness: 0.02,
  });

  const feltLiner = new THREE.MeshStandardMaterial({
    color: '#e0d3be',
    roughness: 0.94,
    metalness: 0.0,
  });

  const brass = new THREE.MeshPhysicalMaterial({
    color: '#cfa042',
    metalness: 0.92,
    roughness: 0.22,
    anisotropy: isSoftwareGl ? 0 : 0.7,
    clearcoat: 0.25,
  });

  const brassDark = new THREE.MeshStandardMaterial({
    color: '#936a20',
    metalness: 0.85,
    roughness: 0.34,
  });

  const steel = new THREE.MeshPhysicalMaterial({
    color: '#d4dce2',
    metalness: 0.94,
    roughness: 0.18,
    anisotropy: isSoftwareGl ? 0 : 0.65,
  });

  const darkInk = new THREE.MeshStandardMaterial({
    color: '#251c16',
    roughness: 0.42,
    metalness: 0.12,
  });

  const crimsonEnamel = new THREE.MeshStandardMaterial({
    color: '#9e3b2e',
    roughness: 0.36,
    metalness: 0.08,
  });

  const slateRubber = new THREE.MeshStandardMaterial({
    color: '#324252',
    roughness: 0.72,
    metalness: 0.05,
  });

  const lapisAccent = new THREE.MeshStandardMaterial({
    color: '#1e3a5f',
    roughness: 0.34,
    metalness: 0.12,
  });

  const sandGold = new THREE.MeshStandardMaterial({
    color: '#dca04a',
    roughness: 0.82,
    metalness: 0.02,
  });

  const threadCrimson = new THREE.MeshStandardMaterial({
    color: '#a64133',
    roughness: 0.86,
    metalness: 0.0,
  });

  const sageLiquid = new THREE.MeshPhysicalMaterial({
    color: '#9fd18b',
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: isSoftwareGl ? 0.72 : 0.88,
    transmission: isSoftwareGl ? 0 : 0.62,
    ior: 1.36,
    depthWrite: false,
  });

  const bubbleWhite = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f0fde4',
    emissiveIntensity: 0.65,
    roughness: 0.1,
    metalness: 0.0,
  });

  const mirrorGlass = new THREE.MeshPhysicalMaterial({
    color: '#eef4f7',
    metalness: 0.96,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });

  const clearGlass = new THREE.MeshPhysicalMaterial({
    color: '#d8ecf4',
    metalness: 0.0,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.86,
    transparent: true,
    opacity: isSoftwareGl ? 0.46 : 1.0,
    ior: 1.5,
    thickness: 0.4,
    clearcoat: 1.0,
    depthWrite: false,
  });

  const prismGlass = new THREE.MeshPhysicalMaterial({
    color: '#b8e0f6',
    emissive: '#2c7fb8',
    emissiveIntensity: 0.12,
    metalness: 0.04,
    roughness: 0.04,
    transmission: isSoftwareGl ? 0 : 0.92,
    transparent: true,
    opacity: isSoftwareGl ? 0.64 : 1.0,
    ior: 1.62,
    thickness: 1.1,
    iridescence: 0.6,
    clearcoat: 1.0,
    depthWrite: false,
  });

  const compassFrontDial = new THREE.MeshStandardMaterial({
    map: compassFrontTex,
    roughness: 0.65,
    metalness: 0.02,
  });

  const compassBackEngraving = new THREE.MeshStandardMaterial({
    map: compassBackTex,
    roughness: 0.32,
    metalness: 0.78,
  });

  const lidPlaque = new THREE.MeshStandardMaterial({
    map: lidTex,
    roughness: 0.72,
    metalness: 0.02,
  });

  const lupaHeadline = new THREE.MeshStandardMaterial({
    map: lupaTex,
    roughness: 0.72,
    metalness: 0.02,
  });

  const textures = [
    walnutTex,
    oakTex,
    deskTex,
    lidTex,
    compassFrontTex,
    compassBackTex,
    lupaTex,
  ];
  const materials = [
    walnutWood,
    oakLightWood,
    workbenchWood,
    feltLiner,
    brass,
    brassDark,
    steel,
    darkInk,
    crimsonEnamel,
    slateRubber,
    lapisAccent,
    sandGold,
    threadCrimson,
    sageLiquid,
    bubbleWhite,
    mirrorGlass,
    clearGlass,
    prismGlass,
    compassFrontDial,
    compassBackEngraving,
    lidPlaque,
    lupaHeadline,
  ];

  return {
    isSoftwareGl,
    walnutWood,
    oakLightWood,
    workbenchWood,
    feltLiner,
    brass,
    brassDark,
    steel,
    darkInk,
    crimsonEnamel,
    slateRubber,
    lapisAccent,
    sandGold,
    threadCrimson,
    sageLiquid,
    bubbleWhite,
    mirrorGlass,
    clearGlass,
    prismGlass,
    compassFrontDial,
    compassBackEngraving,
    lidPlaque,
    lupaHeadline,
    dispose: () => {
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
