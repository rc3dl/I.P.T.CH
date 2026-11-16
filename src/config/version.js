// Versión centralizada y cambios visibles dentro de Ajustes.
export const GAME_VERSION = {
  name: "Snake Evolution", version: "1.3.0", releaseDate: "2026-11-16",
  description: "Versión local para Windows y Android, con copias portables.",
};
export const CHANGELOG = [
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
