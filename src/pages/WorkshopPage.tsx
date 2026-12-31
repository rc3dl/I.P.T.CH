import { useEffect, useMemo, useState } from "react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";

export const qualityChecks = [
  "Composición y gramaje verificados con el proveedor",
  "Polo: muestra de poliéster sublimable 160–220 GSM recibida",
  "French Terry: muestras de 260, 280 y 300 GSM",
  "Melton lana/nylon y PU mate tipo gamuza crema recibidos",
  "Rib 2×2 tricolor aprobado",
  "Strike-off de sublimación del jaguar sobre poliéster",
  "Muestras de chenille y Tackle Twill",
  "Prueba de bordado y appliqué",
  "Encogimiento y solidez al lavado",
  "Pilling y resistencia de costuras",
  "Prototipo físico de cada prenda",
  "Inspección después del lavado",
  "Aprobación escrita antes de la producción"
];

const STORAGE_KEY = "iptch-quality-v2";
const REFERENCE_LIMIT = 100;
const money = (value: number) => new Intl.NumberFormat("es-PA", { style: "currency", currency: "USD" }).format(value);
const amount = (value: string) => { const n = Number(value); return Number.isFinite(n) ? Math.max(0, n) : 0; };

function Budget() {
  const [students, setStudents] = useState("");
  const [prices, setPrices] = useState({ polo: "", varsity: "", hoodie: "", extras: "" });
  const total = useMemo(() => Math.round(Object.values(prices).reduce((s, v) => s + amount(v), 0) * 100) / 100, [prices]);
  const count = Math.floor(amount(students));
  const ratio = Math.min(total / REFERENCE_LIMIT, 1);
  const fields: { key: keyof typeof prices; label: string }[] = [
    { key: "polo", label: "Polo" },
    { key: "varsity", label: "Varsity" },
    { key: "hoodie", label: "Hoodie" },
    { key: "extras", label: "Parches y extras" }
  ];
  return (
    <div className="budget">
      <form className="budget__form" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <label key={f.key} className="field">
            <span className="field__label">{f.label} <small className="field__hint">USD por estudiante</small></span>
            <input type="number" min="0" step="0.5" inputMode="decimal" value={prices[f.key]} onChange={(e) => setPrices((p) => ({ ...p, [f.key]: e.target.value }))} />
          </label>
        ))}
        <label className="field">
          <span className="field__label">Número de estudiantes <small className="field__hint">lo escribes tú</small></span>
          <input type="number" min="1" step="1" inputMode="numeric" value={students} onChange={(e) => setStudents(e.target.value)} />
        </label>
      </form>
      <div className="budget__result" aria-live="polite">
        <div>
          <p className="budget__label">Por estudiante</p>
          <p className="budget__figure numerals">{total ? money(total) : "—"}</p>
          <p className="soft">{!total ? "Escribe tus estimaciones para ver el total." : total <= REFERENCE_LIMIT ? `Dentro de la referencia de ${money(REFERENCE_LIMIT)}. Margen: ${money(REFERENCE_LIMIT - total)}.` : `Supera la referencia de ${money(REFERENCE_LIMIT)} en ${money(total - REFERENCE_LIMIT)}.`}</p>
        </div>
        <div className="budget__meter" role="img" aria-label={`${Math.round(ratio * 100)} % de la referencia por estudiante`}>
          <span style={{ transform: `scaleX(${ratio})` }} className={total > REFERENCE_LIMIT ? "is-over" : ""} />
        </div>
        <div>
          <p className="budget__label">Toda la promoción</p>
          <p className="budget__figure budget__figure--small numerals">{total && count ? money(total * count) : "—"}</p>
          <p className="soft">{count ? `Con ${count.toLocaleString("es-PA")} estudiantes.` : "Escribe cuántos estudiantes son."}</p>
        </div>
      </div>
    </div>
  );
}

function readSaved(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? [...new Set(saved.filter((x): x is string => typeof x === "string" && qualityChecks.includes(x)))] : [];
  } catch { return []; }
}

function QualityList() {
  const [checked, setChecked] = useState<string[]>(readSaved);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(checked)); } catch { /* sin almacenamiento, la lista sigue funcionando */ }
  }, [checked]);
  const toggle = (item: string) => setChecked((c) => (c.includes(item) ? c.filter((x) => x !== item) : [...c, item]));
  return (
    <div className="quality">
      <p className="quality__count" aria-live="polite"><span className="numerals">{checked.length}</span> de {qualityChecks.length} controles marcados en este navegador</p>
      <ul className="quality__list">
        {qualityChecks.map((item) => (
          <li key={item}>
            <label className={checked.includes(item) ? "is-done" : ""}>
              <input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      {checked.length > 0 && <button type="button" className="btn" onClick={() => setChecked([])}>Desmarcar todo</button>}
    </div>
  );
}

export function WorkshopPage() {
  return (
    <PageFrame title="Taller">
      <PageHead
        theme="melton"
        eyebrow="Taller"
        title={<>Herramientas<em>del equipo.</em></>}
        intro={
          <>
            <p>Dos herramientas de trabajo para el equipo de promoción: un estimador de presupuesto y la lista de controles antes de producir.</p>
            <p className="soft">No son precios ni pedidos. Todo se calcula en tu navegador.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="budget-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="budget-title" className="h2">Estimador de presupuesto</h2>
            <p className="soft">Escribe tus propias estimaciones o, cuando lleguen, las cotizaciones formales. La referencia del proyecto es de {money(REFERENCE_LIMIT)} por estudiante para las tres prendas y los extras.</p>
          </div>
          <Budget />
        </div>
      </section>
      <section className="theme-sleeve-deep section" aria-labelledby="quality-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="quality-title" className="h2">Controles antes de producir</h2>
            <p className="soft">Marca cada control cuando exista el documento o la muestra que lo respalda. Las marcas se guardan solo en este navegador.</p>
          </div>
          <QualityList />
        </div>
      </section>
    </PageFrame>
  );
}
