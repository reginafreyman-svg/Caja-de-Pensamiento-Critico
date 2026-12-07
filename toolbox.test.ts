import test from 'node:test';
import assert from 'node:assert/strict';
import { HERRAMIENTAS, TEXTOS_GENERALES, type ContextoCaso } from '../data/herramientas';
import { HERRAMIENTAS_3D, TEXTOS_3D, map2dTo3dToolId } from '../data/herramientas3d';
import {
  getHerramienta3DById,
  getHerramientaById,
  getNextToolId,
  getPrevToolId,
  splitHighlightText,
} from './toolbox';

test('incluye exactamente las once herramientas solicitadas con identificadores únicos', () => {
  assert.equal(HERRAMIENTAS.length, 11);
  const ids = new Set(HERRAMIENTAS.map((h) => h.id));
  assert.equal(ids.size, 11);

  const nombresEsperados = [
    'Lentes para identificar falacias',
    'Regla para medir la distancia entre el dato y la conclusión',
    'Lámpara para iluminar supuestos',
    'Lupa para examinar los detalles',
    'Espejo de los sesgos propios',
    'Desarmador de argumentos',
    'Nivel de la doble vara',
    'Carrete para seguir el hilo hasta la fuente',
    'Bisagra para abrir otras explicaciones',
    'Reloj de arena para aplazar el juicio',
    'Brújula del juicio crítico',
  ];

  assert.deepEqual(
    HERRAMIENTAS.map((h) => h.nombre),
    nombresEsperados,
  );
});

test('incluye los cinco contextos cotidianos requeridos en los casos', () => {
  const contextosPresentes = new Set(HERRAMIENTAS.map((h) => h.pruebala.contexto));
  const requeridos: ContextoCaso[] = [
    'Redes sociales',
    'Conversaciones',
    'Trabajo',
    'Escuela',
    'Uso de IA',
  ];
  for (const ctx of requeridos) {
    assert.ok(contextosPresentes.has(ctx), `Falta el contexto: ${ctx}`);
  }
});

test('la tapa interior y las fichas especiales conservan los textos exactos pedidos', () => {
  assert.equal(
    TEXTOS_GENERALES.inscripcionTapa,
    'Elige una herramienta para descubrir qué pregunta te ayuda a hacer',
  );

  const lampara = getHerramientaById('lampara');
  assert.ok(lampara);
  assert.equal(lampara.preguntaGrabada, '¿Qué está dando por hecho quien habla?');
  assert.equal(lampara.pruebala.textoBoton, 'Encender la lámpara');
  assert.equal(lampara.pruebala.fraseIluminada, 'abierta a todos');
  assert.ok(lampara.pruebala.caso.includes('abierta a todos'));
  assert.equal(
    lampara.pruebala.posibleLectura,
    'La frase supone que recibir una invitación significa poder asistir. Antes de atribuir las ausencias al desinterés, podríamos averiguar el horario, los turnos y si las personas tenían permiso para acudir.',
  );

  const brujula = getHerramientaById('brujula');
  assert.ok(brujula?.especialBrujula);
  assert.equal(brujula.especialBrujula.izquierda, 'Satanizar');
  assert.equal(brujula.especialBrujula.derecha, 'Glorificar');
  assert.equal(brujula.especialBrujula.ejeCentral, 'Juicio crítico');
  assert.equal(brujula.especialBrujula.norte, 'Razones y evidencia');
  assert.equal(
    brujula.especialBrujula.preguntaReverso,
    '¿Qué mérito me cuesta reconocer en lo que critico y qué defecto me cuesta ver en lo que admiro?',
  );
});

test('splitHighlightText separa e ilumina la frase solicitada sin alterar el texto', () => {
  const frase = '«La reunión estaba abierta a todos, así que quienes faltaron lo hicieron por falta de interés».';
  const segmentos = splitHighlightText(frase, 'abierta a todos');
  assert.equal(segmentos.length, 3);
  assert.deepEqual(segmentos[1], { texto: 'abierta a todos', iluminado: true });
  assert.equal(segmentos.map((s) => s.texto).join(''), frase);
});

test('navegación circular entre herramientas funciona hacia adelante y atrás', () => {
  assert.equal(getNextToolId('lentes'), 'regla');
  assert.equal(getNextToolId('brujula'), 'lentes');
  assert.equal(getPrevToolId('lentes'), 'brujula');
  assert.equal(getPrevToolId('brujula'), 'reloj');
});

test('catálogo 3D incluye exactamente las doce herramientas y controles requeridos', () => {
  assert.equal(HERRAMIENTAS_3D.length, 12);
  const ids = new Set(HERRAMIENTAS_3D.map((h) => h.id));
  assert.equal(ids.size, 12);

  assert.equal(TEXTOS_3D.tituloSeccion, 'Explorar la caja en 3D');
  assert.equal(TEXTOS_3D.botonEntrarDesdeFicha, 'Examinar en 3D');
  assert.equal(TEXTOS_3D.controles.girar, 'Girar');
  assert.equal(TEXTOS_3D.controles.acercar, 'Acercar');
  assert.equal(TEXTOS_3D.controles.restablecer, 'Restablecer vista');
  assert.equal(TEXTOS_3D.controles.devolver, 'Devolver a la caja');

  assert.ok(getHerramienta3DById('llave'));
  assert.ok(getHerramienta3DById('prisma'));
  assert.ok(getHerramienta3DById('estetoscopio'));

  assert.equal(map2dTo3dToolId('bisagra'), 'llave');
  assert.equal(map2dTo3dToolId('regla'), null);
  assert.equal(map2dTo3dToolId('brujula'), 'brujula');
});
