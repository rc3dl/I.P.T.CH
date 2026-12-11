const $=s=>document.querySelector(s), li=a=>a.map(x=>`<li>${x}</li>`).join('');
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,S=(d,f,x='')=>P(d,f,x)+P(d,'url(#sh)',x),L=(d,c,w=4)=>P(d,'none',`stroke="${c}" stroke-width="${w}"`);
const T=(x,y,s,t,f='#f1e8d5',a='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${a}>${t}</text>`,dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const GOLD='#c9a45c',CR='#ede3cc',GR='#1a5039',M='transform="matrix(-1 0 0 1 400 0)"',both=f=>f('')+f(M),pend=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${GOLD}" stroke-dasharray="4 3" stroke-width="2"/>`;
const laurel=(x,y,r)=>`<g fill="${GOLD}" transform="translate(${x} ${y})">${[1,-1].map(m=>[-30,-6,18,42,66,88].map(a=>`<ellipse rx="${r*.3}" ry="${r*.12}" transform="scale(${m} 1) rotate(${a}) translate(${r}) rotate(65)"/>`).join('')).join('')}</g>`;
const long=c=>both(m=>S('M126 82L80 108Q64 120 58 150L34 332L86 342L122 182Z',c,m)+S('M34 332L86 342L80 380L32 370Z',GR,m)+`<g ${m}>${L('M33 345L84 355',CR)+L('M32 358L82 369',GOLD)}</g>`);
const torso=S('M124 82L170 62Q200 84 230 62L276 82L286 190L290 388H110L114 190Z',GR)+S('M110 388H290L286 420H114Z',GR)+L('M111 399H289',CR)+L('M112 410H288',GOLD);
const G={
polo:both(m=>S('M126 82L74 112L48 200L102 222L126 164Z','#15170f',m)+`<g ${m}>${L('M53 187L106 208',GOLD,6)}</g>`)+S('M124 82L172 62Q200 80 228 62L276 82L278 170L286 408Q200 424 114 408L122 170Z',GR)+both(m=>P('M172 62L154 88L190 114L200 80Z','#103325',m)+`<g ${m}>${L('M160 87L189 107L197 84',CR,3)}</g>`)+P('M193 88H207V164H193Z','#0004')+[104,128,152].map(y=>dot(200,y,3.5,GOLD)).join('')+laurel(244,162,19)+T(244,200,15,'IPTCH',GOLD)+pend(321,150),
varsity:long(CR)+torso+P('M170 62Q200 84 230 62L240 76Q200 118 160 76Z','#103325')+L('M165 72Q200 108 235 72',CR)+L('M200 98V388','#0006',2)+[122,170,218,266,314,362].map(y=>dot(200,y,5,CR)).join('')+L('M138 282L152 340M262 282L248 340',CR,6)+T(154,216,100,'I',CR,`stroke="${GOLD}" stroke-width="7" paint-order="stroke"`)+T(242,164,14,'CLASS')+T(242,181,14,'OF 27'),
hoodie:S('M132 96C122 12 278 12 268 96Z',GR)+P('M154 86C158 30 242 30 246 86Q200 126 154 86Z',GOLD)+P('M170 86C174 52 226 52 230 86Q200 110 170 86Z','#071a12')+long(GR)+torso+L('M142 280H258L284 366H116Z',GOLD,3)+L('M184 106L180 184M216 106L220 184',CR,3)+T(200,236,50,'IPTCH',CR,`stroke="${GOLD}" stroke-width="4" paint-order="stroke"`)+T(72,236,22,'2027',CR,'transform="rotate(-80 72 230)"')+pend(325,180)};
const art=p=>p.img?`<img class="art" src="${p.img}" alt="${p.nombre}, Promoción 2027" width="800" height="1000">`:`<svg class="art" viewBox="24 16 352 410" role="img" aria-label="Ilustración de la propuesta de ${p.nombre}">${G[p.id]}</svg>`;
$('.rack').innerHTML=PRENDAS.map(p=>`<a href="#${p.id}" class="g g-${p.id}" aria-label="Ver ${p.nombre} en la colección">${art(p)}</a>`).join('');
document.querySelectorAll('.laurel').forEach(e=>e.innerHTML=laurel(0,0,19)+T(0,8,24,'I',GOLD));
const tabs=$('#tabs'),panel=$('#panel'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
tabs.innerHTML=PRENDAS.map(p=>`<button type="button" role="tab" id="t-${p.id}" aria-controls="panel" data-id="${p.id}">${p.nombre}</button>`).join('');
function show(id,focus,fade){const p=PRENDAS.find(x=>x.id===id)||PRENDAS[0];
tabs.querySelectorAll('button').forEach(b=>{const on=b.dataset.id===p.id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
panel.setAttribute('aria-labelledby','t-'+p.id);
panel.innerHTML=`<figure>${art(p)}<figcaption>${p.img?'':`Ilustración de la propuesta, no es una muestra. [IMAGEN PENDIENTE: ${p.toma}]`}</figcaption></figure><div><p class="lead">${p.idea}</p><dl><dt>Diseño</dt><dd><ul>${li(p.diseno)}</ul></dd><dt>Material propuesto</dt><dd>${p.tela}</dd><dt>Por validar</dt><dd>${p.falta}</dd></dl></div>`;
if(fade)panel.animate([{opacity:0,transform:calm?'none':'translateY(8px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'})}
tabs.onclick=e=>{const b=e.target.closest('button');b&&show(b.dataset.id,false,true)};
tabs.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const i=PRENDAS.findIndex(p=>p.id===document.activeElement.dataset.id);show(PRENDAS[(i+k+PRENDAS.length)%PRENDAS.length].id,true)};
const go=()=>{const id=location.hash.slice(1);if(PRENDAS.some(p=>p.id===id)){show(id,false,true);$('#coleccion').scrollIntoView()}};
addEventListener('hashchange',go);show(PRENDAS[0].id);if(location.hash)go();
const hd=$('.top'),sc=()=>hd.classList.toggle('solid',scrollY>24);addEventListener('scroll',sc,{passive:true});sc();
const links=[...document.querySelectorAll('nav a')],io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;links.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>io.observe(s));
function pills(box,opts,draw){const el=$(box);el.innerHTML=opts.map((o,i)=>`<button type="button" aria-pressed="${!i}">${o}</button>`).join('');
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.textContent)};draw(opts[0])}
pills('#mf',['Todas',...PRENDAS.map(p=>p.nombre)],f=>$('#mats').innerHTML=MATS.filter(m=>f==='Todas'||m[1].includes(f)).map(m=>`<li>${m[3]?`<img class="tx" src="${m[3]}" alt="${m[0]}" width="800" height="500">`:`<i class="tx ${m[2]}" aria-hidden="true"></i>`}<strong>${m[0]}</strong><span>${m[1].replace(' ',' y ')}</span></li>`).join(''));
pills('#pf',Object.keys(PARCHES),k=>$('#plist').innerHTML=PARCHES[k].map(([n,e])=>`<li><strong>${n}</strong><span>${e}</span></li>`).join(''));
$('#pend').innerHTML=`<ul class="pend">${li(PENDIENTES)}</ul>`;
