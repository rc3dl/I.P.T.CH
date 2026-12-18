import { statusLabel, statusMeaning, type Status } from "../../data/garmentNotes";

export function StatusTag({ status, label }: { status: Status; label?: string }) {
  return (
    <span className={`tag tag--${status}`} title={statusMeaning[status]}>
      {label ?? statusLabel[status]}
    </span>
  );
}

/** Leyenda reutilizable: explica la gramática de las etiquetas. */
export function StatusLegend({ statuses = ["confirmado", "propuesta", "referencia", "pendiente"] as Status[] }) {
  return (
    <dl className="legend" aria-label="Cómo leer las etiquetas">
      {statuses.map((status) => (
        <div className="legend__item" key={status}>
          <dt><StatusTag status={status} /></dt>
          <dd>{statusMeaning[status]}</dd>
        </div>
      ))}
    </dl>
  );
}
