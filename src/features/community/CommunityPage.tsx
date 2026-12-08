import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, ImagePlus, Eye, EyeOff, ShieldCheck, X } from "lucide-react";
import "./community.css";

type ShareMode = "public" | "anonymous";

export function CommunityPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [mode, setMode] = useState<ShareMode>("public");
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [group, setGroup] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setPrepared(false);
    setMessage("");

    if (!selected) {
      setFile(null);
      return;
    }
    if (!selected.type.startsWith("image/")) {
      setFile(null);
      setMessage("Selecciona un archivo de imagen válido.");
      event.target.value = "";
      return;
    }
    if (selected.size > 12 * 1024 * 1024) {
      setFile(null);
      setMessage("La imagen supera el límite de 12 MB.");
      event.target.value = "";
      return;
    }
    setFile(selected);
  }

  function handlePrepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setMessage("Primero selecciona la imagen de tu diseño.");
      return;
    }
    if (mode === "public" && !name.trim()) {
      setMessage("Escribe el nombre que aparecerá junto a tu propuesta.");
      return;
    }
    setMessage("");
    setPrepared(true);
  }

  function clearImage() {
    setFile(null);
    setPrepared(false);
    setMessage("");
  }

  return (
    <div className="community-page">
      <section className="community-hero section-pad">
        <div className="community-hero-copy">
          <p className="eyebrow">IPTCH · PROMOCIÓN 2027 · COMMUNITY BOARD</p>
          <h1>TU IDEA.<br /><em>NUESTRA PROMOCIÓN.</em></h1>
          <p>¿Tienes otra propuesta para la Varsity, el Polo, el Hoodie o algún detalle de la promoción? Compártela y deja que todos conozcan tu diseño.</p>
          <a className="community-scroll-link" href="#share-design">COMPARTIR UNA PROPUESTA <ArrowUpRight size={15} /></a>
        </div>
        <div className="community-hero-art" aria-label="Espacio reservado para las ideas de la promoción">
          <span className="community-art-index">OPEN CALL / 2027</span>
          <div className="community-art-mark">2027</div>
          <span className="community-art-caption">MADE BY THE GENERATION</span>
        </div>
      </section>

      <section className="community-how section-pad" aria-label="Cómo funciona">
        <div className="community-section-heading">
          <p className="eyebrow">01 / PARTICIPA</p>
          <h2>UNA PROMOCIÓN.<br /><em>MILES DE IDEAS.</em></h2>
        </div>
        <div className="community-how-grid">
          <article><span>01</span><h3>SUBE TU DISEÑO</h3><p>Elige una imagen de tu propuesta desde tu teléfono o computadora.</p></article>
          <article><span>02</span><h3>ELIGE CÓMO APARECER</h3><p>Comparte tu nombre y grado o muestra la propuesta de forma anónima.</p></article>
          <article><span>03</span><h3>REVISA TU TARJETA</h3><p>Comprueba cómo se vería tu propuesta antes de enviarla a la comunidad.</p></article>
        </div>
      </section>

      <section className="community-submit section-pad" id="share-design">
        <div className="community-section-heading">
          <p className="eyebrow">02 / TU PROPUESTA</p>
          <h2>HAZLA <em>VISIBLE.</em></h2>
          <p>Prepara tu diseño y define qué información quieres mostrar.</p>
        </div>

        <div className="community-workspace">
          <form className="community-form" onSubmit={handlePrepare}>
            <div className="community-form-topline"><span>FORMULARIO DE PARTICIPACIÓN</span><span>PREVIEW MODE</span></div>

            <label className="community-upload" htmlFor="community-design-file">
              {previewUrl ? (
                <img className="community-upload-preview" src={previewUrl} alt="Vista previa del diseño seleccionado" />
              ) : (
                <span className="community-upload-empty">
                  <ImagePlus size={31} strokeWidth={1.4} />
                  <strong>SUBE LA IMAGEN DE TU DISEÑO</strong>
                  <small>PNG · JPG · WEBP · AVIF · MÁX. 12 MB</small>
                  <span className="community-upload-action">SELECCIONAR IMAGEN <ArrowUpRight size={14} /></span>
                </span>
              )}
              <input id="community-design-file" type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={handleFileChange} />
            </label>
            {file && <div className="community-file-row"><span>{file.name}</span><button type="button" onClick={clearImage} aria-label="Quitar imagen"><X size={16} /> Quitar</button></div>}

            <fieldset className="community-visibility">
              <legend>¿CÓMO QUIERES APARECER?</legend>
              <label className={mode === "public" ? "is-selected" : ""}>
                <input type="radio" name="community-visibility" value="public" checked={mode === "public"} onChange={() => { setMode("public"); setPrepared(false); }} />
                <Eye size={18} />
                <span><strong>PÚBLICO</strong><small>Mostrar mi nombre y grado</small></span>
              </label>
              <label className={mode === "anonymous" ? "is-selected" : ""}>
                <input type="radio" name="community-visibility" value="anonymous" checked={mode === "anonymous"} onChange={() => { setMode("anonymous"); setPrepared(false); }} />
                <EyeOff size={18} />
                <span><strong>ANÓNIMO</strong><small>Compartir sin mostrar mi nombre</small></span>
              </label>
            </fieldset>

            {mode === "public" && (
              <label className="community-field">
                <span>NOMBRE</span>
                <input value={name} onChange={event => { setName(event.target.value); setPrepared(false); }} maxLength={60} placeholder="¿Cómo quieres aparecer?" required />
              </label>
            )}

            <div className="community-field-grid">
              <label className="community-field">
                <span>GRADO</span>
                <select value={grade} onChange={event => { setGrade(event.target.value); setPrepared(false); }}>
                  <option value="">Seleccionar</option>
                  <option value="10.º grado">10.º grado</option>
                  <option value="11.º grado">11.º grado</option>
                  <option value="12.º grado">12.º grado</option>
                </select>
              </label>
              <label className="community-field">
                <span>GRUPO <small>OPCIONAL</small></span>
                <input value={group} onChange={event => { setGroup(event.target.value); setPrepared(false); }} maxLength={12} placeholder="Ej. A, B, C..." />
              </label>
            </div>

            <label className="community-field">
              <span>CUÉNTANOS SOBRE TU IDEA <small>OPCIONAL</small></span>
              <textarea value={description} onChange={event => { setDescription(event.target.value); setPrepared(false); }} maxLength={240} rows={3} placeholder="¿Qué hace especial a tu propuesta?" />
            </label>

            {message && <p className="community-form-message" role="alert">{message}</p>}
            <button className="community-prepare-button" type="submit">PREPARAR VISTA PREVIA <ArrowUpRight size={16} /></button>
            <p className="community-form-footnote"><ShieldCheck size={14} /> Tu imagen todavía no se publica ni se envía a ningún servidor.</p>
          </form>

          <aside className="community-preview-panel" aria-live="polite">
            <div className="community-preview-heading"><span>03 / VISTA PREVIA</span><span>{prepared ? "LISTA" : "EN ESPERA"}</span></div>
            <div className={"community-preview-card" + (prepared ? " is-prepared" : "")}>
              {previewUrl ? <img src={previewUrl} alt={prepared ? "Tu propuesta preparada" : "Vista previa de la imagen seleccionada"} /> : <div className="community-preview-placeholder"><ImagePlus size={34} /><span>TU DISEÑO<br />APARECERÁ AQUÍ</span></div>}
              <div className="community-preview-card-copy">
                <span className="community-preview-tag">IPTCH · PROMOCIÓN 2027</span>
                <h3>{prepared ? (mode === "anonymous" ? "ESTUDIANTE ANÓNIMO" : name.trim()) : "TU PROPUESTA"}</h3>
                <p>{[grade, group ? "Grupo " + group : ""].filter(Boolean).join(" · ") || "GRADO POR DEFINIR"}</p>
                {description.trim() && <blockquote>{description.trim()}</blockquote>}
              </div>
            </div>
            {prepared ? (
              <div className="community-preview-status"><span className="community-status-dot" /> VISTA PREVIA PREPARADA <p>Así se identificaría tu propuesta en la galería comunitaria cuando se habiliten las publicaciones.</p></div>
            ) : (
              <div className="community-preview-status is-waiting"><span className="community-status-dot" /> ESPERANDO TU DISEÑO <p>Selecciona una imagen y prepara la vista previa para revisar cómo aparecería.</p></div>
            )}
          </aside>
        </div>
      </section>

      <section className="community-gallery section-pad">
        <div className="community-section-heading">
          <p className="eyebrow">04 / GALERÍA COMUNITARIA</p>
          <h2>LAS IDEAS QUE<br /><em>HACEN GENERACIÓN.</em></h2>
          <p>Este será el espacio para descubrir las propuestas de otros estudiantes.</p>
        </div>
        <div className="community-gallery-empty">
          <div className="community-gallery-symbol">✳</div>
          <span>COMMUNITY GALLERY / COMING SOON</span>
          <h3>EL PRÓXIMO DISEÑO<br />PUEDE SER EL TUYO.</h3>
          <p>La galería pública se activará cuando esté disponible el sistema de publicaciones compartidas. Por ahora puedes preparar y revisar tu propuesta en esta página.</p>
        </div>
      </section>
    </div>
  );
}
