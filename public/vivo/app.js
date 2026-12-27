const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('main'), indice = $('.indice'), IDS = ['polo', 'varsity', 'hoodie'];
const COLOR = { polo: '#0B7A52', varsity: '#F1E6CC', hoodie: '#C9E6FC', insignia: '#0B806D' };
const AUTOR = 'Diseño original de Cristhian';
const NOTA = 'Modelos y prendas generados digitalmente. Ninguna prenda está fabricada todavía.';
const RASGOS = { polo: ['Jaguar tono sobre tono', 'Filo dorado', 'Para todos los días'], varsity: ['I gótica', 'Mangas crema', 'Laurel en la espalda'], hoodie: ['Capucha dorada', '2027 en la manga', 'El más cómodo'] };

/* ───────── Piezas ───────── */
const foto = ([n, w, h, alt], sizes, extra = '') => `<img src="assets/modelos/${n}-960.webp" srcset="assets/modelos/${n}-640.webp 640w,assets/modelos/${n}-960.webp 960w,assets/modelos/${n}-${w}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${extra}>`;
const recorte = (id, lado, extra = '', alt = `${PRENDAS[id].largo} ${lado === 'frente' ? 'de frente' : 'de espaldas'}`) => {
  const marco = id === 'polo' && lado === 'espalda', [w, h] = PRENDAS[id][lado];
  return `<img src="vivo/img/${id}-${lado}${marco ? '-marco' : ''}.webp" width="${w}" height="${h}" alt="${alt}" ${extra.includes('class=') ? extra : `${extra} class="${marco ? 'marco' : ''}"`}>`;
};
/* La prenda de una ficha: flota, se da la vuelta y recibe el sol. El Polo no gira: su espalda sale cortada en la imagen original. */
const cara = (id, lado, alt) => `<div class="cara" style="--silueta:url(${new URL(`vivo/img/${id}-${lado}.webp`, document.baseURI).href})">${recorte(id, lado, '', alt)}<span class="bano"><i></i></span></div>`;
/* Miniaturas de la portada: ancho de cada una a 168 px de alto */
const MINI = {polo: 131, varsity: 150, hoodie: 146};
const cuerpo = (id, activa = true) => `<div class="prenda ${activa ? 'activa' : ''}" data-id="${id}"><div class="flota" style="height:100%"><div class="giro">${cara(id, 'frente')}${id === 'polo' ? '' : cara(id, 'espalda', '')}</div></div></div>`;
const lados = quien => `<div class="seg" role="group" aria-label="Lado de ${quien}"><button type="button" data-lado="frente" aria-pressed="true">Frente</button><button type="button" data-lado="espalda" aria-pressed="false">Espalda</button></div>`;
const cinta = (palabras, extra = '') => `<div class="cinta cinta--cruzada" aria-hidden="true" ${extra}><div class="cinta__pista"><p>${palabras.map(p => `<span>${p}</span>`).join('')}</p></div></div>`;
const LUZ = '<canvas class="luz" aria-hidden="true"></canvas>', RASO = '<i class="raso" aria-hidden="true"></i>';
const PARO = '<button type="button" class="paro" data-quieto aria-label="Pausar movimiento"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pa" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="an" d="M7 4l13 8-13 8z"/></svg></button>';
/* Cuándo se lleva cada una. Los usos salen de la comparación de prendas. */
const PUESTAS = [
  ['polo', 'Para el salón', 'El de todos los días. El jaguar solo se nota de cerca.', PRENDAS.polo.foto2],
  ['varsity', 'Para las noches grandes', 'Ceremonias, noches y fotos, con el año en la espalda.', ['varsity-frente-espalda', 1312, 1199, 'Dos modelos digitales con la Varsity: ella de frente y él de espaldas, con «Promoción 2027» y la rama de laurel']],
  ['hoodie', 'Para el aire acondicionado', 'El más cómodo, con la capucha dorada por dentro.', PRENDAS.hoodie.hero]
];
const NOMBRES = ['hoodie-nombres', 1199, 1312, 'Dos modelos digitales con el Hoodie y un nombre de muestra bordado junto al bolsillo'];
const carrusel = fotos => `<div class="hondo"><ul class="hondo__riel" tabindex="0" aria-label="Fotos: desliza o usa las flechas">${fotos.map(([id, f]) => `<li data-mundo="${id}"><span class="hondo__pieza">${foto(f, '(min-width:600px) 380px, 68vw', 'loading="lazy"')}</span></li>`).join('')}</ul><div class="hondo__mando"><button class="saltarin saltarin--redondo" type="button" aria-label="Foto anterior">←</button><output aria-live="polite"></output><button class="saltarin saltarin--redondo" type="button" aria-label="Foto siguiente">→</button></div><p class="nota">${NOTA}</p></div>`;
/* Activas según la promoción. Son nombres cortos: los oficiales los confirma el colegio. */
const PARCHE = nombre => nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '-');
const ESPECIALIDADES = ['Electrónica', 'Tecnología Mecánica', 'Refrigeración', 'Marítimo', 'Informática', 'Electricidad', 'Construcción', 'Autotrónica', 'Fontanería', 'Soldadura', 'Ebanistería', 'Chapistería'];
const dias = () => Math.max(0, Math.ceil((new Date(2027, 2, 1) - new Date()) / 864e5));

