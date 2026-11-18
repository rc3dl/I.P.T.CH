// Versión centralizada y cambios visibles dentro de Ajustes.
export const GAME_VERSION = {
  name: "Snake Evolution", version: "1.4.0", releaseDate: "2026-11-17",
  description: "Movilidad y progresión por valor adaptadas para Windows y Android.",
};
export const CHANGELOG = [
  { version:"1.4.0", date:"2026-11-17", type:"MINOR", title:"Movilidad, valor y mapas de la campaña",
    changes:[
      "Objetivos de nivel calculados por valor total y valor por segmento.",
      "Velocidad inicial con adaptación gradual y dos velocidades de zona.",
      "Manzanas normales y especiales colocadas en rutas alcanzables.",
      "Mapas manuales completos, obstáculos móviles, temporales y barredor.",
      "Arena de desafío 16×16 con la misma presentación del tablero.",
      "Controles táctiles sin eventos duplicados; Espacio/E para habilidades.",
      "Desglose de monedas por manzanas, combos, niveles y victoria."
    ],
    areas:["Movimiento","Motor","Mapas","HUD","Móvil","Economía"] },
  { version:"1.3.0", date:"2026-11-16", type:"MINOR", title:"Adaptación local para Windows y Android",
    changes:["Juego sin cuenta ni conexión remota.","Aplicación Windows con Electron.","Aplicación Android preparada con Capacitor.","Copias JSON para exportar e importar progreso y ajustes."],
    areas:["Plataformas","Guardado","Copias"] },
  { version:"1.2.0", date:"2026-11-10", type:"MINOR", title:"Rediseño visual arcade y ajustes",
    changes:["HUD compacto y medidores.","Cartas rediseñadas.","Ajustes de partida, controles, audio, visual y datos.","Base de conocimiento."],
    areas:["HUD","Cartas","Menús","Ajustes"] },
  { version:"1.1.0", date:"2026-11-09", type:"MINOR", title:"Contenido y estética pixel art",
    changes:["Sprites, cartas, reliquias, amuletos, consumibles y árbol permanente.","Partículas y sonido Web Audio."],
    areas:["Motor gráfico","Contenido","Interfaz"] },
  { version:"1.0.0", date:"2026-11-08", type:"MAJOR", title:"Primera versión jugable",
    changes:["Campaña de 10 niveles.","Elección de cartas.","Perfil guardado localmente."],
    areas:["Motor","Guardado"] },
];
