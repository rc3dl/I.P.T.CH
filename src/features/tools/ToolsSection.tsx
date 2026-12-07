import { useEffect, useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Popover from "@radix-ui/react-popover";
import * as Toast from "@radix-ui/react-toast";
import { ArrowUpRight, Copy, Info, Wallet } from "lucide-react";
import { academicEmblems, personalPatches } from "../../data/patches";
import { assetUrl } from "../../data/products";
import { usePersonalizationStore } from "../../stores/personalization-store";

const qualityChecks = [
  "Composición y gramaje verificados con proveedor",
  "Polo: muestra de poliéster sublimable 160–220 GSM recibida",
  "French Terry: muestras 260 / 280 / 300 GSM",
  "Melton lana/nylon y PU mate tipo gamuza crema recibidos",
  "Rib 2×2 tricolor aprobado",
  "Strike-off de sublimación del jaguar sobre poliéster",
  "Muestra Chenille y Tackle Twill",
  "Prueba de bordado y appliqué",
  "Encogimiento y solidez al lavado",
  "Pilling y resistencia de costuras",
  "Prototipo físico de cada prenda",
  "Inspección posterior al lavado",
  "Aprobación escrita antes de producción masiva"
];

function MyKitSummary() {
  const academicId = usePersonalizationStore((state) => state.selectedAcademicId);
  const personalId = usePersonalizationStore((state) => state.selectedPersonalPatchId);
  const studentName = usePersonalizationStore((state) => state.studentName);
  const getSummary = usePersonalizationStore((state) => state.getSummary);
  const academic = academicEmblems.find((item) => item.id === academicId);
  const personal = personalPatches.find((item) => item.id === personalId);
  const [toastOpen, setToastOpen] = useState(false);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(getSummary());
      setToastOpen(true);
    } catch {
      setToastOpen(false);
    }
  };

  return (
    <div className="mykit-layout" id="mi-kit">
      <div className="mykit-thumb"><img src={assetUrl("site_image_002.webp")} alt="Chaqueta Varsity de referencia" loading="lazy"/><span className="mono">PREVIEW / VARSITY 2027</span></div>
      <div className="mykit-content">
        <div className="mykit-heading"><div><p className="eyebrow">YOUR LOCAL CONFIGURATION</p><h3>MI KIT<span> / 2027</span></h3></div><span className="local-pill">NO ES UN PEDIDO</span></div>
        <div className="kit-summary-grid">
          <div><span className="mono">ESTUDIANTE</span><strong>{studentName.trim() || "Nombre pendiente"}</strong></div>
          <div><span className="mono">ACADÉMICO</span><strong>{academic ? academic.label : "Pendiente de elegir"}</strong></div>
          <div><span className="mono">PERSONAL</span><strong>{personal ? personal.label : "Pendiente de elegir"}</strong></div>
          <div><span className="mono">ESTADO</span><strong>{academic && personal && studentName.trim() ? "Selección completa · vista previa" : "Selección parcial"}</strong></div>
        </div>
        <div className="kit-patch-previews"><div><span className="kit-patch-shape academic">{academic?.number ?? "—"}</span><small>ACADÉMICO · {academic ? "PENDIENTE DE ARTE" : "SIN ELEGIR"}</small></div><div><span className="kit-patch-shape personal">{personal?.number ?? "—"}</span><small>PERSONAL · {personal ? "PENDIENTE DE ARTE" : "SIN ELEGIR"}</small></div></div>
        <p className="kit-note">Las insignias seleccionadas son marcadores temporales. Los cinco programas académicos visibles proceden de una fuente pública reciente y requieren confirmación del plantel. Los diez motivos personales son conceptos provisionales; su arte final también requiere aprobación.</p>
        <div className="kit-actions"><a className="button-gold" href="configurador.html">EDITAR MI VARSITY <ArrowUpRight size={15}/></a><button className="button-ghost" onClick={copySummary}><Copy size={15}/> COPIAR RESUMEN</button></div>
      </div>
      <Toast.Provider swipeDirection="right">
        <Toast.Root open={toastOpen} onOpenChange={setToastOpen} className="toast-root">
          <Toast.Title>Resumen copiado</Toast.Title><Toast.Description>Tu configuración local está en el portapapeles.</Toast.Description>
        </Toast.Root>
        <Toast.Viewport className="toast-viewport"/>
      </Toast.Provider>
    </div>
  );
}