/* ───────── Vistas ───────── */
const jugar = () => `<section class="w seccion"><h2>La promoción la hacemos entre todos</h2><div class="juego">
<article class="ficha-j pano alta" data-mundo="polo">${RASO}<span class="hueco-n" aria-hidden="true">Promo <i></i></span><div style="display:grid;gap:16px;justify-items:start"><h3>¿Cómo nos vamos a llamar?</h3><p>Todavía no tenemos nombre. Aquí se propondrá y se votará entre todos.</p><a class="saltarin" href="#participar">Cómo se elegirá</a></div></article>
<article class="ficha-j pano" data-mundo="oro">${RASO}<h3>¿Tienes otra idea?</h3><p>Mira cómo quedaría tu diseño. Todavía no se envía ni se publica.</p><a class="saltarin" href="comunidad.html">Preparar mi idea</a></article>
<article class="ficha-j pano" data-mundo="hoodie">${RASO}<span class="dias">${dias()}</span><p><strong>días para empezar 12.º</strong><br>Las clases empiezan el 1 de marzo de 2027.</p></article></div></section>`;

const vistas = {
  inicio: () => ['Inicio', `<section class="escena" data-mundo="polo" aria-roledescription="carrusel" aria-label="Las tres prendas"><canvas class="calle" role="img" aria-label="${PRENDAS.polo.largo} de frente"></canvas><div class="sitio-prenda"><img class="espera" src="vivo/img/polo-frente.webp" width="864" height="1105" alt="" fetchpriority="high"></div>
<div class="w escena-pie"><div class="placa-h"><h1 tabindex="-1">La promoción que se lleva puesta</h1><p>Tres diseños originales de Cristhian para la Promoción 2027.</p><div class="bts"><a class="saltarin" href="#coleccion">Ver las tres</a><a class="saltarin saltarin--claro" href="#participar">Participar</a></div></div>
<div class="elige" role="group" aria-label="Elegir prenda">${IDS.map((id, i) => `<button type="button" data-elige="${id}" aria-label="Mostrar ${PRENDAS[id].nombre}" aria-pressed="${!i}"><img src="vivo/img/${id}-mini.webp" width="${MINI[id]}" height="168" alt=""></button>`).join('')}${PARO}</div></div></section>
<div class="cintas">${cinta(['Polo', 'Varsity', 'Hoodie', 'Promoción 2027'], 'style="--fondo-cinta:#0B7A52;--texto-cinta:#fff"')}${cinta(['IPTCH ¡soy yo!', 'La Chorrera', 'Ipetechistas'], 'data-sentido="derecha" data-velocidad="95" style="--fondo-cinta:#fff;--texto-cinta:#0A4A33"')}</div>
<section class="w tuyas"><h2>Tres prendas, dibujadas desde cero</h2><p>Las diseñó Cristhian para su promoción. Son una propuesta estudiantil, no uniformes oficiales del colegio.</p></section>
<div class="pila3">${IDS.map(id => `<article class="lamina3 pano ${id}" data-mundo="${id}">${RASO}<div class="w"><div class="dice"><h3>${PRENDAS[id].nombre}</h3><p>${PRENDAS[id].corto}</p><ul class="rasgos">${RASGOS[id].map(r => `<li>${r}</li>`).join('')}</ul><a class="saltarin" href="#${id}">Ver ${PRENDAS[id].nombre} de cerca</a></div><div class="flota">${recorte(id, id === 'varsity' ? 'espalda' : 'frente', 'class="recorte" loading="lazy"')}</div><div class="polaroid">${foto(id === 'varsity' ? PRENDAS[id].foto2 : PRENDAS[id].hero, '(min-width:861px) 26vw, 104px', 'loading="lazy"')}</div></div></article>`).join('')}</div>
<section class="puestas" aria-labelledby="t-puestas"><h2 class="leer" id="t-puestas">Así se ven puestas</h2><div class="pliego">${PUESTAS.map(([id, t, d, f]) => `<article class="hoja" data-mundo="${id}"><div class="hoja-t">${RASO}<p class="hoja-n">${PRENDAS[id].nombre}</p><h3>${t}</h3><p>${d}</p></div>${foto(f, '(min-width:861px) 60vw, 100vw', 'loading="lazy"')}</article>`).join('')}</div><p class="w nota">${NOTA}</p></section>
<section class="colegio"><div class="w"><div class="estandarte pano">${RASO}<div class="escudo"><span class="rueda" aria-hidden="true"></span><img src="vivo/img/insignia-iptch.webp" width="960" height="960" loading="lazy" alt="Insignia del IPT de La Chorrera: un engranaje dorado con una rueda alada, herramientas, un átomo y un libro, entre ramas de laurel"></div></div><div class="dice"><h2>IPTCH ¡soy yo!</h2><ul class="lema" aria-label="Lema de la insignia"><li>Cultura</li><li>Trabajo</li><li>Progreso</li></ul><p>Así lo decimos los ipetechistas. Nuestro colegio es el Instituto Profesional y Técnico de La Chorrera.</p><p class="nota">La insignia es del colegio. Esta web la hacen los estudiantes y no es la oficial.</p></div></div></section>
<section class="w seccion oficios"><div class="cabeza"><h2>Doce especialidades, una sola promoción</h2><p class="mia" aria-live="polite">Toca la tuya.</p></div><ul class="muro">${ESPECIALIDADES.map((e, i) => `<li style="--n:${i}" data-mundo="${['polo', 'oro', 'hoodie', 'varsity'][(i + (i / 6 | 0)) % 4]}"><button type="button" class="pano" data-oficio="${e}" aria-pressed="false">${RASO}${e}</button></li>`).join('')}</ul></section>
${jugar()}
<section class="w" style="padding-bottom:var(--hueco)"><h2>Por dónde vamos</h2><ol class="etapas"><li class="ya"><h3>Diseño</h3><p>Estamos aquí. Los tres modelos están dibujados y aún pueden cambiar.</p></li><li><h3>Muestras</h3><p>Falta pedirlas para probar telas, tallas y color.</p></li><li><h3>Decisión</h3><p>Nada se fabrica hasta que la promoción lo decida.</p></li></ol></section>`],

  coleccion: () => ['Colección', `<section class="apertura baja" data-luz="calado">${LUZ}<div class="sitio-luz"></div><div class="w"><div class="placa"><h1 tabindex="-1">Colección</h1><p>Tres diseños originales de Cristhian para la Promoción 2027. Son una propuesta estudiantil, no uniformes oficiales del colegio.</p></div></div></section>
<section class="w seccion"><div class="cabeza"><h2>Lado a lado</h2>${lados('las tres prendas')}</div><div class="tres">${IDS.map(id => `<a class="loza pano" data-mundo="${id}" href="#${id}">${RASO}<div class="flota"><div data-render="${id}">${recorte(id, 'frente')}</div></div><h3>${PRENDAS[id].nombre}</h3></a>`).join('')}</div><p class="nota" style="margin-top:20px">Imágenes digitales del diseño. ${NOTA.split('. ')[1]}</p></section>
<section class="fotos" style="padding-bottom:var(--hueco)"><div class="w"><h2>Así se ven puestas</h2></div>${carrusel([...IDS.flatMap(id => [[id, PRENDAS[id].hero], [id, PRENDAS[id].foto2]]), ['varsity', PUESTAS[1][3]], ['hoodie', NOMBRES]].sort((a, b) => IDS.indexOf(a[0]) - IDS.indexOf(b[0])))}</section>
<section class="w" style="padding-bottom:var(--hueco)"><h2>En qué se diferencian</h2><table class="tabla"><thead><tr><td></td>${IDS.map(id => `<th scope="col">${PRENDAS[id].nombre}</th>`).join('')}</tr></thead><tbody>${COMPARA.map(([t, ...c]) => `<tr><th scope="row">${t}</th>${c.map((v, i) => `<td data-p="${PRENDAS[IDS[i]].nombre}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`]
};

IDS.forEach((id, n) => vistas[id] = () => {
  const p = PRENDAS[id], s = IDS[(n + 1) % 3];
  return [p.largo, `<section class="apertura" data-mundo="${id}" data-luz="calado">${LUZ}<h1 class="leer" tabindex="-1">${p.nombre}</h1><div class="palabra ${id}" aria-hidden="true">${p.nombre}</div><div class="prendas">${cuerpo(id, true)}</div>
<div class="w"><div class="t"><p>${p.intro}</p><p class="firma">${p.nombre}, ${AUTOR[0].toLowerCase() + AUTOR.slice(1)}</p></div>${id === 'polo' ? '' : '<button type="button" class="saltarin" data-gira>Darle la vuelta</button>'}</div></section>
<section class="w seccion" data-ficha="${id}" data-mundo="${id}"><div class="cabeza"><h2>De cerca</h2>${lados(p.largo)}</div>
<div class="lector"><div class="campo-l pano">${RASO}<div class="lamina"><div data-render="${id}">${recorte(id, 'frente')}</div>${p.puntos.map(([x, y, t], i) => `<button type="button" class="punto" data-i="${i}" style="left:${x}%;top:${y}%;--n:${i}" aria-label="${i + 1}. ${t}"><span>${i + 1}</span></button>`).join('')}</div></div>
<div><div class="explica" aria-live="polite"></div><div class="pasar"><button type="button" class="saltarin" data-paso="-1">Anterior</button><button type="button" class="saltarin" data-paso="1">Siguiente</button></div><ol class="indice-p">${p.puntos.map(([, , t], i) => `<li><button type="button" data-i="${i}"><i>${i + 1}</i>${t}</button></li>`).join('')}</ol></div></div></section>
<section class="w hecho"><div><h2>De qué estará hecho</h2><dl class="datos">${p.datos.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl><p class="nota">Todo lo de esta lista es una propuesta. Se confirma con fichas técnicas y muestras. ${NOTA}</p></div><div class="duo"><div class="polaroid">${foto(p.hero, '(min-width:861px) 26vw, 56vw', 'loading="lazy"')}</div><div class="polaroid">${foto(id === 'hoodie' ? NOMBRES : p.foto2, '(min-width:861px) 26vw, 56vw', 'loading="lazy"')}</div></div></section>
<a class="sigue pano" data-mundo="${s}" href="#${s}">${RASO}<span class="w"><b><small>Siguiente prenda</small>${PRENDAS[s].nombre}</b></span>${recorte(s, 'frente', 'loading="lazy"', '')}</a>`];
});
/* Votar y proponer todavía no guardan nada: aquí solo se explica, sin nombres ni resultados de ejemplo. */
vistas.participar = () => ['Participar', `<section class="p-cab" data-mundo="polo" data-luz="cartel">${LUZ}<div class="sitio-luz"></div><div class="w"><h1 tabindex="-1">Participar</h1><p>Votar y enviar propuestas está en preparación. Todavía no se recibe ni se guarda nada.</p></div></section>
<section class="w seccion prep"><div><h2>Así proponemos elegir el nombre</h2><p>Es una propuesta: las reglas todavía no están aprobadas. Lo único decidido es que se entrará con cuenta de Google.</p><ol class="pasos"><li><h3>Se proponen nombres</h3><p>La promoción todavía no tiene nombre. Saldrá de lo que propongan los estudiantes.</p></li><li><h3>Se revisan</h3><p>Alguien leería cada idea antes de que aparezca en público.</p></li><li><h3>Se vota</h3><p>Sería una vez por persona. Las reglas y las fechas se publicarán aquí antes de abrir.</p></li></ol></div>
<article class="ficha-j pano" data-mundo="oro">${RASO}<h3>¿Ya tienes una idea?</h3><p>Puedes ver cómo quedaría la tarjeta de tu prenda o parche. La imagen no sale de tu dispositivo.</p><a class="saltarin" href="comunidad.html">Preparar mi idea</a></article></section>`];

/* ───────── Portada: una jornada. Pasa solo por las tres prendas ───────── */
function escena(el) {
  let actual = 0, reloj = 0, vista = true, vuelta = false, calle = null, lienzo = $('.calle', el), caidas = 0, turno = 0;
  const espera = $('.espera', el), fuera = () => !el.isConnected;
  const nombrar = () => lienzo.setAttribute('aria-label', `${PRENDAS[IDS[actual]].largo} ${vuelta ? 'de espaldas' : 'de frente'}`);
  /* Sin WebGL, o si falta una imagen: las prendas sobre la foto del decorado */
  function sencilla() {
    if (el.classList.contains('sin-gl')) return;
    calle?.salir(); calle = null; vuelta = false; lienzo.remove(); espera.remove(); el.classList.add('sin-gl');
    el.insertAdjacentHTML('afterbegin', `<div class="prendas">${IDS.map((id, i) => cuerpo(id, i === actual)).join('')}</div>`);
  }
  function encender() {
    try { calle = Jornada(lienzo, { prenda: $('.sitio-prenda', el), horas: HORAS, quieto: Vivo.quieto, primera: actual, pierde: repetir }); } catch { calle = null; }
    if (!calle) return sencilla();
    const esta = calle; esta.listo.catch(() => { if (calle === esta && !fuera()) { sencilla(); soltar(main); seguir(); } });
    esta.pintada.then(() => { if (calle === esta) seguir(); }, () => {});
  }
  /* El teléfono puede descartar el lienzo para ahorrar memoria: se ve la prenda quieta y se crea otro */
  function repetir() {
    const viejo = calle; calle = null; vuelta = false; viejo?.salir();
    const nuevo = lienzo.cloneNode(); nuevo.classList.remove('pintado'); lienzo.replaceWith(nuevo); lienzo = nuevo; poner(); nombrar();
    if (++caidas > 3) return sencilla();
    setTimeout(() => { if (!fuera() && !calle) encender(); }, 600);
  }
  const poner = () => { espera.src = `vivo/img/${IDS[actual]}-frente.webp`; };
  function girar(si) {
    if (calle ? calle.girar(si) === false : !$('.prendas', el)) return false;
    if (!calle) $('.activa .giro', el).classList.toggle('vuelta', si);
    vuelta = si; nombrar();
  }
  async function mostrar(i, dir = 1) {
    if (i === actual) { turno++; return; }
    const mio = ++turno;
    if (calle && !calle.tiene(i)) {
      const esta = calle; let bien = true;
      try { await esta.pedir(i); } catch { bien = false; }
      if (mio !== turno || fuera()) return;
      if (!bien && calle === esta) sencilla();
    }
    actual = i; vuelta = false; el.dataset.mundo = IDS[i];
    $$('[data-elige]', el).forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    if (calle) calle.ir(i, dir); else if (el.classList.contains('sin-gl')) $$('.prenda', el).forEach((c, j) => c.classList.toggle('activa', j === i));
    if (espera.isConnected && !lienzo.classList.contains('pintado')) poner();
    nombrar(); seguir(4600);
  }
  /* Frente, espalda y siguiente. El Polo solo enseña el frente. */
  function seguir(espera = 4200) {
    clearTimeout(reloj);
    if (fuera() || !vista || Vivo.quieto() || document.hidden || (calle && !lienzo.classList.contains('pintado'))) return;
    reloj = setTimeout(() => { if (IDS[actual] !== 'polo' && !vuelta && girar(true) !== false) seguir(3000); else mostrar((actual + 1) % 3); }, espera);
  }
  $$('[data-elige]', el).forEach((b, i) => b.addEventListener('click', () => { mostrar(i, i > actual ? 1 : -1); seguir(8000); }));
  let x0 = null, y0;
  el.addEventListener('pointerdown', e => { x0 = e.target.closest('a,button') ? null : e.clientX; y0 = e.clientY; });
  el.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(e.clientY - y0)) { mostrar((actual + (d < 0 ? 1 : 2)) % 3, d < 0 ? 1 : -1); seguir(8000); } });
  el.addEventListener('pointermove', e => { if (!calle) return; const r = el.getBoundingClientRect(); calle.mira((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); }, { passive: true });
  new IntersectionObserver(([e]) => { vista = e.isIntersecting; seguir(); }).observe(el);
  alAquietar = () => { calle?.revisar(); seguir(); };
  alSalir = () => { clearTimeout(reloj); calle?.salir(); calle = null; };
  /* En móvil la prenda termina donde empiezan las miniaturas, ocupe lo que ocupe el texto */
  const pie = $('.escena-pie', el), hueco = () => el.style.setProperty('--pie', `${pie.offsetHeight + 8}px`); hueco(); new ResizeObserver(hueco).observe(pie);
  const ya = () => soltar(main);
  if (espera.complete) ya(); else ['load', 'error'].forEach(e => espera.addEventListener(e, ya, { once: true }));
  addEventListener('scroll', ya, { once: true, passive: true });
  encender(); seguir();
}
/* La prenda se inclina hacia el puntero. */
function inclinar(el) {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const capa = $('.prendas', el);
  el.addEventListener('pointermove', e => { if (Vivo.quieto()) return; const r = el.getBoundingClientRect(); capa.style.transition = 'transform 500ms var(--salida)'; capa.style.transform = `perspective(1100px) rotateY(${((e.clientX - r.left) / r.width - .5) * 22}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 12}deg)`; });
  el.addEventListener('pointerleave', () => capa.style.transform = '');
}

