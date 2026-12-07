import { ArrowUpRight, BadgeCheck, BookOpen, Fingerprint, Flag } from "lucide-react";
import { motion } from "motion/react";
import { assetUrl } from "../../data/products";

const identityItems = [
  { id: "A", title: "Promoción", description: "La identidad de la generación. Nombre y símbolo final todavía por definir.", status: "Pendiente", icon: Flag, kind: "generation" },
  { id: "B", title: "Institucional IPTCH", description: "Insignia original como distintivo de origen. Se conserva el archivo oficial.", status: "Referencia disponible", icon: BadgeCheck, kind: "institution" },
  { id: "C", title: "Académica", description: "Nueve emblemas, uno por bachillerato. Se incorporarán únicamente los originales.", status: "9 diseños pendientes", icon: BookOpen, kind: "academic" },
  { id: "D", title: "Personal", description: "Diez propuestas de estudiantes. Cada persona elegirá una para su Varsity.", status: "10 diseños pendientes", icon: Fingerprint, kind: "personal" }
];

export function IdentityOverview() {
  return (
    <section className="identity-section section-pad" id="identidad">
      <div className="section-intro">
        <div><p className="eyebrow">03 / IDENTITY SYSTEM</p><h2>FOUR LAYERS.<br/><em>ONE STORY.</em></h2></div>
        <p>La identidad combina el orgullo de promoción, el origen institucional, la especialidad académica y la elección individual. Ningún emblema pendiente se reemplaza por un símbolo inventado.</p>
      </div>
      <div className="identity-grid">
        {identityItems.map((item, index) => {
          const Icon = item.icon;
          return <motion.article className={"identity-block identity-" + item.kind} key={item.id} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
            <div className="identity-art">
              {item.kind === "institution" ? <img src={assetUrl("site_image_005.webp")} alt="Insignia institucional de referencia IPTCH"/> :
                <div className={"patch-placeholder patch-" + item.kind}><Icon size={30}/><b>{item.kind === "generation" ? "2027" : item.kind === "academic" ? "ACADÉMICO" : "PERSONAL"}</b><small>DISEÑO PENDIENTE</small></div>}
              <span className="identity-id mono">{item.id}</span>
            </div>
            <div className="identity-copy"><span className="mono">{item.status}</span><h3>{item.title}</h3><p>{item.description}</p></div>
            <a href={item.kind === "personal" || item.kind === "academic" ? "#parches" : "#personaliza"} aria-label={"Explorar " + item.title}><ArrowUpRight size={17}/></a>
          </motion.article>;
        })}
      </div>
    </section>
  );
}