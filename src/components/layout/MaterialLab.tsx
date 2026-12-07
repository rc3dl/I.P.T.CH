import { motion } from "motion/react";

const materials = [
  { code: "01", name: "Piqué", sub: "Polo · punto con relieve", texture: "texture-pique", spec: "200–220 GSM · composición pendiente", use: "Cuerpo verde y mangas charcoal del Polo." },
  { code: "02", name: "French Terry", sub: "Hoodie · loopback", texture: "texture-loop", spec: "260 / 280 / 300 GSM · 80/20 propuesto", use: "Cuerpo y exterior de capucha; interior sin cepillar." },
  { code: "03", name: "Melton-look", sub: "Varsity · superficie compacta", texture: "texture-melton", spec: "320–360 GSM · poliéster inicial", use: "Cuerpo verde de la Varsity." },
  { code: "04", name: "Sarga crema", sub: "Varsity · tejido de calada", texture: "texture-twill", spec: "240–280 GSM · mezcla 65/35 inicial", use: "Mangas textiles crema." },
  { code: "05", name: "Chenille", sub: "Aplicación elevada", texture: "texture-chenille", spec: "Tipo de hilo y densidad por aprobar", use: "I gótica del frente Varsity." },
  { code: "06", name: "Tackle Twill", sub: "Appliqué · piezas cosidas", texture: "texture-tackle", spec: "Contorno y puntada por validar", use: "CLASS OF 27 y PROMOCIÓN 2027." },
  { code: "07", name: "Rib 2×2", sub: "Punto acanalado", texture: "texture-rib", spec: "Franjas verde · crema · dorado", use: "Cuello, puños y cintura Varsity." },
  { code: "08", name: "Single Jersey", sub: "Hoodie · forro de capucha", texture: "texture-jersey", spec: "160–190 GSM · dorado antiguo", use: "Solo cara interior de la capucha." },
  { code: "09", name: "Bordado poliéster", sub: "Laurel · puntada plana", texture: "texture-thread", spec: "Hilo poliéster dorado · muestra pendiente", use: "Laureles del Polo y Varsity." }
];

export function MaterialLab() {
  return (
    <section className="material-section section-pad" id="materiales">
      <div className="section-intro">
        <div><p className="eyebrow">02 / MATERIAL LAB</p><h2>FEEL THE<br/><em>DETAIL.</em></h2></div>
        <p>Swatches conceptuales para comparar estructuras y acabados. No son fotografías de muestras físicas ni materiales aprobados. Cada proveedor deberá enviar swatches identificados y su ficha técnica.</p>
      </div>
      <div className="material-grid">
        {materials.map((item, index) => <motion.article className="material-tile" key={item.code} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 3) * 0.06, duration: 0.45 }}>
          <div className={"material-art " + item.texture}><span className="mono">{item.code}</span><small>ILUSTRACIÓN TÉCNICA</small></div>
          <div className="material-tile-copy"><div className="mono material-sub">{item.sub}</div><h3>{item.name}</h3><p>{item.spec}</p><p className="material-use">{item.use}</p><span className="pending-state">MUESTRA PENDIENTE</span></div>
        </motion.article>)}
      </div>
      <p className="material-disclaimer"><strong>CRITERIO DE AUTENTICIDAD</strong> · Ninguna textura de esta sección representa un proveedor concreto, una composición comprobada o una muestra física aprobada. Melton premium 80% lana / 20% poliamida se cotiza como alternativa independiente.</p>
    </section>
  );
}