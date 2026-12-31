/* Jornada: el mismo colegio a tres horas. Un decorado en 3D ya iluminado, la sombra del calado que se desliza
 * sobre el muro y la prenda, y un raso con fleco que cruza la cámara para cambiar de hora.
 * WebGL sin dependencias. La prenda se dibuja con su propia imagen: la luz la baña, el dibujo no cambia.
 *   const j = Jornada(canvas, { prenda: elemento, horas, quieto });
 *   j.listo falla si no llega la primera hora · j.pedir(i) trae otra · j.tiene(i) dice si ya está
 *   pierde() avisa de que el equipo descartó el lienzo: hay que crear otro
 *   j.ir(i, dir) · j.girar(bool) · j.mira(x, y) · j.revisar() · j.salir()
 */
function Jornada(canvas, { prenda, horas, quieto, primera = 0, pierde }) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: true, depth: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const TF = .5, OJO = .95;

  const CAMARA = `uniform vec3 ojo;uniform vec2 lente;
vec4 ver(vec3 p){vec3 c=p-ojo;float w=-c.z;return vec4(c.x/(${TF}*lente.x),c.y/${TF}+lente.y*w,0.,w);}`;

  /* El decorado, encajado a lo ancho; si sobra alto, el suelo continúa. Encima, sombra del calado y sombra de la prenda. */
  const SOL = `uniform sampler2D ds;uniform float haysol,t;uniform vec4 enc;
vec2 lugar(vec2 q){return vec2(.5+(q.x*.5)/enc.x,enc.z+(.5-q.y*.5)/enc.y);}
float calado(vec2 u){vec2 d=vec2(sin(t*.23)*.022+sin(t*.61)*.004,cos(t*.17)*.012);return mix(1.,texture2D(ds,clamp((u-.5)/1.07+.5+d,.004,.996)).r,haysol);}`;
  const FONDO = [`attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`, `precision highp float;varying vec2 q;
uniform sampler2D im,si;uniform vec4 hue;uniform vec2 mueve;uniform float giro,luzp,noche,pren;${SOL}
void main(){vec2 u=lugar(q)+mueve;vec3 c=texture2D(im,clamp(u,vec2(.001),vec2(.999))).rgb;c*=calado(u);
  vec2 g=(q-hue.xy)/hue.zw;g.x/=max(abs(cos(giro)),.06);float s=0.;for(int i=0;i<5;i++){float a=float(i)*1.2566;s+=texture2D(si,clamp(vec2(g.x+.5,.5-g.y)+vec2(cos(a),sin(a))*.022,0.,1.)).a;}
  c*=mix(vec3(1.),mix(vec3(.34,.39,.42),vec3(.36,.30,.34),noche),s*.2*pren);
  c*=mix(1.,luzp,noche*.9);gl_FragColor=vec4(c,1.);}`];

  /* Raso que ondea, con fleco */
  const TELA = [`attribute vec2 p;${CAMARA}uniform vec3 pos;uniform vec2 tam;uniform float t,onda,fase,espejo,gira;varying vec2 uv;varying vec3 n;varying float yy;
float al(vec2 a){float x=a.x*tam.x,y=a.y*tam.y;float k=onda*(.22+.78*a.y);
  return k*(.5*sin(x*1.35+t*2.4+fase-y*.5)+.3*sin(x*2.7-t*3.3+y*.9+fase*2.)+.13*sin(x*5.3+t*4.6+y*1.7));}
void main(){uv=p;float e=.012,h=al(p);n=normalize(vec3((al(p+vec2(e,0.))-h)/(-e*tam.x),(al(p+vec2(0.,e))-h)/(e*tam.y),1.));
  vec3 q=vec3((p.x-.5)*tam.x,-p.y*tam.y+.05*onda*sin(p.x*9.+t*2.6+fase)*p.y,h);float c=cos(gira),s=sin(gira);
  q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);q+=pos;yy=q.y;q.y*=espejo;gl_Position=ver(q);}`, `precision highp float;varying vec2 uv;varying vec3 n;varying float yy;
uniform sampler2D im;uniform float t,fleco,hilos,espejo,noche,niebla,liso;uniform vec3 color,oro,luz,ambi,aire;uniform vec3 dir;
void main(){vec3 b=liso>.5?color:texture2D(im,uv).rgb;float a=1.,br=1.;
  if(fleco>0.&&uv.y>1.-fleco){float f=(uv.y-1.+fleco)/fleco;float x=uv.x*hilos+sin(f*2.+t*2.8+uv.x*22.)*.35*f*f;float s=fract(x)-.5;
    float det=clamp(fwid(hilos),0.,1.);b=oro*mix(.80,.5+.75*(1.-abs(s)*2.),det);br=.35;
    a=f<.12?1.:mix(.85,smoothstep(.5,.34,abs(s)),det)*smoothstep(1.,.86,f+.12*sin(floor(x)*7.3));if(f<.12)b=oro*.72;}
  if(liso>1.5){float f=liso<2.5?1.-uv.x:uv.x,s=fract(uv.y*hilos+sin(f*3.+t*3.)*.3*f)-.5;b=oro*(f<.2?.7:.5+.75*(1.-abs(s)*2.));br=.35;a=f<.2?1.:smoothstep(.5,.3,abs(s))*smoothstep(1.,.85,f+.12*sin(floor(uv.y*hilos)*7.3));}
  vec3 m=normalize(n);float d=dot(m,dir);vec3 c=b*(ambi*.5+luz*(.06+.66*smoothstep(-.1,.95,d)));
  float sp=pow(max(0.,dot(normalize(dir+vec3(0.,0.,1.)),m)),26.);c+=mix(b,vec3(1.),.45)*luz*sp*.28*br;
  c+=b*luz*.16*pow(1.-abs(m.z),2.);c=mix(c,aire,niebla);
  float al=a;if(espejo<0.)al*=.34*exp(-max(yy,0.)*.42);gl_FragColor=vec4(c*al,al);}`.replace('void main', 'float fwid(float h){return 1.-niebla*2.2;}\nvoid main')];

  /* La prenda, sobre un plano rígido: la imagen no se deforma */
  const PRENDA = [`attribute vec2 p;${CAMARA}uniform vec3 pos;uniform vec2 tam;uniform float yaw;varying vec2 uv,q2;
void main(){float x=(p.x-.5)*tam.x,c=cos(yaw),s=sin(yaw);uv=vec2(c<0.?1.-p.x:p.x,p.y);vec3 q=vec3(x*c,-p.y*tam.y,-x*s)+pos;gl_Position=ver(q);q2=gl_Position.xy/gl_Position.w;}`, `precision highp float;varying vec2 uv,q2;uniform sampler2D im;uniform vec3 luz,ambi,canto;uniform vec3 dir;uniform float yaw,luzp,noche;uniform vec2 px;${SOL}
void main(){vec4 k=texture2D(im,uv);float nx=(uv.x-.5)*1.7,cs=cos(yaw)<0.?-1.:1.;vec3 n=normalize(vec3(nx+sin(yaw)*cs*.9,(.42-uv.y)*.9,1.));
  float d=max(0.,dot(n,dir));float so=calado(lugar(q2));vec3 c=k.rgb*(ambi*.62+luz*(.42+.95*d)*mix(.42,1.,so)*mix(1.,luzp,noche));
  float barre=exp(-pow((uv.x*.8+uv.y*.6-mod(t*.22,2.6)+.5)*5.,2.));c+=k.rgb*luz*barre*.55;
  float fuera=0.;for(int i=1;i<5;i++){fuera+=1.-texture2D(im,uv+vec2(dir.x*cs,-dir.y)*px*float(i)*2.2).a;}
  c+=canto*k.a*fuera*.25*.6*mix(.4,1.,so);
  float a=k.a;gl_FragColor=vec4(c,a);}`];

  const prog = ([v, f]) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([tipo, src]) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
    return { p, u };
  };
  const pon = (P, o) => { for (const k in o) { const u = P.u[k]; if (!u) continue; const v = o[k]; u[1] === gl.SAMPLER_2D ? gl.uniform1i(u[0], v) : typeof v === 'number' ? gl.uniform1f(u[0], v) : gl['uniform' + v.length + 'fv'](u[0], v); } };
  const pf = prog(FONDO), pt = prog(TELA), pg = prog(PRENDA);

  const buf = (datos, tipo = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(tipo, b); gl.bufferData(tipo, datos, gl.STATIC_DRAW); return b; };
  const NX = 56, NY = 22, v = [], ix = [];
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) v.push(x / NX, y / NY);
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const a = y * (NX + 1) + x; ix.push(a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1); }
  const bMalla = buf(new Float32Array(v)), bIx = buf(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER), bTodo = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));

  const textura = (img, mip) => {
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return x;
  };
  /* La silueta de la prenda, pequeña y desenfocada, es la que da sombra en el muro */
  const silueta = img => { const c = document.createElement('canvas'); c.width = 96; c.height = 128; const x = c.getContext('2d'); x.filter = 'blur(2px)'; x.drawImage(img, 8, 8, 80, 112); return textura(c); };
  let asp = 1, H = 1, W = 1, res = Math.min(devicePixelRatio || 1, 1.5), lente = -.1, lista = false;
  let i = primera, girada = 0, yaw = 0, t = 3, relevo = null, entra = 1, ancha = true, enc = [1, 1, 0, 0], bucle = 0, antes = 0, visible = true, helada = false, px = 0, py = 0, sx = 0, sy = 0, cu = 0, su = 0, activo = true;
  const tex = horas.map(() => ({}));
  const caja = (el, d) => { const r = el.getBoundingClientRect(), k = canvas.getBoundingClientRect(); const cx = (r.left + r.width / 2 - k.left) / k.width * 2 - 1, top = 1 - (r.top - k.top) / k.height * 2; return { x: cx * d * TF * asp, y: OJO + (top - lente) * d * TF, w: r.width / k.width * 2 * d * TF * asp, h: r.height / k.height * 2 * d * TF }; };
  let cp;
  function medir() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return; W = canvas.width = Math.round(r.width * res); H = canvas.height = Math.round(r.height * res); asp = r.width / r.height;
    cp = caja(prenda, 4); ancha = asp > .95;
    /* encaje: el decorado siempre entra entero a lo ancho, para no cortar el rótulo */
    const pr = ancha ? 2000 / 1125 : 1000 / 1852, alto = asp / pr; enc = [1, alto, Math.max(0, 1 - 1 / alto) * (ancha ? .45 : .12), 0];
    if (lista) cargar(ancha);
  }
  const malla = P => { gl.useProgram(P.p); gl.bindBuffer(gl.ARRAY_BUFFER, bMalla); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bIx); };
  const tira = () => gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);

  function dibujar() {
    if (!lista || gl.isContextLost()) return;
    const m = horas[i], f = tex[i][ancha ? 'c' : 'm'] || tex[i].c || tex[i].m; if (!f) return;
    const c = m.c ||= Object.fromEntries(['luz', 'ambi', 'canto'].map(k => [k, hex(m[k])]));
    const D = m.dir, ojo = [sx * .16, OJO + sy * .05, 0], cam = { ojo, lente: [asp, lente], t, enc: [enc[0], enc[1], enc[2], 0], ds: 1, haysol: f.s ? 1 : 0, noche: m.noche };
    /* de noche la farola parpadea al encenderse y luego apenas respira */
    const luzp = entra < 1 ? (entra < .12 || (entra > .2 && entra < .28) || (entra > .36 && entra < .4) ? .22 : 1) : .97 + .03 * Math.sin(t * 1.7);
    const q = Math.cos(yaw) < 0 && tex[i].b ? 'b' : 'a', T = tex[i][q], brinco = entra < 1 ? 1 + Math.sin(entra * 9) * Math.exp(-entra * 5) * .09 : 1, h = cp.h * brinco, w = h * T.r, fl = Math.sin(t * 1.05) * .035;
    const giro = yaw + Math.sin(t * .8) * .13 + sx * .22, py_ = cp.y + fl + (h - cp.h) / 2, k4 = 4 * TF;
    gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
    gl.useProgram(pf.p); gl.bindBuffer(gl.ARRAY_BUFFER, bTodo); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.s); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, f.s || f.x); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, f.x);
    pon(pf, { ...cam, im: 0, si: 2, giro, luzp, pren: 1, mueve: [sx * .006, -sy * .004], hue: [(cp.x - ojo[0]) / (k4 * asp) - D[0] * .15, (py_ - h / 2 - ojo[1]) / k4 + lente - D[1] * .11, w * 1.2 / (k4 * asp), h * 1.143 / k4] }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    /* La prenda */
    malla(pg); gl.bindTexture(gl.TEXTURE_2D, T.x);
    pon(pg, { ...cam, im: 0, pos: [cp.x, py_, -4], tam: [w, h], yaw: giro, luzp, luz: c.luz, ambi: c.ambi, canto: c.canto, dir: D, px: [1 / 700, 1 / 900] }); tira();
    /* Raso con fleco que cruza la cámara: detrás de él cambia la hora */
    if (relevo) {
      const s = horas[relevo.a], k = relevo.k, z = 1.7 * TF, an = z * asp * 2, x = relevo.dir * (1 - 2 * k) * an * 1.32, y = OJO + (1.3 - lente) * z, al = 2.9 * z;
      malla(pt);
      const com = { ...cam, im: 0, luz: hex('#FFF4DC'), ambi: hex('#8FA3AB'), dir: [-.5, .55, .67], aire: [0, 0, 0], oro: hex('#E9B92B'), espejo: 1, niebla: 0, noche: 0, gira: 0, t: t * 1.6, onda: .2, fase: 0, hilos: 1, liso: 1, fleco: 0 };
      pon(pt, { ...com, color: hex(s.tela), pos: [x, y, -1.7], tam: [an * 1.56, al] }); tira();
      /* fleco en los dos bordes que cruzan: la misma tela, girada un cuarto */
      for (const l of [-1, 1]) { pon(pt, { liso: l < 0 ? 2 : 3, hilos: 90, pos: [x + l * (an * .78 + .05), y, -1.69], tam: [.12, al] }); tira(); }
      pon(pt, { liso: 1, color: hex(s.filete), pos: [x, y - al * .4, -1.69], tam: [an * 1.56, al * .055] }); tira();
      pon(pt, { pos: [x, y - al * .47, -1.69], tam: [an * 1.56, al * .012] }); tira();
    }
  }
  function cuadro(ahora) {
    bucle = requestAnimationFrame(cuadro); const real = ahora - antes; if (real < 15) return; antes = ahora;
    /* Si el equipo no da abasto, baja la resolución (antes de dibujar, porque cambiarla borra el lienzo).
       Si con la mínima sigue muy lento, la escena se queda quieta y solo se redibuja al cambiar de prenda. */
    if (real < 1000) { cu++; su += real; }
    if (cu === 40 || su > 2500) {
      const media = su / cu; cu = su = 0;
      if (media > 34 && res > .6) { res = media > 70 ? .6 : Math.max(.6, res * .75); medir(); }
      else if (media > 70) { helada = true; revisar(); return; }
    }
    avanza(Math.min(real, 50) / 1000); dibujar();
  }
  function avanza(dt) {
    t += dt; sx += (px - sx) * Math.min(1, dt * 4); sy += (py - sy) * Math.min(1, dt * 4); if (entra < 1) entra = Math.min(1, entra + dt / 1.2);
    const meta = girada * Math.PI; yaw += (meta - yaw) * Math.min(1, dt * 4.6);
    if (relevo) { relevo.k += dt / 1.15; if (!relevo.hecho && relevo.k >= .5) { relevo.hecho = true; i = relevo.a; yaw = girada = 0; entra = 0; relevo.mitad?.(); } if (relevo.k >= 1) relevo = null; }
  }
  function revisar() {
    const andar = activo && lista && visible && !quieto() && !helada && !document.hidden;
    if (andar && !bucle) { antes = performance.now(); bucle = requestAnimationFrame(cuadro); }
    if (!andar && bucle) { cancelAnimationFrame(bucle); bucle = 0; }
    if (!andar && lista) { if (relevo) { i = relevo.a; relevo.hecho || relevo.mitad?.(); relevo = null; } yaw = girada * Math.PI; entra = 1; dibujar(); }
  }
  const imagen = src => { const m = new Image(); m.src = src; return m.decode().then(() => m); };
  const opcional = src => imagen(src).catch(() => null);
  /* Cada hora se carga por su cuenta y solo en el tamaño que toca. Sin decorado o sin frente, esa hora falla;
     sin sombra o sin espalda, se ve igual, solo que sin ellas. */
  const pedidos = {}, vestidas = {};
  const decorado = (j, an) => { const q = an ? 'c' : 'm', nombre = an ? 'computadora' : 'movil', m = horas[j]; return pedidos[q + j] ||= Promise.all([imagen(`vivo/decorado/${m.hora}-${nombre}.webp`), m.noche ? null : opcional(`vivo/decorado/${m.hora}-${nombre}-sombra.webp`)])
    .then(([x, s]) => { if (activo) { tex[j][q] = { x: textura(x), s: s && textura(s) }; if (lista) dibujar(); } }); };
  const vestir = j => vestidas[j] ||= imagen(horas[j].frente).then(a => { if (activo) tex[j].a = { x: textura(a), s: silueta(a), r: a.width / a.height }; });
  const espalda = j => horas[j].espalda ? opcional(horas[j].espalda).then(b => { if (b && activo) tex[j].b = { x: textura(b), s: silueta(b), r: b.width / b.height }; }) : null;
  const pedir = j => Promise.all([decorado(j, ancha), vestir(j)]).then(() => activo);
  const tiene = j => !!(tex[j].a && (tex[j].c || tex[j].m));
  const cargar = an => { horas.forEach((_, j) => { if (tiene(j)) decorado(j, an).catch(() => {}); }); };
  medir();
  /* Primero la hora que se ve; las demás, cuando ya hay algo en pantalla */
  const pintada = pedir(i).then(() => { if (!activo) return; lista = true; medir(); dibujar(); canvas.classList.add('pintado'); revisar(); });
  const listo = pintada.then(async () => {
    if (!activo) return;
    await espalda(i); for (let n = 1; n < horas.length; n++) { const j = (primera + n) % horas.length; await pedir(j).catch(() => {}); if (tiene(j)) await espalda(j); }
  });
  canvas.addEventListener('webglcontextlost', e => { if (!activo) return; e.preventDefault(); lista = false; revisar(); pierde?.(); });
  const ro = new ResizeObserver(() => { medir(); dibujar(); }); ro.observe(canvas); ro.observe(prenda);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }); io.observe(canvas);
  document.addEventListener('visibilitychange', revisar);
  return {
    listo, pintada, revisar, dibujar, avanza, pedir, tiene,
    mira(x, y) { px = x; py = y; },
    girar(si) { if (si && !tex[i].b) return false; girada = si ? 1 : 0; if (quieto() || helada) revisar(); },
    ir(a, dir = 1, mitad) { if (a === i && !relevo) return; if (quieto() || helada || !lista || !visible) { i = a; girada = 0; relevo = null; mitad?.(); revisar(); return; } relevo = { a, dir, k: 0, mitad }; },
    salir() { activo = false; revisar(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', revisar); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  };
}
const HORAS = [
  { hora: 'manana', frente: 'vivo/img/polo-frente.webp', espalda: 'vivo/img/polo-espalda.webp', tela: '#0E9464', filete: '#F8CE0E', luz: '#FFE9BD', ambi: '#C4E0FF', canto: '#FFF6DC', dir: [-.6, .41, .69], noche: 0 },
  { hora: 'tarde', frente: 'vivo/img/varsity-frente.webp', espalda: 'vivo/img/varsity-espalda.webp', tela: '#0E9464', filete: '#F8CE0E', luz: '#FFC890', ambi: '#A8B6E4', canto: '#FFD9A0', dir: [.79, .3, .56], noche: 0 },
  { hora: 'noche', frente: 'vivo/img/hoodie-frente.webp', espalda: 'vivo/img/hoodie-espalda.webp', tela: '#0E9464', filete: '#F8CE0E', luz: '#FFD08A', ambi: '#7C8FC0', canto: '#7FB2FF', dir: [0, .62, .78], noche: 1 }
];
