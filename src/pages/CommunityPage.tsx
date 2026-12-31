import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";

/** Decisión de producto: Comunidad es solo para 12°. El grado no es editable. */
export const COMMUNITY_GRADE = "12°";

type ShareMode = "nombre" | "anonimo";
const MAX_BYTES = 12 * 1024 * 1024;
const ACCEPTED = ["image/png", "image/jpeg", "image/webp", "image/avif"];

/** `open` se activa cuando inicie el año escolar; hasta entonces el formulario queda bloqueado. */
export function CommunityPage({ open = false }: { open?: boolean }) {
  const formId = useId();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [mode, setMode] = useState<ShareMode>("nombre");
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const [about, setAbout] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!file) { setPreviewUrl(""); return; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const touch = () => { setReady(false); setError(""); };

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    touch();
    const selected = event.target.files?.[0] ?? null;
    if (!selected) { setFile(null); return; }
    if (!ACCEPTED.includes(selected.type)) { setFile(null); setError("Ese archivo no es una imagen PNG, JPG, WEBP o AVIF. Elige otra."); event.target.value = ""; return; }
    if (selected.size > MAX_BYTES) { setFile(null); setError("La imagen pesa más de 12 MB. Reduce su tamaño y vuelve a elegirla."); event.target.value = ""; return; }
    setFile(selected);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) { setError("Elige primero la imagen de tu propuesta."); return; }
    if (mode === "nombre" && !name.trim()) { setError("Escribe el nombre que aparecerá en la tarjeta o elige aparecer sin nombre."); return; }
    setError("");
    setReady(true);
  }

  const shownName = mode === "anonimo" ? "Sin nombre" : name.trim() || "Tu nombre";
  const groupText = group.trim();

  return (
    <PageFrame title="Comunidad">
      <PageHead
        image="modelo-polo-de-pie"
        theme="melton-deep"
        eyebrow="Comunidad"
        title={<>Ideas de la promoción<em>de 12°.</em></>}
        intro={
          <>
            <p>Un espacio para las propuestas de compañeros de 12°: otra idea para una prenda, un parche o un detalle de la promoción.</p>
            <p className="soft">Es independiente de la colección principal.</p>
            {!open && <p><strong>Votar y proponer están cerrados. Abrirán cuando inicie el año escolar.</strong></p>}
          </>
        }
      />

      <section className="theme-sleeve section" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="h2 community-steps-title">Cómo preparar <em>tu propuesta.</em></h2>
          <ol className="steps">
            <li><strong>Elige la imagen</strong><span>Un dibujo, boceto o montaje de tu idea, desde el teléfono o la computadora.</span></li>
            <li><strong>Decide cómo apareces</strong><span>Con tu nombre o sin él. El grado es siempre 12°; el grupo lo escribes tú.</span></li>
            <li><strong>Revisa la tarjeta</strong><span>Comprueba cómo se vería. La imagen no sale de tu dispositivo.</span></li>
          </ol>

          <div className="community-work">
            <form className="community-form" onSubmit={onSubmit} aria-describedby={`${formId}-privacy`} noValidate>
              <fieldset className="community-lock" disabled={!open}>
              <label className="upload" htmlFor={`${formId}-file`}>
                {previewUrl
                  ? <img src={previewUrl} alt="Imagen elegida para la propuesta" className="upload__img" />
                  : <span className="upload__empty"><ImagePlus size={30} strokeWidth={1.5} aria-hidden="true" /><strong>Elegir imagen</strong><span>PNG, JPG, WEBP o AVIF. Hasta 12 MB.</span></span>}
                <input id={`${formId}-file`} type="file" accept={ACCEPTED.join(",")} onChange={onFile} className="sr-only" />
              </label>
              {file && (
                <div className="upload__row">
                  <span>{file.name}</span>
                  <button type="button" onClick={() => { setFile(null); touch(); }}><X size={16} aria-hidden="true" /> Quitar imagen</button>
                </div>
              )}

              <fieldset className="choice">
                <legend className="field__label">Cómo quieres aparecer</legend>
                <label><input type="radio" name={`${formId}-mode`} checked={mode === "nombre"} onChange={() => { setMode("nombre"); touch(); }} /> Con mi nombre</label>
                <label><input type="radio" name={`${formId}-mode`} checked={mode === "anonimo"} onChange={() => { setMode("anonimo"); touch(); }} /> Sin nombre</label>
              </fieldset>

              {mode === "nombre" && (
                <label className="field">
                  <span className="field__label">Nombre</span>
                  <input type="text" value={name} maxLength={60} autoComplete="off" onChange={(e) => { setName(e.target.value); touch(); }} />
                </label>
              )}

              <div className="community-form__pair">
                <div className="field field--fixed">
                  <span className="field__label" id={`${formId}-grade`}>Grado</span>
                  <span className="field__value" aria-labelledby={`${formId}-grade`} data-testid="community-grade">{COMMUNITY_GRADE}<small>Fijo</small></span>
                </div>
                <label className="field">
                  <span className="field__label">Grupo o sección <small className="field__hint">opcional</small></span>
                  <input type="text" value={group} maxLength={30} autoComplete="off" onChange={(e) => { setGroup(e.target.value); touch(); }} />
                </label>
              </div>

              <label className="field">
                <span className="field__label">Sobre tu idea <small className="field__hint">opcional</small></span>
                <textarea value={about} maxLength={240} rows={3} onChange={(e) => { setAbout(e.target.value); touch(); }} />
                <span className="field__hint">{about.length} de 240 caracteres</span>
              </label>

              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn--solid">{open ? "Preparar vista previa" : "Propuestas cerradas"}</button>
              <p className="field__hint" id={`${formId}-privacy`}>{open ? "Nada de lo que escribas se guarda ni se envía. Al cerrar o recargar la página, desaparece." : "Votar y proponer están cerrados. Abrirán cuando inicie el año escolar."}</p>
              </fieldset>
            </form>

            <aside className="preview" aria-live="polite" aria-label="Vista previa de la tarjeta">
              <div className="preview__bar">
                <span>Vista previa local</span>
                <StatusTag status="pendiente" label="No publicada" />
              </div>
              <article className={"preview__card" + (ready ? " is-ready" : "")}>
                <div className="preview__image">
                  {previewUrl ? <img src={previewUrl} alt="" /> : <span>Tu imagen aparecerá aquí</span>}
                </div>
                <div className="preview__body">
                  <p className="preview__who">{shownName}</p>
                  <p className="preview__group">{COMMUNITY_GRADE}{groupText ? `, grupo ${groupText}` : ""}</p>
                  {about.trim() && <p className="preview__about">{about.trim()}</p>}
                </div>
              </article>
              <p className="soft preview__status">
                {!open ? "Aquí se verá tu tarjeta cuando abran las propuestas." : ready ? "Así se vería tu tarjeta cuando la galería de compañeros esté activa." : "Elige una imagen y prepara la vista previa para revisar tu tarjeta."}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="theme-melton section" aria-labelledby="board-title">
        <div className="wrap community-board">
          <div>
            <h2 id="board-title" className="h2">Galería de compañeros</h2>
            <p className="soft">Todavía no hay propuestas publicadas.</p>
          </div>
          <div className="community-board__empty">
            <p>Para publicar propuestas de forma real hacen falta permisos del instituto, una persona que modere y una revisión de privacidad. Por eso todavía está vacía.</p>
            {open && <a className="btn" href="#steps-title">Preparar mi propuesta</a>}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