/* ───────── Ficha ───────── */
function marcar(i) {
  const f = $('[data-ficha]'), P = PRENDAS[f.dataset.ficha].puntos; i = (i + P.length) % P.length;
  const [, , t, d, ok] = P[i];
  f.dataset.i = i; $$('[data-i]', f).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
  $('.explica', f).innerHTML = `<h3>${t}</h3><p>${d}</p><p class="sello ${ok ? 'si' : ''}">${ok ? 'Decidido' : 'En propuesta'}</p>`;
}
function girar(lado) {
  $$('[data-lado]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lado === lado));
  $$('[data-render]').forEach(d => d.innerHTML = recorte(d.dataset.render, lado));
  $$('.punto').forEach(b => b.hidden = lado === 'espalda');
  const f = $('[data-ficha]'); if (!f) return;
  $$('.indice-p,.pasar', f).forEach(e => e.hidden = lado === 'espalda');
  if (lado === 'espalda') $('.explica', f).innerHTML = `<h3>La espalda</h3><p>${PRENDAS[f.dataset.ficha].datos.find(d => d[0] === 'Espalda')[1]}</p><p class="sello">En propuesta</p>`; else marcar(0);
}

/* ───────── Rutas ───────── */
const alturas = {}; let actual, atras = false, navegando = false, alAquietar = null, alSalir = null, viaje = null;
function montar(id) {
  const l = $('.luz', main), lugar = l?.closest('[data-luz]');
  if (l) { Escena.luz(l, lugar.dataset.luz, $('.prendas,.sitio-luz', lugar)); alSalir = () => l.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext(); }
  if ($('.cinta', main)) Vivo.cintas();
  if ($('.hondo', main)) {
    Vivo.carrusel($('.hondo', main));
    /* En pantallas anchas empieza en la segunda foto, para no dejar un hueco a la izquierda. */
    if (innerWidth > 860) { const r = $('.hondo__riel', main), f = r.children[1]; r.scrollTo({ left: f.offsetLeft - (r.clientWidth - f.offsetWidth) / 2, behavior: 'instant' }); }
  }
  if ($('.escena', main)) escena($('.escena', main));
  const esc = $('.apertura:not(.baja)', main); if (esc) inclinar(esc);
  if ($('[data-ficha]')) marcar(0);
}
/* Con internet lento el navegador pide pronto hasta las fotos «lazy». En Inicio esperan a que se vea la prenda
   de la portada, o a que alguien baje. */
const aplazar = html => html.replace(/<img [^>]*loading="lazy"[^>]*>/g, i => i.replace(/ (src|srcset)=/g, ' data-$1='));
function soltar(el) { $$('img[data-src]', el).forEach(i => { if (i.dataset.srcset) i.srcset = i.dataset.srcset; i.src = i.dataset.src; delete i.dataset.src; delete i.dataset.srcset; }); }
function pintar(primera) {
  const id = vistas[location.hash.slice(1)] ? location.hash.slice(1) : location.hash === '#participa' ? 'participar' : 'inicio';
  if (id === actual) return;
  actual = id; alAquietar = null; const vuelve = atras; atras = false;
  const [titulo, html] = vistas[id]();
  const cambia = () => {
    alSalir?.(); alSalir = null;
    main.innerHTML = id === 'inicio' ? aplazar(html) : html; document.title = id === 'inicio' ? 'IPTCH · Promoción 2027' : `${titulo} · IPTCH Promoción 2027`;
    const grupo = IDS.includes(id) ? 'coleccion' : id;
    $$('[data-ir]').forEach(a => a.dataset.ir === id || a.dataset.ir === grupo ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('meta[name=theme-color]').content = COLOR[$('[data-mundo]', main)?.dataset.mundo] || '#0B7A52';
    if (indice.open) indice.close();
    montar(id);
    if (!primera) { $('h1', main).focus({ preventScroll: true }); scrollTo({ top: vuelve ? alturas[id] || 0 : 0, behavior: 'instant' }); }
    /* La foto que se tocó viaja hasta la ficha. */
    if (viaje) { viaje.style.viewTransitionName = ''; const c = $('.apertura .prenda .cara img', main); if (c && viaje.dataset.va === id) { c.style.viewTransitionName = 'prenda'; setTimeout(() => c.style.viewTransitionName = '', 900); } viaje = null; }
  };
  if (viaje && !primera && document.startViewTransition && !Vivo.quieto()) { const v = document.startViewTransition(cambia); v.ready.catch(() => {}); v.finished.catch(() => {}); } else cambia();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) { if (e.target === indice) indice.close(); return; }
  if (b.matches('a[href^="#"]')) {
    const va = b.hash.slice(1); alturas[actual] = scrollY; if (va === actual) { indice.open && indice.close(); scrollTo(0, 0); } else navegando = true;
    if (IDS.includes(va) && va !== actual) { const img = b.matches('.loza,.sigue') ? $('img', b) : $('.recorte', b.closest('.lamina3') || b); if (img) { img.style.viewTransitionName = 'prenda'; img.dataset.va = va; viaje = img; } }
  }
  if (b.id === 'saltar') $('h1', main).focus();
  if (b.dataset.i || b.dataset.paso) $('.lamina').classList.add('visto');
  if (b.dataset.i) marcar(+b.dataset.i);
  if (b.dataset.paso) marcar(+$('[data-ficha]').dataset.i + +b.dataset.paso);
  if (b.dataset.lado) girar(b.dataset.lado);
  if (b.dataset.oficio) {
    const era = b.getAttribute('aria-pressed') === 'true';
    $$('[data-oficio]').forEach(x => x.setAttribute('aria-pressed', x === b && !era));
    $('.mia').innerHTML = era ? 'Toca la tuya.' : `<img src="assets/parches/${PARCHE(b.dataset.oficio)}-320.webp" width="320" height="320" alt="Parche propuesto de ${b.dataset.oficio}"><span>Soy de ${b.dataset.oficio}. <b>IPTCH ¡soy yo!</b> <a href="parches.html">Ver los doce parches</a></span>`;
    $('.mia').classList.toggle('con-parche', !era);
  }
  if (b.matches('[data-gira]')) $('.apertura .giro').classList.toggle('vuelta');
  if (b.matches('[data-abre]')) indice.showModal();
  if (b.matches('.x')) indice.close();
  if (b.matches('[data-quieto]')) aquietar(!document.body.classList.contains('quieto'));
});
/* Todo lo que se mueve sin parar se puede detener, y la elección se recuerda. */
function aquietar(si) {
  document.body.classList.toggle('quieto', si);
  const t = si ? 'Activar movimiento' : 'Pausar movimiento'; $$('.quietud').forEach(b => b.textContent = t); $$('.paro').forEach(b => b.setAttribute('aria-label', t));
  try { localStorage.setItem('iptch-quieto', si ? '1' : ''); } catch {}
  alAquietar?.();
}
let guardado = ''; try { guardado = localStorage.getItem('iptch-quieto'); } catch {}
if (guardado === '1') document.body.classList.add('quieto');
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if (actual) alturas[actual] = scrollY; }, { passive: true });
document.addEventListener('visibilitychange', () => alAquietar?.());
addEventListener('hashchange', () => { atras = !navegando; navegando = false; pintar(); });
$('.registro').innerHTML = PAGINAS.map(([u, t, d]) => `<a href="${u}"><b>${t}</b>${d}</a>`).join('');
pintar(true);
aquietar(guardado === '1');
