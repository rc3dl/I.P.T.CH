// ============================================================================
// VERSIÓN — única fuente de verdad de la versión del juego.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Ningún componente debe escribir un número de versión a mano: todos leen de
// aquí. Cada entrega coherente añade una entrada al principio de CHANGELOG
// (que se muestra en Ajustes > Información) y actualiza version/releaseDate.
//
// Criterio (semántico):
//   MAJOR → cambia la estructura o rompe compatibilidad de guardado.
//   MINOR → funcionalidad nueva (menú, sistema, pantalla).
//   PATCH → correcciones y mejoras menores.
// ============================================================================

export const GAME_VERSION = {
  name: "Serpiente: Evolución",
  version: "1.2.0",
  releaseDate: "2026-11-10",
  description: "Rediseño visual arcade, menú de ajustes, versión centralizada y base de conocimiento.",
};

/** Historial visible dentro del juego. El primero es el más reciente. */
export const CHANGELOG = [
  {
    version: "1.2.0",
    date: "2026-11-10",
    type: "MINOR",
    title: "Rediseño visual arcade y ajustes",
    changes: [
      "HUD compacto con medidores de longitud y peligro.",
      "Cartas rediseñadas con placa de icono, rareza y niveles.",
      "Nuevo menú de Ajustes (juego, controles, audio, visual, datos).",
      "Versión centralizada y visible en la portada.",
      "Base de conocimiento exportable a Obsidian en docs/knowledge-base.",
    ],
    areas: ["HUD", "Cartas", "Menús", "Ajustes", "Documentación"],
  },
  {
    version: "1.1.0",
    date: "2026-11-09",
    type: "MINOR",
    title: "Contenido y estética pixel art",
    changes: [
      "Serpiente, manzanas, muros y portal dibujados con sprites de píxeles.",
      "40 cartas con niveles I–III, malditas incluidas.",
      "Reliquias, amuletos, consumibles, árbol de 12 nodos y cofres.",
      "Efectos de partículas, sacudida y sonidos generados por Web Audio.",
    ],
    areas: ["Motor gráfico", "Contenido", "Interfaz"],
  },
  {
    version: "1.0.0",
    date: "2026-11-08",
    type: "MAJOR",
    title: "Primera versión jugable",
    changes: [
      "Campaña de 10 niveles con peligro que avanza.",
      "Tirada de cartas cada 4 manzanas.",
      "Perfil guardado en localStorage.",
    ],
    areas: ["Motor", "Guardado"],
  },
];