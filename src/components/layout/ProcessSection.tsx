import { ClipboardCheck, Factory, Layers3, Ruler, Scissors } from "lucide-react";

const steps = [
  { no: "01", title: "Selección textil", desc: "Solicitar swatches y verificar composición, GSM, tacto, color y encogimiento.", icon: Layers3 },
  { no: "02", title: "Patronaje y corte", desc: "Definir tallas, medidas, holguras y distribución de paneles por prenda.", icon: Ruler },
  { no: "03", title: "Decoración", desc: "Digitalizar bordados y preparar pruebas de Chenille, Twill, impresión y parches.", icon: Scissors },
  { no: "04", title: "Confección", desc: "Unir paneles, aplicar rib, montar mangas, capucha, bolsillos y accesorios.", icon: Factory },
  { no: "05", title: "Control final", desc: "Revisar medidas, costuras, tonos, decoraciones y lavado antes de aprobar.", icon: ClipboardCheck }
];

export function ProcessSection() {
  return <section className="process-section section-pad" id="proceso">
    <div className="section-intro"><div><p className="eyebrow">07 / FROM CONCEPT TO GARMENT</p><h2>THE MAKING<br/><em>PROCESS.</em></h2></div><p>Una ruta de desarrollo para preparar las tres prendas y solicitar muestras a los fabricantes. Ningún diseño se libera a producción masiva sin prototipos físicos aprobados.</p></div>
    <div className="process-steps">{steps.map((step) => { const Icon = step.icon; return <article className="process-step" key={step.no}><span className="mono">{step.no}</span><Icon size={23}/><h3>{step.title}</h3><p>{step.desc}</p></article>; })}</div>
    <div className="quality-gate"><span className="eyebrow">QUALITY GATE / 1,500 UNITS</span><h3>NO MASS PRODUCTION WITHOUT A PHYSICAL APPROVAL.</h3><p>Comprobar composición, gramaje, encogimiento, solidez al lavado, frote, pilling, resistencia de costuras, bordados, adherencia de aplicaciones, recuperación del rib e inspección después del lavado.</p><div className="iso-row"><span>ISO 5077</span><span>ISO 105-C06</span><span>ISO 12945-2</span><span>ISO 13934-1*</span></div><small>* ISO 13934-1 aplica a tejidos de calada cuando corresponda. Las normas son métodos de ensayo de referencia, no certificaciones ya obtenidas.</small></div>
  </section>;
}