/* Contenido tomado de src/data/products.ts y garmentNotes.ts. «ok» = decidido; el resto es propuesta. */
const PRENDAS = {
  polo: {
    nombre: 'Polo', largo: 'Polo IPTCH', corto: 'Para el día a día, con el jaguar tono sobre tono.',
    intro: 'Cuerpo verde con un jaguar que se descubre de cerca, mangas negras y filo dorado. Está pensado para usarse a diario.',
    hero: ['polo-de-pie', 1199, 1312, 'Dos modelos digitales de pie con el Polo verde de jaguar'], op: '50% 18%',
    foto2: ['polo-sentados', 1199, 1312, 'Dos modelos digitales sentados con el Polo verde de jaguar'],
    frente: [864, 1105], espalda: [805, 1105],
    puntos: [
      [45.9, 63.5, 'Jaguar en el cuerpo', 'Va impreso en la tela, verde sobre verde. El color y la definición dependen de una prueba de impresión.'],
      [69.9, 32.0, 'IPTCH y laureles', 'Bordado plano en el pecho.'],
      [50.7, 17.9, 'Cuello y botones', 'Cuello tejido en verde y dorado, con botones en dorado antiguo.'],
      [89.2, 45.0, 'Mangas negras', 'Terminan en una franja dorada.'],
      [8.3, 28.8, 'Sello en la manga derecha', 'El lado ya está decidido. El Polo no lleva parches personales ni de especialidad.', 1]
    ],
    datos: [['Tela', 'Poliéster 100 %, para poder imprimir el jaguar. Falta elegir entre interlock y piqué fino.'], ['Peso', 'Entre 160 y 220 g/m². Se confirma con la ficha de la tela.'], ['Espalda', 'El jaguar empieza abajo, sube por la espalda y sale al frente por el hombro derecho. Encima va «Promoción 2027» en dorado, sujeto a una muestra.'], ['Sin probar todavía', 'Color, encogimiento y resistencia al lavado.']]
  },
  varsity: {
    nombre: 'Varsity', largo: 'Varsity Jacket', corto: 'La pieza insignia: paño verde, mangas crema y laurel bordado.',
    intro: 'Paño verde, mangas crema y el año de la promoción en la espalda. Es la pieza insignia, para ceremonias, noches y fotos.',
    hero: ['varsity-frente-espalda-b', 1312, 1199, 'Dos modelos digitales con la Varsity, una de frente y otro de espaldas'], op: '50% 22%',
    foto2: ['varsity-pareja', 1312, 1199, 'Dos modelos digitales con la Varsity: «Class of 27» al frente y «Promoción 2027» en la espalda'],
    frente: [693, 776], espalda: [601, 773],
    puntos: [
      [69.4, 39.2, 'La I gótica', 'En chenille, un bordado con relieve de felpa. El arte final todavía no existe.'],
      [28.7, 32.0, 'Class of 27', 'Letras de tela aplicadas por capas, con laureles a los lados.'],
      [61.3, 65.9, 'Cuerpo de paño', 'Melton verde bosque, con mezcla de lana y nylon 80/20 como referencia.'],
      [11.4, 61.8, 'Mangas crema', 'Material mate tipo gamuza. No es cuero. También se probará el paño crema.'],
      [91.8, 37.2, 'Escudos de las mangas', 'Habrá insignia de la promoción y parche de especialidad. Falta decidir qué lleva cada lado.'],
      [34.8, 79.2, 'Tu nombre', 'Bordado en letra cursiva.'],
      [26.6, 93.6, 'Puños y cintura', 'Tejido elástico con líneas verde, crema y dorado.']
    ],
    datos: [['Cuerpo', 'Melton de lana y nylon 80/20. Falta su peso exacto en g/m².'], ['Mangas', 'PU mate de 0,8 mm en crema, o paño Melton crema.'], ['Espalda', '«Promoción 2027» en letras aplicadas y una rama de laurel bordada.'], ['Sin probar todavía', 'Peso, caída y calor de la prenda terminada.']]
  },
  hoodie: {
    nombre: 'Hoodie', largo: 'Hoodie IPTCH', corto: 'El más cómodo, con capucha forrada en dorado.',
    intro: 'Verde por fuera y dorado al abrir la capucha, con el 2027 bajando por la manga. Es el más cómodo de los tres.',
    hero: ['hoodie-pareja', 1199, 1312, 'Dos modelos digitales con el Hoodie verde oscuro'], op: '50% 16%',
    foto2: ['hoodie-boina', 1199, 1312, 'Dos modelos digitales con el Hoodie; una lleva boina negra'],
    frente: [667, 766], espalda: [585, 761],
    puntos: [
      [47.4, 6.2, 'Forro dorado', 'Punto ligero dentro de la capucha. No es la tela principal.'],
      [71.7, 35.8, 'IPTCH en el pecho', 'Letras de tela con borde bordado.'],
      [93.8, 50.1, '2027 en la manga', 'En vertical, en la manga opuesta al sello.'],
      [10.4, 43.0, 'Sello', 'Insignia en una de las mangas.'],
      [47.4, 32.8, 'Cordones crema', 'Con puntas metálicas doradas solo donde sea seguro llevarlas.'],
      [57.9, 72.6, 'Bolsillo', 'Canguro de doble entrada, con filo dorado cosido.'],
      [36.8, 83.8, 'Tu nombre', 'Bordado en letra cursiva.']
    ],
    datos: [['Tela', 'French Terry sin cepillar, más fresco que una felpa. Mezcla inicial de algodón y poliéster 80/20.'], ['Peso', 'Se compararán muestras de 260, 280 y 300 g/m².'], ['Espalda', '«Promoción 2027» en el centro.'], ['Sin probar todavía', 'Comodidad con el calor de Panamá, caída y encogimiento.']]
  }
};
const COMPARA = [
  ['Para qué', 'Uso diario', 'Ceremonias, noches y fotos', 'Uso diario y aire acondicionado'],
  ['Tela', 'Poliéster para imprimir', 'Paño de lana y nylon', 'French Terry de algodón y poliéster'],
  ['Mangas', 'Negras, con franja dorada', 'Crema, con franjas diagonales', 'Verdes, con el 2027 en vertical'],
  ['Lo que la distingue', 'Jaguar tono sobre tono', 'I gótica y laurel en la espalda', 'Capucha forrada en dorado'],
  ['Tu nombre', 'No lleva', 'Bordado al frente', 'Bordado junto al bolsillo']
];
/* Páginas del registro del proyecto, fuera de esta experiencia. */
const PAGINAS = [
  ['comunidad.html', 'Preparar una propuesta', 'Mira cómo quedaría tu idea, sin enviarla.'],
  ['parches.html', 'Parches', 'Los motivos personales y las doce especialidades.'],
  ['materiales.html', 'Materiales', 'Las telas de referencia y lo que falta probar.'],
  ['identidad.html', 'Identidad', 'Los símbolos de la promoción.'],
  ['transparencia.html', 'Transparencia', 'Qué está decidido y qué no.'],
  ['fabricante.html', 'Fabricante', 'Selmond: candidato evaluado, no contratado.'],
  ['herramientas.html', 'Taller', 'Presupuesto estimado y controles de calidad.'],
  ['galerias.html', 'Archivo visual', 'Renders y exploraciones anteriores.']
];
