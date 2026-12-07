import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowLeft,
  Maximize2,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HERRAMIENTAS_3D,
  TEXTOS_3D,
  type Herramienta3DId,
} from '../data/herramientas3d';
import { getHerramienta3DById } from '../utils/toolbox';
import { createMaterialLibrary, detectSoftwareGl } from '../three/materials';
import { buildWorkbenchAndToolbox } from '../three/toolboxBuilder';
import { buildAll3DTools, type Tool3DHandle } from '../three/tools3dBuilder';
import { ToolGestureStage, type GestureState } from './ToolGestureStage';

interface Toolbox3DExperienceProps {
  initialToolId: Herramienta3DId | null;
  onExitTo2D: () => void;
  hasOriginSheet: boolean;
}

const OVERVIEW_CAM_POS = new THREE.Vector3(0, 9.8, 11.4);
const OVERVIEW_TARGET = new THREE.Vector3(0, 1.35, -0.55);

const INSPECT_POS = new THREE.Vector3(0, 7.95, 1.45);
const INSPECT_CAM_NORMAL = new THREE.Vector3(0.7, 7.85, 5.85);
const INSPECT_CAM_CLOSE = new THREE.Vector3(0.4, 7.8, 4.05);

const _tmpVec = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpEuler = new THREE.Euler();

/**
 * Escena 3D interactiva «Explorar la caja en 3D»:
 * - Caja de madera abierta con doce compartimentos sobre mesa de trabajo.
 * - Al seleccionar una herramienta, se eleva suavemente al centro para girarla y acercarla.
 * - Implementa renderizado bajo demanda + control de software WebGL (`afterDraw`).
 */
