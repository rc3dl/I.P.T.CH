import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { assetUrl } from "../../data/products";

const identityItems=[
 {id:"01",title:"PROMOCIÓN",short:"2027",body:"Identidad de generación · diseño final pendiente.",kind:"generation",href:"configurador.html"},
 {id:"02",title:"INSTITUCIONAL",short:"IPTCH",body:"Insignia original de referencia.",kind:"institution",href:"#referencia-insignia"},
 {id:"03",title:"ACADÉMICA",short:"05",body:"Cinco programas mencionados en fuentes recientes; oferta 2027 pendiente de confirmar.",kind:"academic",href:"parches.html"},
 {id:"04",title:"PERSONAL",short:"10",body:"Diez motivos personales conceptuales; arte final pendiente de aprobación.",kind:"personal",href:"parches.html"}
];

export function IdentityOverview(){
 return <section className="identity-section section-pad" id="identidad">
  <div className="section-intro"><div><p className="eyebrow">03 / IDENTITY SYSTEM</p><h2>FOUR MARKS.<br/><em>ONE STORY.</em></h2></div><p>Una identidad compartida. Cuatro capas visuales.</p></div>
  <div className="identity-grid">{identityItems.map((item,index)=><motion.article className={"identity-block identity-"+item.kind} key={item.id} layout initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:index*.07,duration:.55}}>
   <a className="identity-art-link" href={item.href} aria-label={"Explorar "+item.title}><div className="identity-art">
    {item.kind==="institution"?<img src={assetUrl("site_image_005.webp")} alt="Insignia institucional IPTCH original de referencia" loading="lazy"/>:<div className={"identity-mark identity-mark-"+item.kind}><span className="identity-mark-number">{item.short}</span><small>{item.kind==="generation"?"CLASS OF":item.kind==="academic"?"CONCEPT":"PATCH"}</small>{item.kind!=="generation"&&<i aria-hidden="true"/>}</div>}
    <span className="identity-id mono">{item.id}</span>
   </div><div className="identity-copy"><span className="mono">{item.id} / IPTCH 2027</span><h3>{item.title}</h3><p>{item.body}</p></div><span className="identity-arrow"><ArrowUpRight size={17}/></span></a>
  </motion.article>)}</div>
 </section>;
}
