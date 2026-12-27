/*
 * Estudios de la portada: la misma coreografía con cinco tratamientos de luz, material y composición.
 * Escena.luz(canvas, estudio) pinta el fondo en WebGL; Escena.chispas(canvas) lanza las chispas del taller.
 * Todo se detiene con «quieto» en <body>, con movimiento reducido, fuera de pantalla y en segundo plano.
 */
(() => {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const quieto = () => reducido.matches || document.body.classList.contains("quieto");
  const avisos = new Set();
  const avisar = () => avisos.forEach((f) => f());
  reducido.addEventListener("change", avisar);
  document.addEventListener("visibilitychange", avisar);
  new MutationObserver(avisar).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  /* Uniformes comunes: tam y foco en píxeles del lienzo; foco.z = media altura de la prenda;
     golpe = segundos desde el último cambio de prenda; dedo = posición suavizada del puntero, de -1 a 1. */
  const COMUN = `precision highp float;
uniform vec2 tam;uniform vec3 foco;uniform float brillo;uniform float t;uniform float golpe;uniform vec2 dedo;
uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform vec3 c4;
float azar(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+vec2(1.,1.)),f.x),f.y);}
`;
  const FRAGMENTOS = {
    /* c1 muro al sol, c2 muro en sombra, c3 franja baja, c4 suelo. El sol pasa por un muro de bloques calados y por las ramas. */
    calado: `
float hojas(vec2 p){
  p+=vec2(sin(t*.7+p.y*1.3),cos(t*.55+p.x))*.13;
  return smoothstep(.36,.60,ruido(p*2.2+vec2(t*.10,0.))*.68+ruido(p*5.1-vec2(t*.16,t*.07))*.36);
}
float bloque(vec2 s,float b){
  vec2 k=abs(fract(s)-.5);
  float marco=smoothstep(.40+b,.40-b,max(k.x,k.y));       /* hueco cuadrado */
  float cruz=smoothstep(.045-b,.045+b,abs(k.x-k.y));      /* aspa del bloque */
  return marco*cruz;
}
void main(){
  vec2 g=gl_FragCoord.xy,p=(g-foco.xy)/foco.z;
  float suelo=-1.10,zoc=-.52;
  vec2 q=p;float d=max(0.,suelo-p.y);
  if(d>0.)q=vec2(p.x/(1.+d*.9),suelo-d*1.7);
  vec2 s=vec2(q.x+q.y*.46-dedo.x*.10+sin(t*.11)*.22,q.y-q.x*.20+dedo.y*.06+t*.012);
  float ancho=sin(t*.11)*.2;
  float ventana=smoothstep(-2.5,-2.2,s.x)*(1.-smoothstep(1.5,1.7,s.x+ancho));
  float sol=ventana*bloque(s*2.3,.05)*mix(.25,1.,hojas(s*1.15));
  sol=mix(sol,1.,.55*exp(-golpe*2.2)*step(.001,golpe));
  vec3 c=mix(c2,c1,sol);
  vec3 bajo=mix(c3*.62,c3*1.1,sol);
  if(q.y<zoc)c=bajo;
  if(d>0.){
    c=mix(c4*.62,c4*1.35,sol*.8);
    c=mix(c,bajo,.35*exp(-d*3.5));
    c=mix(c,vec3(.95,.76,.20)*(.62+.5*sol),smoothstep(.022,.014,abs(d-.17-p.x*.03)));   /* raya amarilla de la cancha */
  }
  c*=1.-.45*smoothstep(.05,0.,abs(p.y-suelo));
  c*=1.-.26*smoothstep(1.2,3.4,length(p*vec2(.8,1.)));
  gl_FragColor=vec4(c+ruido(g*.35)*.035+ruido(q*3.)*.05-.04,1.);
}`,
    /* c1 luz del arco, c2 plancha, c3 luz de relleno, c4 brasa */
    taller: `
void main(){
  vec2 g=gl_FragCoord.xy,p=(g-foco.xy)/foco.z;
  vec2 arco=vec2(.98,-.80);
  /* Oscila despacio, sin destellos: menos de tres cambios por segundo. */
  float pulso=.80+.13*sin(t*5.1)*sin(t*1.7)+.55*exp(-golpe*1.6)*step(.001,golpe);
  float cep=ruido(vec2(p.x*3.,g.y*.55))*.6+ruido(vec2(p.x*9.,g.y*1.1))*.4;
  float d=length((p-arco)*vec2(.75,1.));
  float luz=pulso/(1.+d*d*3.2);
  float raya=exp(-abs(p.x-arco.x)*1.1)*pulso;
  vec3 c=c2*(.35+.5*cep);
  c+=c1*luz*(.18+.62*cep*cep);
  c+=c1*raya*cep*cep*.16;
  /* Contraluz verde desde arriba a la izquierda */
  float l=1./(1.+pow(length(p-vec2(-1.5-dedo.x*.2,1.3)),2.)*1.3);
  c+=c3*l*(.35+.75*cep);
  /* Juntas y remaches de la plancha */
  vec2 k=abs(fract(p*vec2(.62,.5)+vec2(.5,.22))-.5);
  c*=1.-.6*smoothstep(.492,.499,max(k.x,k.y));
  /* Humo que sube iluminado */
  vec2 h=vec2(p.x*1.3-.3*sin(p.y+t*.2),p.y*.8-t*.22);
  float humo=ruido(h*1.5)*.6+ruido(h*3.3+t*.1)*.4;
  c+=mix(c1,c3,.4)*smoothstep(.45,.95,humo)*luz*.55;
  c+=c4*exp(-d*3.4)*pulso*.6;
  c+=vec3(1.)*exp(-d*14.)*pulso;
  c*=smoothstep(-2.6,-.9,p.y)*.55+.45;
  gl_FragColor=vec4(c,1.);
}`,
    /* c1 brillo, c2 latón medio, c3 latón hondo, c4 lo que se refleja (verde) */
    laton: `
void main(){
  vec2 p=(gl_FragCoord.xy-foco.xy)/foco.z;
  float r=length(p),a=atan(p.y,p.x);
  float R=1.62;
  /* Perfil de la campana: borde enrollado, copa y garganta */
  float u=r/R;
  float copa=pow(clamp(u,0.,1.),.55);
  /* Reflejos del torneado: haces en ángulo que giran */
  float g=t*.16+dedo.x*.7+copa*.9;
  float h1=pow(.5+.5*cos(a*2.-g*2.),7.);
  float h2=pow(.5+.5*cos(a*3.+g*1.3+1.4),14.);
  float h3=pow(.5+.5*cos(a-g*.7-2.1),3.);
  float torno=ruido(vec2(r*90.,a*1.2))*.5+ruido(vec2(r*230.,3.))*.5;
  vec3 c=mix(c3,c2,copa*.75+h3*.4);
  c=mix(c,c4,.62*smoothstep(.35,.95,.5+.5*sin(a*2.+g+copa*5.))*(1.-h1));
  c+=c1*(h1*.62+h2*.30)*(.72+.45*torno)*smoothstep(.05,.6,u);
  c*=.86+.2*torno;
  /* Garganta en sombra tras la prenda: la separa del fondo */
  c*=mix(.42,1.,smoothstep(.10,.62,u));
  /* Onda del cambio de prenda */
  float o=(u-golpe*1.5)*7.;c+=c1*exp(-o*o)*.75*exp(-golpe*1.6)*step(.001,golpe);
  /* Borde enrollado y fondo */
  float b=(u-1.)/.045;
  vec3 borde=mix(c3,c1,pow(clamp(1.-abs(b+.15),0.,1.),1.6)*(.45+.55*h1+.3*h3));
  c=mix(c,borde,step(abs(b),1.));
  if(u>1.045){
    float s=exp(-(u-1.045)*5.);
    c=mix(c4,vec3(1.),.72*smoothstep(.3,.8,ruido(p*vec2(.8,1.7)+t*.05)*.7+ruido(p*vec2(2.1,4.)-t*.03)*.3))*(1.-.30*s);
  }
  gl_FragColor=vec4(c,1.);
}`,
    /* c1 cielo, c2 bruma del horizonte, c3 calle, c4 estandarte */
    formacion: `
void main(){
  vec2 p=(gl_FragCoord.xy-foco.xy)/foco.z;
  float hor=.10;vec3 c;
  if(p.y>hor){
    float k=clamp((p.y-hor)/1.3,0.,1.);
    float nube=ruido(vec2(p.x*.9+t*.05,p.y*2.6))*.6+ruido(vec2(p.x*2.3-t*.03,p.y*6.))*.4;
    c=mix(c2,c1,k*.9);
    c=mix(c,vec3(.98),smoothstep(.35,.75,nube)*.75);
  }else{
    float z=.62/(hor-p.y+.012),x=p.x*z;
    c=mix(c3,c2,clamp(z*.05-.05,0.,.8));
    c*=.86+.2*ruido(vec2(x*7.,z*7.+t*3.4));
    float av=z+t*.55;                              /* la calle viene hacia quien mira, al paso */
    float cruz=smoothstep(.11,.08,abs(fract(av*.5)-.5))*smoothstep(9.,2.,z);
    c=mix(c,vec3(.97,.78,.22),cruz*step(abs(x),.09)*.9);
    c=mix(c,vec3(.97),smoothstep(.09,.05,abs(abs(x)-1.9))*.75);
    c*=.82+.3*smoothstep(0.,.9,length((p-vec2(0.,-.98))*vec2(.8,3.2)));   /* sombra bajo la prenda */
  }
  /* Estandarte: paño con fleco que ondea sobre la escena */
  float on=sin(p.x*2.3-t*1.5)*.055+sin(p.x*4.9-t*2.3)*.022;
  float bajo=.66+on+.03*sin(t*.5)-.5*exp(-golpe*2.6)*step(.001,golpe)*.35;
  if(p.y>bajo){
    float pl=cos(p.x*2.3-t*1.5+p.y*1.1)*.6+cos(p.x*4.9-t*2.3+p.y*2.)*.4;
    vec3 tela=c4*(.80+.26*pl)+vec3(.9,1.,.9)*pow(max(pl,0.),4.)*.10;
    float f=p.y-bajo;
    float hilo=.62+.5*ruido(vec2(p.x*46.,2.));
    vec3 oro=vec3(.93,.70,.25)*(.72+.35*pl);
    tela=mix(tela,oro*hilo,smoothstep(.092,.078,f));
    tela=mix(tela,oro*1.08,smoothstep(.016,.007,abs(f-.125)));
    c=mix(c,tela,smoothstep(0.,.014,f));
  }else c*=1.-.22*exp(-(bajo-p.y)*9.);
  gl_FragColor=vec4(c,1.);
}`,
    /* c1 luz, c2 fondo, c3 rebote, c4 polvo. Dos haces que cruzan el aire de un gimnasio a oscuras. */
    haz: `
float cono(vec2 p,vec2 o,float ang,float ab){
  vec2 d=p-o;float a=atan(d.x,-d.y)-ang,r=length(d);
  return exp(-a*a/(ab*ab))*(1./(1.+r*.42));
}
float mota(vec2 p,float k){
  p=p*k+vec2(sin(t*.22+k)*.5,-t*.10*sqrt(k));vec2 i=floor(p),f=fract(p)-.5;
  float h=azar(i+k);vec2 o=vec2(azar(i+7.),azar(i+3.))-.5;
  return smoothstep(.055*h+.02,0.,length(f-o*.7))*(.4+.6*sin(t*1.3+h*40.))*step(.45,h);
}
void main(){
  vec2 p=(gl_FragCoord.xy-foco.xy)/foco.z;
  float a=sin(t*.42)*.22+dedo.x*.16,b=sin(t*.34+2.)*.24+dedo.x*.12;
  float e=1.+.9*exp(-golpe*1.8)*step(.001,golpe);
  float l1=cono(p,vec2(-1.5,2.1),.62+a,.21)*1.7,l2=cono(p,vec2(1.6,2.2),-.60+b,.19)*1.6,l3=cono(p,vec2(0.,2.6),b*.4,.34)*.8;
  float l=(l1+l2+l3)*e;
  float niebla=.62+.5*ruido(p*1.7+vec2(t*.11,-t*.05))*ruido(p*3.9-vec2(t*.07,0.))*2.;
  vec3 c=c2*(.55+.35*smoothstep(-1.4,1.6,p.y));
  c+=mix(c3,c1,clamp(l*.8,0.,1.))*l*niebla*.72;
  c+=c4*(mota(p,5.)+mota(p+3.1,8.)*.8+mota(p-1.7,13.)*.6)*clamp(l*1.5,.03,1.);
  /* Suelo pulido: recoge la luz de los haces */
  float s=-1.0-p.y;
  if(s>0.){vec2 m=vec2(p.x,-1.0+s*1.6);float r=cono(m,vec2(-1.5,2.1),.62+a,.24)+cono(m,vec2(1.6,2.2),-.60+b,.22);c=c2*.5+mix(c3,c1,.35)*r*e*.55*exp(-s*1.1)*(.8+.4*ruido(vec2(p.x*26.,s*4.)));}
  gl_FragColor=vec4(c,1.);
}`,
    /* c1 fondo, c2 engranaje grande, c3 engranaje chico, c4 trama */
    cartel: `
float rueda(vec2 p,float radio,float n,float giro){
  float r=length(p),a=atan(p.y,p.x)+giro;
  float d=clamp(cos(a*n)*2.6+.5,0.,1.);
  return r-radio*(.90+.10*d);
}
float borde(float d){return smoothstep(.006,-.006,d);}
void main(){
  vec2 g=gl_FragCoord.xy,p=(g-foco.xy)/foco.z;
  float w=t*.22+.5*(1.-exp(-golpe*3.))*step(.001,golpe);
  vec3 c=c1;
  /* Rayos que laten */
  float ray=step(.5,fract(atan(p.y,p.x)*3.8197-w*.35));
  c=mix(c,c1*.90,ray);
  vec2 chico=vec2(1.60,-.58);
  float G=rueda(p,1.13,18.,w),C=rueda(p-chico,.70,11.,-w*18./11.+.14);
  /* Sombra desplazada: segunda tinta fuera de registro */
  c=mix(c,c1*.62,borde(rueda(p-vec2(.07,-.07),1.13,18.,w)));
  c=mix(c,c3,borde(C));
  c=mix(c,c1,borde(length(p-chico)-.27));
  c=mix(c,c2,borde(G));
  c=mix(c,c1,borde(abs(length(p)-.90)-.018));
  /* Trama de puntos que crece hacia abajo y sigue al puntero */
  vec2 q=mat2(.866,-.5,.5,.866)*g/(foco.z*.052);
  float tono=clamp(-p.y*.62+.10+p.x*.16+dedo.y*.12+.10*sin(t*1.1+p.x*2.),0.,1.);
  float pt=length(fract(q)-.5);
  c=mix(c,c4,smoothstep(.02,-.05,pt-tono*.62));
  gl_FragColor=vec4(c,1.);
}`
  };
  /* Resolución de partida de cada estudio; el resto usa 0,5. */
  const FINO = { cartel: 0.8, formacion: 0.75, laton: 0.75 };

  const color = (() => {
    const x = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    return (v) => { x.fillStyle = v.trim() || "#888"; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n / 255); };
  })();

  function luz(canvas, estudio, objetivo) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) { canvas.hidden = true; return { cambiar() {}, relevar(_, al) { al?.(); }, medir() {}, golpear() {}, estado: { anda: false, webgl: false } }; }
    const hechos = {};
    let nombre = estudio, u, pr, escala, brillo = 1, relevo = null, bucle = 0, antes = 0, t = 6, golpe = 0, visible = false, n = 0, suma = 0, helada = false;
    let meta = [], cols = [];
    const dedo = [0, 0], hacia = [0, 0];
    const leer = () => { const e = getComputedStyle(canvas); return ["--c1", "--c2", "--c3", "--c4"].map((k) => color(e.getPropertyValue(k))); };
    const parte = (tipo, codigo) => {
      const s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(nombre, gl.getShaderInfoLog(s));
      return s;
    };
    function preparar() {
      if (hechos[nombre]) { [pr, u] = hechos[nombre]; gl.useProgram(pr); return; }
      pr = gl.createProgram();
      const codigo = COMUN + FRAGMENTOS[nombre].replace(/gl_FragColor=vec4\((.+),1\.\);/, "gl_FragColor=vec4(($1)*brillo,1.);");
      for (const [tipo, texto] of [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, codigo]]) { const s = parte(tipo, texto); gl.attachShader(pr, s); gl.deleteShader(s); }
      gl.bindAttribLocation(pr, 0, "p");
      gl.linkProgram(pr);
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      u = Object.fromEntries(["tam", "foco", "brillo", "t", "golpe", "dedo", "c1", "c2", "c3", "c4"].map((k) => [k, gl.getUniformLocation(pr, k)]));
      hechos[nombre] = [pr, u];
    }
    let foco = [0, 0, 1];
    function medir() {
      const e = escala * (nombre === "cartel" ? Math.min(devicePixelRatio, 1.5) : 1);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * e));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * e));
      const a = canvas.getBoundingClientRect(), b = objetivo.getBoundingClientRect();
      foco = [(b.left + b.width / 2 - a.left) * e, (a.bottom - b.top - b.height / 2) * e, (b.height / 2) * e];
    }
    function dibujar() {
      if (gl.isContextLost()) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.tam, canvas.width, canvas.height);
      gl.uniform3fv(u.foco, foco);
      gl.uniform1f(u.brillo, brillo);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.golpe, golpe);
      gl.uniform2fv(u.dedo, dedo);
      cols.forEach((c, i) => gl.uniform3fv(u["c" + (i + 1)], c));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function cuadro(ahora) {
      bucle = requestAnimationFrame(cuadro);
      const real = ahora - antes;
      if (real < 30) return;
      antes = ahora;
      const dt = Math.min(real, 60) / 1000;
      t += dt;
      if (golpe) { golpe += dt; if (golpe > 4) golpe = 0; }
      /* Relevo: la luz baja, cambia el lugar a oscuras y vuelve a subir. */
      if (relevo) { brillo -= dt / 0.24; if (brillo <= 0) { brillo = 0; const f = relevo; relevo = null; f(); } } else if (brillo < 1) brillo = Math.min(1, brillo + dt / 0.55);
      dedo.forEach((v, i) => { dedo[i] += (hacia[i] - v) * Math.min(1, dt * 4); });
      cols = cols.map((c, i) => c.map((v, j) => v + (meta[i][j] - v) * Math.min(1, dt * 5)));
      dibujar();
      if (real < 250) { n++; suma += real; }
      if (n === 45) { if (suma / n > 48) { if (escala > 0.2) { escala /= 2; medir(); } else { helada = true; revisar(); } } n = suma = 0; }
    }
    function revisar() {
      const andar = visible && !quieto() && !helada && !document.hidden && !gl.isContextLost();
      if (andar && !bucle) { antes = performance.now(); bucle = requestAnimationFrame(cuadro); }
      if (!andar) { cancelAnimationFrame(bucle); bucle = 0; golpe = 0; brillo = 1; if (relevo) { const f = relevo; relevo = null; f(); return; } cols = meta; dibujar(); }
    }
    function cambiar(otro = nombre) {
      if (otro !== nombre || !pr) { nombre = otro; escala = FINO[nombre] || 0.5; helada = false; n = suma = 0; preparar(); medir(); cols = leer(); }
      meta = leer();
      revisar();
    }
    cambiar();
    new ResizeObserver(() => { medir(); dibujar(); }).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }).observe(canvas);
    avisos.add(revisar);
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); revisar(); });
    canvas.addEventListener("webglcontextrestored", () => { Object.keys(hechos).forEach((k) => delete hechos[k]); pr = null; cambiar(); });
    canvas.parentElement.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); hacia[0] = ((e.clientX - r.left) / r.width) * 2 - 1; hacia[1] = 1 - ((e.clientY - r.top) / r.height) * 2; }, { passive: true });
    /** Cambia de lugar con un apagón breve; «al» se ejecuta a oscuras, para cambiar clases y prenda. */
    const relevar = (otro, al = () => {}) => { const f = () => { al(); cambiar(otro); }; if (bucle) { if (relevo) relevo(); relevo = f; } else f(); };
    return { cambiar, relevar, medir() { medir(); dibujar(); }, golpear() { if (bucle) golpe = 0.01; }, get estado() { return { anda: !!bucle, escala, helada, webgl: true }; } };
  }

  /* Chispas del taller: caen con gravedad, rebotan una vez y se apagan. */
  function chispas(canvas, objetivo) {
    const x = canvas.getContext("2d"), vivas = [];
    let bucle = 0, antes = 0, activa = false, visible = false, resto = 0, sitio = [0, 0, 1];
    const medir = () => {
      canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight;
      const a = canvas.getBoundingClientRect(), b = objetivo.getBoundingClientRect(), m = b.height / 2;
      sitio = [b.left + b.width / 2 - a.left + 0.98 * m, b.top + m - a.top + 0.8 * m, m];
    };
    const nacer = (fuerza) => {
      if (vivas.length > 150) return;
      const a = -Math.PI / 2 - 0.35 + (Math.random() - 0.5) * 2.5, v = (0.5 + Math.random() * 1.7) * sitio[2] * fuerza;
      vivas.push({ x: sitio[0], y: sitio[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 0.5 + Math.random() * 0.9, edad: 0, g: 1 + Math.random() * 1.4 });
    };
    function cuadro(ahora) {
      bucle = requestAnimationFrame(cuadro);
      if (ahora - antes < 15) return;
      const dt = Math.min(ahora - antes, 50) / 1000, suelo = sitio[1] + sitio[2] * 0.42;
      antes = ahora;
      resto += dt * 46;
      while (resto > 1) { nacer(1); resto--; }
      x.clearRect(0, 0, canvas.width, canvas.height);
      x.lineCap = "round";
      for (let i = vivas.length - 1; i >= 0; i--) {
        const s = vivas[i], px = s.x, py = s.y;
        s.edad += dt;
        if (s.edad > s.vida) { vivas.splice(i, 1); continue; }
        s.vy += sitio[2] * 3.6 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        if (s.y > suelo && s.vy > 0) { s.y = suelo; s.vy *= -0.38; s.vx *= 0.6; }
        const k = 1 - s.edad / s.vida;
        x.strokeStyle = k > 0.65 ? `rgb(255 246 214 / ${k})` : `rgb(255 ${Math.round(120 + k * 160)} 60 / ${k})`;
        x.lineWidth = s.g * (0.6 + k);
        x.beginPath(); x.moveTo(px - (s.x - px) * 1.2, py - (s.y - py) * 1.2); x.lineTo(s.x, s.y); x.stroke();
      }
    }
    function revisar() {
      const andar = activa && visible && !quieto() && !document.hidden;
      if (andar && !bucle) { medir(); antes = performance.now(); bucle = requestAnimationFrame(cuadro); }
      if (!andar) { cancelAnimationFrame(bucle); bucle = 0; vivas.length = 0; x.clearRect(0, 0, canvas.width, canvas.height); }
    }
    new ResizeObserver(medir).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }).observe(canvas);
    avisos.add(revisar);
    return { activar(si) { activa = si; revisar(); }, estallar() { if (bucle) for (let i = 0; i < 70; i++) nacer(1.35); }, get anda() { return !!bucle; } };
  }

  window.Escena = { luz, chispas, quieto, alCambiar: (f) => avisos.add(f) };
})();