export function Toolbox3DExperience({
  initialToolId,
  onExitTo2D,
  hasOriginSheet,
}: Toolbox3DExperienceProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<Herramienta3DId | null>(initialToolId);
  const [gesture, setGesture] = useState<GestureState>({ active: false, step: 0 });
  const [isZoomedIn, setIsZoomedIn] = useState(false);
  const [spinStep, setSpinStep] = useState(0);
  const [dockOpen, setDockOpen] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Refs mutables para que el loop 3D lea estado sin reconstruir WebGLRenderer
  const selectedIdRef = useRef<Herramienta3DId | null>(initialToolId);
  const gestureRef = useRef<GestureState>({ active: false, step: 0 });
  const zoomedRef = useRef(false);
  const spinAngleRef = useRef(0);
  const cameraTransitionActiveRef = useRef(false);
  const requestRenderRef = useRef<() => void>(() => {});
  const resetControlsRef = useRef<() => void>(() => {});

  const herramientaActiva = getHerramienta3DById(selectedId);

  const selectTool = useCallback((id: Herramienta3DId | null) => {
    selectedIdRef.current = id;
    setSelectedId(id);
    const initialGesture = id === 'brujula' ? { active: true, step: 0 } : { active: false, step: 0 };
    gestureRef.current = initialGesture;
    setGesture(initialGesture);
    zoomedRef.current = false;
    setIsZoomedIn(false);
    spinAngleRef.current = 0;
    setSpinStep(0);
    cameraTransitionActiveRef.current = true;
    requestRenderRef.current();
  }, []);

  const handleUpdateGesture = useCallback((next: GestureState) => {
    gestureRef.current = next;
    setGesture(next);
    requestRenderRef.current();
  }, []);

  const handleGirar = useCallback(() => {
    spinAngleRef.current += Math.PI / 2;
    setSpinStep((prev) => prev + 1);
    requestRenderRef.current();
  }, []);

  const handleAcercarToggle = useCallback(() => {
    const next = !zoomedRef.current;
    zoomedRef.current = next;
    setIsZoomedIn(next);
    cameraTransitionActiveRef.current = true;
    requestRenderRef.current();
  }, []);

  const handleRestablecerVista = useCallback(() => {
    zoomedRef.current = false;
    setIsZoomedIn(false);
    spinAngleRef.current = 0;
    setSpinStep(0);
    cameraTransitionActiveRef.current = true;
    resetControlsRef.current();
    requestRenderRef.current();
  }, []);

  // Cierre de inspección o retorno con Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (selectedIdRef.current) {
          selectTool(null);
        } else {
          onExitTo2D();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onExitTo2D, selectTool]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height);
    renderer.domElement.className = 'block w-full h-full touch-none';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRenderRef.current();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#eae1d2');
    scene.fog = new THREE.FogExp2('#eae1d2', 0.024);

    // Entorno de estudio PBR para reflejos en latón, vidrio y espejo
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    if (selectedIdRef.current) {
      camera.position.copy(INSPECT_CAM_NORMAL);
    } else {
      camera.position.copy(OVERVIEW_CAM_POS);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.1;
    controls.maxDistance = 17.5;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.copy(selectedIdRef.current ? INSPECT_POS : OVERVIEW_TARGET);
    controls.update();

    controls.addEventListener('start', () => {
      cameraTransitionActiveRef.current = false;
    });

    resetControlsRef.current = () => {
      const targetGoal = selectedIdRef.current ? INSPECT_POS : OVERVIEW_TARGET;
      const camGoal = selectedIdRef.current
        ? zoomedRef.current
          ? INSPECT_CAM_CLOSE
          : INSPECT_CAM_NORMAL
        : OVERVIEW_CAM_POS;
      controls.target.copy(targetGoal);
      camera.position.copy(camGoal);
      controls.update();
    };

    // Iluminación de tres puntos (cálida/fría)
    const hemiLight = new THREE.HemisphereLight('#f5f7fa', '#9b7b58', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff5e4', 1.85);
    keyLight.position.set(5.5, 9.5, 6.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -8;
      keyLight.shadow.camera.right = 8;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 24;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#dbeafe', 0.68);
    rimLight.position.set(-6, 5, -6);
    scene.add(rimLight);

    const mats = createMaterialLibrary(renderer, isSoftwareGl);
    const toolbox = buildWorkbenchAndToolbox(mats);
    scene.add(toolbox.root);

    const tools = buildAll3DTools(mats);
    const hitboxes: THREE.Mesh[] = [];

    // Posiciona cada herramienta en su compartimento de la caja
    tools.forEach((handle, id) => {
      const slot = toolbox.slots.get(id);
      if (slot) {
        handle.root.position.set(
          slot.center.x,
          slot.center.y + handle.trayYOffset,
          slot.center.z,
        );
        handle.model.scale.setScalar(handle.trayScale);
        handle.model.rotation.copy(handle.trayRotation);
      }
      hitboxes.push(handle.hitbox);
      scene.add(handle.root);
    });

    // Raycaster para elegir herramientas tocando la caja 3D
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let hoveredId: Herramienta3DId | null = null;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (selectedIdRef.current) {
        if (hoveredId !== null) {
          hoveredId = null;
          renderer.domElement.style.cursor = 'grab';
        }
        return;
      }
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitboxes, false);
      const hitId = (hits[0]?.object.userData.toolId as Herramienta3DId | undefined) ?? null;
      if (hitId !== hoveredId) {
        hoveredId = hitId;
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        requestRenderRef.current();
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (dist > 6) return; // Fue un arrastre de órbita
      if (selectedIdRef.current) return; // En inspección, el usuario gira libremente la herramienta

      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitboxes, false);
      const hitId = hits[0]?.object.userData.toolId as Herramienta3DId | undefined;
      if (hitId) {
        selectTool(hitId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Precompilar shaders en GPU real
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Loop bajo demanda con ritmo seguro en software WebGL (`afterDraw`)
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    let gestureClock = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateToolAnimations(dt: number): boolean {
      let needsAnotherFrame = false;
      const activeId = selectedIdRef.current;
      const g = gestureRef.current;
      gestureClock += dt;

      // Interpola cámara y objetivo hacia inspección o vista general
      if (cameraTransitionActiveRef.current) {
        const camGoal = activeId
          ? zoomedRef.current
            ? INSPECT_CAM_CLOSE
            : INSPECT_CAM_NORMAL
          : OVERVIEW_CAM_POS;
        const tgtGoal = activeId ? INSPECT_POS : OVERVIEW_TARGET;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, camGoal.x, 7, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camGoal.y, 7, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camGoal.z, 7, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, tgtGoal.x, 7, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, tgtGoal.y, 7, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, tgtGoal.z, 7, dt);

        if (
          camera.position.distanceTo(camGoal) < 0.025 &&
          controls.target.distanceTo(tgtGoal) < 0.025
        ) {
          camera.position.copy(camGoal);
          controls.target.copy(tgtGoal);
          cameraTransitionActiveRef.current = false;
        } else {
          needsAnotherFrame = true;
        }
      }

      // Actualiza posición, escala, rotación y gesto de cada una de las 12 herramientas
      tools.forEach((handle: Tool3DHandle, id: Herramienta3DId) => {
        const slot = toolbox.slots.get(id);
        if (!slot) return;

        const isSelected = activeId === id;
        const isHovered = !activeId && hoveredId === id;

        _tmpVec.set(slot.center.x, slot.center.y + handle.trayYOffset, slot.center.z);
        if (isSelected) {
          _tmpVec.copy(INSPECT_POS);
        } else if (isHovered) {
          _tmpVec.y += 0.24;
        }

        const prevPosDist = handle.root.position.distanceTo(_tmpVec);
        handle.root.position.x = THREE.MathUtils.damp(handle.root.position.x, _tmpVec.x, 8, dt);
        handle.root.position.y = THREE.MathUtils.damp(handle.root.position.y, _tmpVec.y, 8, dt);
        handle.root.position.z = THREE.MathUtils.damp(handle.root.position.z, _tmpVec.z, 8, dt);
        if (prevPosDist > 0.01) needsAnotherFrame = true;

        const targetScale = isSelected ? handle.inspectScale : isHovered ? handle.trayScale * 1.07 : handle.trayScale;
        const nextScale = THREE.MathUtils.damp(handle.model.scale.x, targetScale, 8, dt);
        if (Math.abs(nextScale - targetScale) > 0.005) needsAnotherFrame = true;
        handle.model.scale.setScalar(nextScale);

        const baseEuler = isSelected ? handle.inspectRotation : handle.trayRotation;
        const extraSpin = isSelected ? spinAngleRef.current : 0;
        const flipOffset =
          isSelected && id === 'brujula' && g.step === 1 ? Math.PI : 0;
        const mirrorFlip =
          isSelected && id === 'espejo' && g.active ? 0.52 : 0;

        _tmpEuler.set(
          baseEuler.x,
          baseEuler.y + extraSpin + flipOffset + mirrorFlip,
          baseEuler.z,
        );
        _tmpQuat.setFromEuler(_tmpEuler);
        const angleDiff = handle.model.quaternion.angleTo(_tmpQuat);
        handle.model.quaternion.slerp(_tmpQuat, 1 - Math.exp(-8 * dt));
        if (angleDiff > 0.01) needsAnotherFrame = true;

        // Animaciones propias de los subcomponentes cuando la herramienta está levantada
        if (id === 'lampara') {
          const flame = handle.parts.flame as THREE.Mesh;
          const light = handle.parts.lampLight as THREE.PointLight;
          const beam = handle.parts.beamCone as THREE.Mesh;
          const lit = isSelected && g.active;
          const targetIntensity = lit ? 4.2 : 0;
          light.intensity = THREE.MathUtils.damp(light.intensity, targetIntensity, 8, dt);
          (flame.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.8 : 0.15;
          beam.visible = lit;
          (beam.material as THREE.MeshBasicMaterial).opacity = lit ? 0.24 : 0;
          if (Math.abs(light.intensity - targetIntensity) > 0.05) needsAnotherFrame = true;
        }

        if (id === 'lentes') {
          const fL = handle.parts.focusLeft as THREE.Mesh;
          const fR = handle.parts.focusRight as THREE.Mesh;
          const mat = fL.material as THREE.MeshStandardMaterial;
          const targetOp = isSelected && g.active ? 0.9 : 0;
          mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOp, 8, dt);
          mat.emissiveIntensity = isSelected && g.active ? 1.1 : 0;
          (fR.material as THREE.MeshStandardMaterial).opacity = mat.opacity;
          if (Math.abs(mat.opacity - targetOp) > 0.02) needsAnotherFrame = true;
        }

        if (id === 'lupa') {
          const headline = handle.parts.headline as THREE.Mesh;
          const arm = handle.parts.lupaArm as THREE.Group;
          headline.visible = isSelected;
          const targetZ = isSelected && g.active ? 0.14 : 0;
          const targetX = isSelected && g.active ? Math.sin(gestureClock * 2.1) * 0.22 : 0;
          arm.position.z = THREE.MathUtils.damp(arm.position.z, targetZ, 7, dt);
          arm.position.x = THREE.MathUtils.damp(arm.position.x, targetX, 7, dt);
          if (isSelected && g.active) needsAnotherFrame = true;
        }

        if (id === 'desarmador') {
          const driver = handle.parts.driver as THREE.Group;
          const targetRotX = isSelected && g.active ? Math.PI * 2 : 0;
          driver.rotation.x = THREE.MathUtils.damp(driver.rotation.x, targetRotX, 5, dt);
          if (Math.abs(driver.rotation.x - targetRotX) > 0.03) needsAnotherFrame = true;

          [0, 1, 2].forEach((idx) => {
            const p = handle.parts[`piece${idx}`] as THREE.Mesh;
            p.visible = isSelected && g.active;
            const sep = isSelected && g.active ? (idx - 1) * 0.36 : (idx - 1) * 0.16;
            p.position.x = THREE.MathUtils.damp(p.position.x, 0.12 + sep, 6, dt);
          });
        }

        if (id === 'nivel') {
          const beam = handle.parts.beamGroup as THREE.Group;
          const bubble = handle.parts.bubble as THREE.Object3D;
          const tiltGoal = isSelected && g.step === 1 ? 0.24 : 0;
          const bubbleGoal = isSelected && g.step === 1 ? -0.13 : 0;
          beam.rotation.z = THREE.MathUtils.damp(beam.rotation.z, tiltGoal, 7, dt);
          bubble.position.x = THREE.MathUtils.damp(bubble.position.x, bubbleGoal, 7, dt);
          if (
            Math.abs(beam.rotation.z - tiltGoal) > 0.01 ||
            Math.abs(bubble.position.x - bubbleGoal) > 0.005
          ) {
            needsAnotherFrame = true;
          }
        }

        if (id === 'carrete') {
          const spool = handle.parts.spool as THREE.Group;
          const tail = handle.parts.threadTail as THREE.Mesh;
          const targetRotY = isSelected ? g.step * 1.4 : 0;
          const targetTailScale = isSelected ? 1 + g.step * 0.32 : 1;
          spool.rotation.y = THREE.MathUtils.damp(spool.rotation.y, targetRotY, 6, dt);
          tail.scale.x = THREE.MathUtils.damp(tail.scale.x, targetTailScale, 6, dt);
          if (Math.abs(spool.rotation.y - targetRotY) > 0.02) needsAnotherFrame = true;
        }

        if (id === 'llave') {
          const keyG = handle.parts.keyGroup as THREE.Group;
          const doorsG = handle.parts.doorsGroup as THREE.Group;
          const dL = handle.parts.doorLeft as THREE.Group;
          const dR = handle.parts.doorRight as THREE.Group;
          doorsG.visible = isSelected;
          const turnGoal = isSelected && g.active ? Math.PI * 0.5 : 0;
          const doorGoal = isSelected && g.active ? 1.05 : 0;
          keyG.rotation.x = THREE.MathUtils.damp(keyG.rotation.x, turnGoal, 6, dt);
          dL.rotation.y = THREE.MathUtils.damp(dL.rotation.y, -doorGoal, 6, dt);
          dR.rotation.y = THREE.MathUtils.damp(dR.rotation.y, doorGoal, 6, dt);
          if (Math.abs(keyG.rotation.x - turnGoal) > 0.02) needsAnotherFrame = true;
        }

        if (id === 'reloj') {
          const pivot = handle.parts.pivot as THREE.Group;
          const topSand = handle.parts.topSand as THREE.Mesh;
          const botSand = handle.parts.botSand as THREE.Mesh;
          const stream = handle.parts.sandStream as THREE.Mesh;
          const flipGoal = isSelected && g.active ? Math.PI : 0;
          pivot.rotation.z = THREE.MathUtils.damp(pivot.rotation.z, flipGoal, 5.5, dt);
          const flowScale = isSelected && g.active ? 0.55 + 0.35 * Math.sin(gestureClock * 2.2) : 1;
          topSand.scale.y = isSelected && g.active ? Math.max(0.35, flowScale) : 1;
          botSand.scale.y = isSelected && g.active ? 1.25 : 1;
          stream.visible = isSelected && g.active;
          if (Math.abs(pivot.rotation.z - flipGoal) > 0.02 || (isSelected && g.active)) {
            needsAnotherFrame = true;
          }
        }

        if (id === 'brujula') {
          const needle = handle.parts.needleGroup as THREE.Group;
          if (isSelected && g.step === 0) {
            const oscillation = Math.exp(-gestureClock * 1.4) * Math.sin(gestureClock * 9) * 0.65;
            needle.rotation.z = oscillation;
            if (Math.abs(oscillation) > 0.02) needsAnotherFrame = true;
          } else {
            needle.rotation.z = THREE.MathUtils.damp(needle.rotation.z, 0, 8, dt);
          }
        }

        if (id === 'prisma') {
          const prismPivot = handle.parts.prismPivot as THREE.Group;
          const beamGroup = handle.parts.beamGroup as THREE.Group;
          beamGroup.visible = isSelected && g.active;
          const prismRotGoal = isSelected && g.active ? Math.PI * 0.35 : 0;
          prismPivot.rotation.y = THREE.MathUtils.damp(prismPivot.rotation.y, prismRotGoal, 6, dt);
          if (Math.abs(prismPivot.rotation.y - prismRotGoal) > 0.02) needsAnotherFrame = true;
        }

        if (id === 'estetoscopio') {
          const cp = handle.parts.chestpiece as THREE.Group;
          const targetX = isSelected && g.active ? (g.step === 0 ? 0.16 : 0.48) : 0.34;
          const targetZ = isSelected && g.active ? 0.28 : 0.18;
          cp.position.x = THREE.MathUtils.damp(cp.position.x, targetX, 7, dt);
          cp.position.z = THREE.MathUtils.damp(cp.position.z, targetZ, 7, dt);
          if (Math.abs(cp.position.x - targetX) > 0.01) needsAnotherFrame = true;
        }
      });

      return needsAnotherFrame;
    }

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;

        const keepAnimating = updateToolAnimations(dt);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || keepAnimating) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Primer cuadro inicial
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      mats.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [selectTool]);

  return (
    <div
      className="min-h-screen workbench-surface flex flex-col"
      data-testid="toolbox-3d-view"
    >
      {/* Barra superior minimalista */}
      <header className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 border-b border-[#D5C5AE] bg-[#FAF5EB]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onExitTo2D}
            className="inline-flex items-center gap-2 rounded-lg border border-[#7B5B3B]/45 bg-white px-3.5 py-2 text-sm font-semibold text-[#2A1E14] shadow-xs transition-colors hover:bg-[#EFE4D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {hasOriginSheet ? TEXTOS_3D.botonVolverFicha : TEXTOS_3D.botonVolver2D}
            </span>
          </button>

          <div className="min-w-0 hidden sm:block">
            <h1 className="font-serif text-lg sm:text-xl font-semibold text-[#1F1812] truncate">
              {TEXTOS_3D.tituloSeccion}
            </h1>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#5E4A37] truncate">
          {herramientaActiva ? herramientaActiva.nombre : TEXTOS_3D.subtituloMesa}
        </p>
      </header>

      {/* Escenario 3D + panel lateral no obstructivo cuando una herramienta está levantada */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 relative overflow-hidden">
        {/* Contenedor dedicado para el canvas WebGL + barra de controles */}
        <div
          className={`relative flex flex-col ${
            herramientaActiva ? 'lg:col-span-7' : 'lg:col-span-12'
          }`}
        >
          <div
            ref={mountRef}
            className="w-full h-[360px] sm:h-full sm:min-h-[520px] lg:min-h-[640px] flex-1"
            aria-label="Escena interactiva en tres dimensiones de la caja de herramientas"
          />

          {contextLost && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#F4ECE0] p-6 text-center">
              <div className="max-w-md rounded-xl border border-[#CDBEAA] bg-[#FCF9F2] p-6 shadow-sm">
                <p className="font-serif text-lg font-semibold text-[#1F1812]">
                  La vista 3D no pudo iniciarse en este navegador
                </p>
                <p className="mt-2 text-sm text-[#5C4936]">
                  Puedes explorar todas las herramientas y sus casos cotidianos en las fichas ilustradas.
                </p>
                <button
                  type="button"
                  onClick={onExitTo2D}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{TEXTOS_3D.botonVolver2D}</span>
                </button>
              </div>
            </div>
          )}

          {/* Barra inferior colapsable: debajo del lienzo en móvil y flotante en escritorio */}
          <div className="px-3 py-2.5 sm:px-0 sm:py-0 sm:absolute sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 w-full sm:w-[min(94%,760px)] z-10 flex flex-col items-center bg-[#EAE1D2] sm:bg-transparent border-t sm:border-t-0 border-[#D5C5AE]">
            <button
              type="button"
              onClick={() => setDockOpen((prev) => !prev)}
              className="mb-1.5 rounded-md border border-[#CDBEAA] bg-[#FAF5EB] px-3 py-1 text-xs font-semibold text-[#4D3B2B] shadow-xs hover:bg-[#EFE4D1] cursor-pointer"
            >
              {dockOpen ? '▾ Ocultar controles' : '▴ Mostrar controles'}
            </button>

            {dockOpen && (
              <div className="w-full rounded-xl border border-[#C6B49D] bg-[#FAF5EB] p-2.5 sm:p-3 shadow-[0_14px_32px_-12px_rgba(34,21,12,0.34)]">
                {herramientaActiva ? (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleGirar}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#7B5B3B]/45 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#2A1E14] hover:bg-[#EFE4D1] cursor-pointer"
                    >
                      <RotateCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{TEXTOS_3D.controles.girar}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleAcercarToggle}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#7B5B3B]/45 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#2A1E14] hover:bg-[#EFE4D1] cursor-pointer"
                    >
                      {isZoomedIn ? (
                        <ZoomOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isZoomedIn ? TEXTOS_3D.controles.alejar : TEXTOS_3D.controles.acercar}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRestablecerVista}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#7B5B3B]/45 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#2A1E14] hover:bg-[#EFE4D1] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{TEXTOS_3D.controles.restablecer}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectTool(null)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#FCF9F2] hover:bg-[#162C49] cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{TEXTOS_3D.controles.devolver}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <span className="text-xs font-medium text-[#5C4936]">
                        Elige un objeto de los 12 compartimentos:
                      </span>
                      <button
                        type="button"
                        onClick={handleRestablecerVista}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{TEXTOS_3D.controles.restablecer}</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
                      {HERRAMIENTAS_3D.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectTool(item.id)}
                          className="rounded-md border border-[#D4C5AF] bg-white px-2 py-1.5 text-xs font-medium text-[#241C16] hover:bg-[#EFE4D1] hover:border-[#9E7946] truncate cursor-pointer text-center"
                          title={item.nombre}
                        >
                          {item.etiquetaCorta}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Panel editorial lateral al levantar una herramienta (junto al modelo, nunca encima) */}
        {herramientaActiva && (
          <aside
            aria-label="Detalles de la herramienta en 3D"
            className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#D5C5AE] bg-[#FCF9F2] p-5 sm:p-7 flex flex-col justify-between gap-5 overflow-y-auto"
          >
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#785C40] mb-1.5">
                  Inspección en tres dimensiones · {spinStep > 0 ? `Giro ${spinStep * 90}°` : 'Arrastra el modelo'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1711] leading-tight text-balance">
                  {herramientaActiva.nombre}
                </h2>
              </div>

              <p className="text-base leading-relaxed text-[#2A2018]">
                {herramientaActiva.explicacion}
              </p>

              <hr className="border-[#E4D9C8]" />

              <section aria-label="Acción de la herramienta">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#785C40] mb-2.5">
                  Usa la herramienta
                </h3>
                <ToolGestureStage
                  key={herramientaActiva.id}
                  herramienta={herramientaActiva}
                  gesture={gesture}
                  onUpdateGesture={handleUpdateGesture}
                />
              </section>
            </div>

            {/* Pie discreto con atajo de teclado */}
            <div className="pt-4 border-t border-[#E4D9C8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6C5742]">
              <span>Arrastra sobre la herramienta para ver costados y reverso</span>
              <span>
                Pulsa <kbd className="font-sans font-semibold px-1.5 py-0.5 rounded border border-[#CDBEAA] bg-[#F5EFE4]">Esc</kbd> para devolver
              </span>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
