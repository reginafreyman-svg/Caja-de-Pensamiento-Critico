import { HERRAMIENTAS, type Herramienta, type HerramientaId } from '../data/herramientas';
import {
  HERRAMIENTAS_3D,
  type Herramienta3D,
  type Herramienta3DId,
} from '../data/herramientas3d';

export interface SegmentoIluminado {
  texto: string;
  iluminado: boolean;
}

/**
 * Encuentra una herramienta por su identificador.
 */
export function getHerramientaById(
  id: HerramientaId | null,
  lista: readonly Herramienta[] = HERRAMIENTAS,
): Herramienta | null {
  if (!id) {
    return null;
  }
  return lista.find((item) => item.id === id) ?? null;
}

/**
 * Encuentra una herramienta 3D por su identificador.
 */
export function getHerramienta3DById(
  id: Herramienta3DId | null,
  lista: readonly Herramienta3D[] = HERRAMIENTAS_3D,
): Herramienta3D | null {
  if (!id) {
    return null;
  }
  return lista.find((item) => item.id === id) ?? null;
}

/**
 * Devuelve el ID de la siguiente herramienta en orden circular (navegación con teclado).
 */
export function getNextToolId(
  currentId: HerramientaId,
  lista: readonly Herramienta[] = HERRAMIENTAS,
): HerramientaId {
  const index = lista.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return lista[0].id;
  }
  return lista[(index + 1) % lista.length].id;
}

/**
 * Devuelve el ID de la herramienta anterior en orden circular (navegación con teclado).
 */
export function getPrevToolId(
  currentId: HerramientaId,
  lista: readonly Herramienta[] = HERRAMIENTAS,
): HerramientaId {
  const index = lista.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return lista[0].id;
  }
  return lista[(index - 1 + lista.length) % lista.length].id;
}

/**
 * Divide un texto en segmentos para iluminar una frase específica sin usar HTML crudo.
 */
export function splitHighlightText(
  texto: string,
  fraseIluminada?: string,
): SegmentoIluminado[] {
  if (!fraseIluminada || !fraseIluminada.trim()) {
    return [{ texto, iluminado: false }];
  }

  const index = texto.toLowerCase().indexOf(fraseIluminada.toLowerCase());
  if (index === -1) {
    return [{ texto, iluminado: false }];
  }

  const antes = texto.slice(0, index);
  const coincidencia = texto.slice(index, index + fraseIluminada.length);
  const despues = texto.slice(index + fraseIluminada.length);

  const segmentos: SegmentoIluminado[] = [];
  if (antes) {
    segmentos.push({ texto: antes, iluminado: false });
  }
  segmentos.push({ texto: coincidencia, iluminado: true });
  if (despues) {
    segmentos.push({ texto: despues, iluminado: false });
  }

  return segmentos;
}