const decisionItems = [
  { label: "Dirección Collegiate Streetwear", status: "vigente", detail: "Lenguaje universitario, urbano y editorial." },
  { label: "Paleta cromática", status: "por validar", detail: "Dirección digital verde, dorado antiguo y crema; tonos físicos pendientes de lab dip." },
  { label: "Tres modelos principales", status: "vigente", detail: "Polo, Varsity y Hoodie como colección base." },
  { label: "Diseños originales de las prendas", status: "vigente", detail: "Imágenes maestras conservadas como referencias conceptuales." },
  { label: "Composición textil", status: "por validar", detail: "Pendiente de fichas y swatches identificados de proveedores." },
  { label: "Prototipos físicos", status: "pendiente", detail: "Se requiere una muestra de cada prenda antes de fabricar." },
  { label: "Diez motivos personales", status: "pendiente", detail: "Existen conceptos provisionales; falta aprobar el arte textil final." },
  { label: "Oferta académica y parches", status: "por validar", detail: "Cinco programas aparecen en fuentes recientes; el plantel debe confirmar oferta 2027 y nombres oficiales." },
  { label: "Insignia institucional", status: "referencia", detail: "Archivo original disponible; digitalización para bordado por validar." },
  { label: "Pruebas de calidad", status: "pendiente", detail: "Encogimiento, lavado, solidez, pilling, costuras y adornos." },
  { label: "Cotizaciones y precios", status: "pendiente", detail: "No hay precios comerciales confirmados." },
  { label: "Producción masiva · 1,500 unidades", status: "no aprobado", detail: "No autorizar hasta aprobar muestras y prototipos por escrito." }
];

function DecisionStatus() {
  const [filter, setFilter] = useState("todos");
  const [query, setQuery] = useState("");
  const filters = ["todos", "vigente", "por validar", "pendiente", "referencia", "no aprobado"];
  const visible = decisionItems.filter((item) => (filter === "todos" || item.status === filter) && (item.label + " " + item.detail).toLowerCase().includes(query.toLowerCase()));
  return <div className="decision-tool">
    <div className="decision-toolbar">
      <div className="decision-filters">{filters.map((value) => <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value}</button>)}</div>
      <input className="decision-search" aria-label="Buscar estado" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar decisión..."/>
    </div>
    <div className="decision-list">{visible.map((item, index) => <div className="decision-row" key={item.label}><span className="mono">{String(index + 1).padStart(2,"0")}</span><div><strong>{item.label}</strong><p>{item.detail}</p></div><span className={"decision-state state-" + item.status.replaceAll(" ","-")}>{item.status}</span></div>)}</div>
    <p className="tool-footnote">“Vigente” describe una dirección visual seleccionada; no significa que el producto o sus materiales estén aprobados para fabricación.</p>
  </div>;
}

function BudgetTool() {
  const [students, setStudents] = useState(1500);
  const [varsity, setVarsity] = useState("");
  const [hoodie, setHoodie] = useState("");
  const [polo, setPolo] = useState("");
  const [extras, setExtras] = useState("");
  const total = useMemo(() => {
    const amount = (value: string) => {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
    };
    return Math.round(([varsity, hoodie, polo, extras].reduce((sum, value) => sum + amount(value), 0) + Number.EPSILON) * 100) / 100;
  }, [varsity, hoodie, polo, extras]);
  const format = (value: number) => new Intl.NumberFormat("es-PA", { style: "currency", currency: "USD" }).format(value);
  return <div className="budget-tool">
    <div className="tool-disclaimer"><Info size={17}/> Introduce estimaciones propias. No son cotizaciones ni precios recibidos de fabricantes.<Popover.Root><Popover.Trigger asChild><button className="popover-trigger" aria-label="Información del presupuesto">?</button></Popover.Trigger><Popover.Portal><Popover.Content className="popover-content" side="bottom" align="end"><strong>Referencia de presupuesto</strong><p>El límite de USD 100 es una referencia del proyecto para las tres prendas juntas. Introduce importes cuando recibas cotizaciones formales.</p><Popover.Arrow className="tooltip-arrow"/></Popover.Content></Popover.Portal></Popover.Root></div>
    <div className="budget-inputs">
      <label>ESTUDIANTES<input type="number" min="1" value={students} onChange={(e) => setStudents(Math.max(1, Math.floor(Number(e.target.value) || 1)))}/></label>
      <label>VARSITY · USD<input type="number" min="0" step=".5" value={varsity} onChange={(e) => setVarsity(e.target.value)}/></label>
      <label>HOODIE · USD<input type="number" min="0" step=".5" value={hoodie} onChange={(e) => setHoodie(e.target.value)}/></label>
      <label>POLO · USD<input type="number" min="0" step=".5" value={polo} onChange={(e) => setPolo(e.target.value)}/></label>
      <label>PARCHES / EXTRAS · USD<input type="number" min="0" step=".5" value={extras} onChange={(e) => setExtras(e.target.value)}/></label>
    </div>
    <div className="budget-result"><div><span className="mono">TOTAL POR ESTUDIANTE</span><strong>{format(total)}</strong><small>{total <= 100 ? "Dentro del límite de referencia" : "Supera el límite de referencia"}</small></div><div><span className="mono">TOTAL DE LA PROMOCIÓN</span><strong>{format(total * students)}</strong><small>Base editable: {students.toLocaleString("es-PA")} estudiantes</small></div></div>
    <div className="budget-meter"><span style={{ width: Math.min(total / 100 * 100, 100) + "%" }}/></div>
    <p className="tool-footnote">Límite de referencia: USD 100 por estudiante para las tres prendas y extras. Margen: {format(100 - total)}.</p>
  </div>;
}

