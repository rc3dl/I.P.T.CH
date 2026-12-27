/*
 * Vivo: piezas de movimiento para I.P.T.CH. Sin dependencias.
 *   Vivo.tela(canvas)      fondo de tela que ondea y responde al dedo (WebGL)
 *   Vivo.cintas(selector)  cintas de texto que se aceleran con el scroll
 *   Vivo.letras(elemento)  titular cuyas letras se ensanchan en ola
 *   Vivo.carrusel(raiz)    botones y contador para el carrusel con profundidad
 * Todo se detiene con la clase «quieto» en <body>, con movimiento reducido y fuera de pantalla.
 */
(() => {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const quieto = () => reducido.matches || document.body.classList.contains("quieto");
  const avisos = new Set();
  /* Llama a fn cuando cambia «quieto» o la preferencia del sistema. */
  const alCambiar = (fn) => avisos.add(fn);
  const avisar = () => avisos.forEach((fn) => fn());
  reducido.addEventListener("change", avisar);
  new MutationObserver(avisar).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  const rgb = (texto) => {
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    c.fillStyle = texto.trim() || "#ffffff";
    c.fillRect(0, 0, 1, 1);
    return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n / 255);
  };

  /* ---------- Tela ---------- */
  const VERTICE = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAGMENTO = `precision mediump float;
uniform vec2 tam;uniform float t;uniform vec3 color;uniform vec3 toque[3];
float alto(vec2 q){
  q+=.35*vec2(sin(q.y*1.7+t*.5),cos(q.x*1.3-t*.4));
  float h=sin(q.x*2.1+q.y*1.2+t*.7)*.5+sin(q.x*1.1-q.y*2.6-t*.55)*.3+sin(q.x*4.2+q.y*3.1+t*.9)*.12;
  for(int i=0;i<3;i++){
    vec2 d=q-toque[i].xy;float e=toque[i].z,r=length(d);
    h+=.55*sin(r*9.-e*8.)*exp(-r*1.6)*exp(-e*1.7)*step(.001,e);
  }
  return h;
}
void main(){
  vec2 q=gl_FragCoord.xy/min(tam.x,tam.y)*2.;
  float e=.03,h=alto(q);
  vec2 g=vec2(alto(q+vec2(e,0.))-h,alto(q+vec2(0.,e))-h)/e;
  vec3 n=normalize(vec3(-g*.55,1.));
  float luz=dot(n,normalize(vec3(-.45,.6,.75)));
  /* Los pliegues claros van hacia el blanco y los oscuros se limitan: el texto en tinta se lee siempre. */
  vec3 c=color*mix(.88,1.,smoothstep(.1,.75,luz));
  c=mix(c,vec3(1.),smoothstep(.8,1.,luz)*.38);
  gl_FragColor=vec4(c,1.);
}`;

  function tela(canvas) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) { canvas.hidden = true; return { pintar() {} }; } /* queda el color plano del contenedor */
    let u, escala = 0.5, visible = false, bucle = 0, antes = 0, tiempo = 4, cuenta = 0, suma = 0, congelada = false;
    let meta = rgb(getComputedStyle(canvas).getPropertyValue("--mundo")), color = [...meta];
    const toques = [0, 1, 2].map(() => ({ x: 0, y: 0, edad: 0 }));
    let turno = 0, ultimo = 0;

    function preparar() {
      const parte = (tipo, codigo) => { const s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s); return s; };
      const pr = gl.createProgram();
      gl.attachShader(pr, parte(gl.VERTEX_SHADER, VERTICE));
      gl.attachShader(pr, parte(gl.FRAGMENT_SHADER, FRAGMENTO));
      gl.linkProgram(pr);
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(pr, 0, "p");
      gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
      u = Object.fromEntries(["tam", "t", "color", "toque"].map((n) => [n, gl.getUniformLocation(pr, n)]));
    }
    function medir() {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * escala));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * escala));
    }
    function dibujar() {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.tam, canvas.width, canvas.height);
      gl.uniform1f(u.t, tiempo);
      gl.uniform3fv(u.color, color);
      gl.uniform3fv(u.toque, toques.flatMap((o) => [o.x, o.y, o.edad]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function cuadro(ahora) {
      bucle = requestAnimationFrame(cuadro);
      const real = ahora - antes;
      if (real < 30) return; /* 30 imágenes por segundo bastan para una tela */
      antes = ahora;
      const dt = Math.min(real, 60) / 1000;
      tiempo += dt;
      toques.forEach((o) => { if (o.edad) { o.edad += dt; if (o.edad > 3) o.edad = 0; } });
      color = color.map((c, i) => c + (meta[i] - c) * Math.min(1, dt * 5));
      dibujar();
      /* Si el teléfono no llega, baja la resolución; si aun así no llega, la tela se queda quieta. */
      if (real < 250) { cuenta++; suma += real; }
      if (cuenta === 45) {
        if (suma / cuenta > 48) { if (escala > 0.2) { escala /= 2; medir(); } else { congelada = true; revisar(); } }
        cuenta = suma = 0;
      }
    }
    function revisar() {
      const andar = visible && !quieto() && !congelada && !document.hidden && !gl.isContextLost();
      if (andar && !bucle) { antes = performance.now(); bucle = requestAnimationFrame(cuadro); }
      if (!andar && bucle) { cancelAnimationFrame(bucle); bucle = 0; }
      if (!andar && !gl.isContextLost()) { color = [...meta]; dibujar(); }
    }
    preparar();
    medir();
    new ResizeObserver(() => { medir(); if (!gl.isContextLost()) dibujar(); }).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }).observe(canvas);
    document.addEventListener("visibilitychange", revisar);
    alCambiar(revisar);
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); revisar(); });
    canvas.addEventListener("webglcontextrestored", () => { preparar(); medir(); revisar(); });
    const zona = canvas.parentElement;
    const tocar = (e) => {
      if (!bucle || (e.type === "pointermove" && e.timeStamp - ultimo < 220)) return;
      ultimo = e.timeStamp;
      const r = canvas.getBoundingClientRect(), k = 2 / Math.min(r.width, r.height);
      toques[turno++ % 3] = { x: (e.clientX - r.left) * k, y: (r.bottom - e.clientY) * k, edad: 0.02 };
    };
    zona.addEventListener("pointerdown", tocar, { passive: true });
    zona.addEventListener("pointermove", tocar, { passive: true });
    return {
      /** Cambia el color de la tela; sin argumento, vuelve a leer --mundo. */
      pintar(c) { meta = rgb(c ?? getComputedStyle(canvas).getPropertyValue("--mundo")); if (!bucle) revisar(); },
      get estado() { return { anda: !!bucle, escala, congelada }; }
    };
  }

  /* ---------- Cintas ---------- */
  function cintas(selector = ".cinta") {
    const lista = [...document.querySelectorAll(selector)].map((el) => {
      const pista = el.querySelector(".cinta__pista"), base = pista.firstElementChild;
      /* Se repite hasta cubrir dos anchos; las copias no se leen en voz alta. */
      const veces = Math.max(2, Math.ceil((2 * Math.max(innerWidth, 1400)) / Math.max(1, base.offsetWidth)));
      const copias = veces + (veces % 2);
      for (let i = 1; i < copias; i++) { const c = base.cloneNode(true); c.setAttribute("aria-hidden", "true"); pista.append(c); }
      const largo = (base.offsetWidth * copias) / 2, vuelta = el.dataset.sentido === "derecha";
      const anim = pista.animate({ transform: vuelta ? ["translateX(-50%)", "translateX(0)"] : ["translateX(0)", "translateX(-50%)"] },
        { duration: (largo / (Number(el.dataset.velocidad) || 70)) * 1000, iterations: Infinity });
      anim.pause();
      const obra = { anim, visible: false };
      new IntersectionObserver(([e]) => { obra.visible = e.isIntersecting; poner(); }).observe(el);
      return obra;
    });
    const poner = () => lista.forEach((o) => (o.visible && !quieto() ? o.anim.play() : o.anim.pause()));
    alCambiar(poner);
    let y = scrollY, t = performance.now(), ritmo = 1, bucle = 0;
    const frenar = () => {
      ritmo += (1 - ritmo) * 0.08;
      if (Math.abs(ritmo - 1) < 0.02) { ritmo = 1; bucle = 0; } else bucle = requestAnimationFrame(frenar);
      lista.forEach((o) => { if (o.visible) o.anim.updatePlaybackRate(ritmo); });
    };
    addEventListener("scroll", () => {
      const ahora = performance.now(), v = (scrollY - y) / Math.max(8, ahora - t); /* px por ms */
      y = scrollY; t = ahora;
      if (quieto()) return;
      const nuevo = Math.min(5, 1 + Math.abs(v) * 1.6);
      if (nuevo > ritmo) ritmo = nuevo;
      if (!bucle) bucle = requestAnimationFrame(frenar);
    }, { passive: true });
  }

  /* ---------- Letras ---------- */
  function letras(el) {
    const texto = el.textContent.trim();
    el.textContent = "";
    const leer = document.createElement("b"); /* la palabra entera, para lectores de pantalla */
    leer.className = "letras__leer";
    leer.textContent = texto;
    el.append(leer);
    const piezas = [...texto].map((l) => { const s = document.createElement("span"); s.textContent = l; s.setAttribute("aria-hidden", "true"); el.append(s); return s; });
    /* La que se toca se ensancha y las demás ceden: la palabra siempre ocupa lo mismo. */
    const abrir = (i) => piezas.forEach((s, j) => s.classList.toggle("ancha", i === j));
    let i = 0, reloj = 0, visible = false;
    const revisar = () => {
      const andar = visible && !quieto();
      if (andar && !reloj) reloj = setInterval(() => abrir(i++ % piezas.length), 1100);
      if (!andar) { clearInterval(reloj); reloj = 0; if (quieto()) abrir(-1); }
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); }).observe(el);
    alCambiar(revisar);
    piezas.forEach((s, j) => s.addEventListener("pointerenter", () => { if (!quieto()) { i = j + 1; abrir(j); } }));
  }

  /* ---------- Carrusel ---------- */
  function carrusel(raiz) {
    const riel = raiz.querySelector(".hondo__riel"), piezas = [...riel.children];
    const [atras, sigue] = raiz.querySelectorAll("button"), cuenta = raiz.querySelector("output");
    let actual = 0;
    const centro = (p) => p.offsetLeft + p.offsetWidth / 2 - riel.clientWidth / 2;
    const ir = (i) => riel.scrollTo({ left: centro(piezas[Math.max(0, Math.min(piezas.length - 1, i))]), behavior: quieto() ? "instant" : "smooth" });
    const contar = () => {
      actual = piezas.reduce((m, p, i) => (Math.abs(centro(p) - riel.scrollLeft) < Math.abs(centro(piezas[m]) - riel.scrollLeft) ? i : m), 0);
      const texto = `${actual + 1} de ${piezas.length}`;
      if (cuenta.textContent !== texto) cuenta.textContent = texto;
      atras.disabled = actual === 0;
      sigue.disabled = actual === piezas.length - 1;
    };
    atras.addEventListener("click", () => ir(actual - 1));
    sigue.addEventListener("click", () => ir(actual + 1));
    riel.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); ir(actual + d); } });
    riel.addEventListener("scroll", contar, { passive: true });
    contar();
  }

  window.Vivo = { tela, cintas, letras, carrusel, quieto };
})();
