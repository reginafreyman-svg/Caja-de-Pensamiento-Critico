import { useCallback, useRef, useState } from 'react';
import { HERRAMIENTAS, type HerramientaId } from './data/herramientas';
import { map2dTo3dToolId, type Herramienta3DId } from './data/herramientas3d';
import { getHerramientaById, getNextToolId, getPrevToolId } from './utils/toolbox';
import { ToolboxLidAndTray } from './components/ToolboxLidAndTray';
import { ToolSheet } from './components/ToolSheet';
import { Toolbox3DExperience } from './components/Toolbox3DExperience';

export default function App() {
  const [selectedId, setSelectedId] = useState<HerramientaId | null>(null);
  const [lastSelectedId, setLastSelectedId] = useState<HerramientaId | null>(null);
  const [view3D, setView3D] = useState(false);
  const [initial3DToolId, setInitial3DToolId] = useState<Herramienta3DId | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const herramientaActiva = getHerramientaById(selectedId, HERRAMIENTAS);
  const indiceActual = herramientaActiva
    ? HERRAMIENTAS.findIndex((h) => h.id === herramientaActiva.id)
    : -1;

  const handleOpenTool = useCallback((id: HerramientaId, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLastSelectedId(id);
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSelectedId(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleSelectPrev = useCallback(() => {
    setSelectedId((prev) => {
      if (!prev) return null;
      const next = getPrevToolId(prev, HERRAMIENTAS);
      setLastSelectedId(next);
      return next;
    });
  }, []);

  const handleSelectNext = useCallback(() => {
    setSelectedId((prev) => {
      if (!prev) return null;
      const next = getNextToolId(prev, HERRAMIENTAS);
      setLastSelectedId(next);
      return next;
    });
  }, []);

  const handleOpen3DFromHome = useCallback(() => {
    setInitial3DToolId(null);
    setView3D(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpen3DFromSheet = useCallback((id2d: HerramientaId) => {
    setInitial3DToolId(map2dTo3dToolId(id2d));
    setView3D(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleExit3D = useCallback(() => {
    setView3D(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (view3D) {
    return (
      <Toolbox3DExperience
        initialToolId={initial3DToolId}
        onExitTo2D={handleExit3D}
        hasOriginSheet={Boolean(herramientaActiva)}
      />
    );
  }

  if (herramientaActiva) {
    return (
      <ToolSheet
        herramienta={herramientaActiva}
        indiceActual={indiceActual}
        totalHerramientas={HERRAMIENTAS.length}
        onClose={handleCloseSheet}
        onExamineIn3D={handleOpen3DFromSheet}
        onSelectPrev={handleSelectPrev}
        onSelectNext={handleSelectNext}
      />
    );
  }

  return (
    <ToolboxLidAndTray
      herramientas={HERRAMIENTAS}
      onSelectTool={handleOpenTool}
      onOpen3D={handleOpen3DFromHome}
      lastSelectedId={lastSelectedId}
      lastTriggerRef={lastTriggerRef}
    />
  );
}
