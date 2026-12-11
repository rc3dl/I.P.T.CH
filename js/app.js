const $=s=>document.querySelector(s), li=a=>a.map(x=>`<li>${x}</li>`).join('');
const slot=(p,c='')=>p.img?`<img class="slot ${c}" src="${p.img}" alt="${p.nombre}, Promoción 2027" width="800" height="1000">`:`<div class="slot ${c}"><b>${p.nombre}</b><small>[IMAGEN PENDIENTE: ${p.toma}]</small></div>`;
$('.rack').innerHTML=PRENDAS.map(p=>`<a href="#${p.id}" class="${p.id}">${slot(p)}</a>`).join('');
$('#prendas').innerHTML=PRENDAS.map(p=>`<section class="garment ${p.id}" id="${p.id}">${slot(p,'big')}<div><h2>${p.nombre}</h2><p class="lead">${p.idea}</p><ul>${li(p.diseno)}</ul>
<details><summary>Material propuesto</summary><p>${p.tela}</p></details><details><summary>Por validar</summary><p>${p.falta}</p></details></div></section>`).join('');
function pills(box,opts,draw){const el=$(box);el.innerHTML=opts.map((o,i)=>`<button type="button" aria-pressed="${!i}">${o}</button>`).join('');
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.textContent)};draw(opts[0])}
pills('#mf',['Todas',...PRENDAS.map(p=>p.nombre)],f=>$('#mats').innerHTML=MATS.filter(m=>f==='Todas'||m[1].includes(f)).map(m=>`<li>${m[3]?`<img class="tx" src="${m[3]}" alt="${m[0]}" width="800" height="500">`:`<i class="tx ${m[2]}" aria-hidden="true"></i>`}<strong>${m[0]}</strong><span>${m[1].replace(' ',' y ')}</span></li>`).join(''));
pills('#pf',Object.keys(PARCHES),k=>$('#plist').innerHTML=PARCHES[k].map(([n,e])=>`<li><strong>${n}</strong><span>${e}</span></li>`).join(''));
$('#pend').innerHTML=`<ul class="pend">${li(PENDIENTES)}</ul>`;
