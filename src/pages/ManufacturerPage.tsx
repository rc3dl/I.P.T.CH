import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { sourceRecords } from "../data/sources";

const claims = [
  { figure: "28+ años", detail: "Experiencia en fabricación de varsity y ropa de equipo." },
  { figure: "200+", detail: "Personal. No equivale a personal asignado a este proyecto." },
  { figure: "80.000+", detail: "Piezas de capacidad mensual. No es una auditoría independiente." },
  { figure: "2.000+", detail: "Marcas o equipos mencionados como clientes." },
  { figure: "100 piezas", detail: "Pedido mínimo publicado para Varsity por estilo y color. Confirmar por escrito." }
];

const checks = [
  "Licencia comercial y razón social",
  "Dirección legal y dirección de la planta",
  "Certificados con número, emisor, alcance y vigencia",
  "Referencias comerciales verificables",
  "Muestras físicas de Polo, Varsity y Hoodie",
  "Fichas técnicas y composiciones reales",
  "Pedido mínimo, plazos, pagos y muestras por escrito",
  "Inspección independiente antes del envío"
];

export function ManufacturerPage() {
  return (
    <PageFrame title="Fabricante">
      <PageHead
        crumb={{ href: "transparencia.html", label: "Transparencia" }}
        image="fabricante"
        theme="melton-deep"
        title={<>Selmond,<em>en revisión.</em></>}
        intro={
          <>
            <p>Selmond es un proveedor candidato que el proyecto está evaluando. No está contratado ni su fábrica ha sido auditada.</p>
            <p className="soft">Las cifras de esta página son declaraciones de su propia web, consultadas el 6 de diciembre de 2026.</p>
          </>
        }
      >
        <div className="materials-head-tag"><StatusTag status="proveedor" label="Candidato evaluado" /></div>
      </PageHead>
      <section className="theme-sleeve section" aria-labelledby="claims-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="claims-title" className="h2">Lo que dice el proveedor</h2>
            <p className="soft">Ninguna de estas cifras está verificada de forma independiente.</p>
          </div>
          <dl className="claims">
            {claims.map((c) => (
              <div key={c.figure} className="claims__item">
                <dt className="numerals">{c.figure}</dt>
                <dd>{c.detail}</dd>
                <dd><StatusTag status="proveedor" /></dd>
              </div>
            ))}
          </dl>
          <div className="supplier-terms">
            <h3 className="h3">Plazos y pagos que publica</h3>
            <p>Selmond indica normalmente 7 a 10 días para muestras después de aprobar el arte, y 25 a 35 días para producción de Varsity tras confirmar muestra y depósito. Esos plazos no se extrapolan al Polo ni al Hoodie.</p>
            <p>Declara que el primer pedido requiere el 100 % antes de empezar la producción; para relaciones recurrentes dice que puede bajar a un depósito del 30 %, con saldo antes del envío. Ese trato no está negociado ni concedido al IPTCH. El coste de la muestra podría reembolsarse o acreditarse según condiciones que deben quedar por escrito.</p>
            <p>Enumera bordado, chenille, tackle twill, sublimación, serigrafía y transfer como técnicas generales, sin confirmar cada combinación de esta colección. No hay evidencia suficiente de que pueda fabricar Polo y Hoodie con estas especificaciones. Los logos de certificaciones de su web no prueban vigencia ni alcance.</p>
          </div>
        </div>
      </section>
      <section className="theme-melton section" aria-labelledby="checks-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="checks-title" className="h2">Lo que falta verificar</h2>
            <p className="soft">Antes de contratar, cada punto necesita un documento.</p>
          </div>
          <ul className="checks">
            {checks.map((c) => <li key={c}><span>{c}</span><StatusTag status="pendiente" /></li>)}
          </ul>
          <ul className="source-list">
            {sourceRecords.filter((s) => s.sourceType === "supplier").map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="source-list__pub">{s.publisher}. Consultado el {s.accessedOn}.</span>
                <span className="soft">{s.supports} Límite: {s.limitations}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageFrame>
  );
}