function QualityTool() {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("iptch-quality-v2") || "[]");
      if (!Array.isArray(saved)) return [];
      return [...new Set(saved.filter((item): item is string => typeof item === "string" && qualityChecks.includes(item)))];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try { localStorage.setItem("iptch-quality-v2", JSON.stringify(checked)); }
    catch { /* El checklist sigue funcionando aunque el navegador bloquee el almacenamiento. */ }
  }, [checked]);
  const toggle = (item: string) => setChecked((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
  return <div className="quality-tool">
    <div className="quality-progress"><strong>{checked.length} / {qualityChecks.length}</strong><span>CONTROLES MARCADOS EN ESTE NAVEGADOR</span><div><i style={{ width: (checked.length / qualityChecks.length * 100) + "%" }}/></div></div>
    <div className="quality-list">{qualityChecks.map((item) => <label key={item} className={checked.includes(item) ? "done" : ""}><input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)}/><span>{item}</span></label>)}</div>
    <div className="standards-note">Métodos de ensayo de referencia: ISO 5077 (cambios dimensionales), ISO 105-C06 (solidez al lavado), ISO 12945-2 (pilling) e ISO 13934-1 (tracción de tejidos de calada cuando aplique). No se declara cumplimiento sin informes de ensayo.</div>
  </div>;
}

function ComparisonTool() {
  return <div className="comparison-wrap"><table className="comparison-table"><thead><tr><th>DETALLE</th><th>VARSITY</th><th>HOODIE</th><th>POLO</th></tr></thead><tbody>
    <tr><th>Construcción</th><td>Melton lana/nylon + PU mate tipo gamuza</td><td>French Terry loopback</td><td>Poliéster 100% para sublimación</td></tr>
    <tr><th>Objetivo</th><td>Melton 80/20; referencia 24 oz sin conversión confirmada · PU 0.8 mm</td><td>280–300 GSM; comparar muestras</td><td>160–220 GSM; ficha pendiente</td></tr>
    <tr><th>Decoración</th><td>Chenille, bordado plano y Tackle Twill</td><td>Appliqué ligero y bordado</td><td>Jaguar sublimado y bordado plano</td></tr>
    <tr><th>Personalización</th><td>Emblema académico + parche personal + nombre</td><td>Nombre, identidad común</td><td>Identidad común</td></tr>
    <tr><th>Estado</th><td>Materiales por validar</td><td>Materiales por validar</td><td>Materiales por validar</td></tr>
  </tbody></table></div>;
}

export function ToolsSection() {
  return (
    <section className="tools-section section-pad" id="herramientas">
      <div className="section-intro"><div><p className="eyebrow">06 / THE WORKROOM</p><h2>BUILD IT.<br/><em>PLAN IT.</em></h2></div><p>Herramientas locales para organizar las elecciones, estimar el presupuesto y preparar la validación de muestras. No hay pedidos ni pagos.</p></div>
      <MyKitSummary/><p className="tool-footnote size-guide-note">GUÍA DE TALLAS: medidas oficiales pendientes de la hoja graduada del fabricante. No se publica una tabla de medidas hasta recibir y validar ese documento.</p>
      <Tabs.Root defaultValue="status" className="tools-tabs">
        <Tabs.List className="tool-tab-list" aria-label="Herramientas de colección">
          <Tabs.Trigger value="status">ESTADO</Tabs.Trigger>
          <Tabs.Trigger value="budget"><Wallet size={15}/> PRESUPUESTO</Tabs.Trigger>
          <Tabs.Trigger value="quality">CALIDAD</Tabs.Trigger>
          <Tabs.Trigger value="compare">COMPARAR</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="status" className="tool-tab-panel"><DecisionStatus/></Tabs.Content>
        <Tabs.Content value="budget" className="tool-tab-panel"><BudgetTool/></Tabs.Content>
        <Tabs.Content value="quality" className="tool-tab-panel"><QualityTool/></Tabs.Content>
        <Tabs.Content value="compare" className="tool-tab-panel"><ComparisonTool/></Tabs.Content>
      </Tabs.Root>
    </section>
  );
}