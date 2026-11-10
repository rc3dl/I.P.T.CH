// ============================================================================
// SETTING ROW — pieza base de la pantalla de Ajustes.
// ----------------------------------------------------------------------------
// Estructura "¿qué es? → ¿para qué sirve? → control": el título dice qué ajusta,
// la ayuda explica el efecto real y el control a la derecha es la acción.
// Toggle y Segmented son los dos controles que se repiten.
// ============================================================================

import { cn } from "@/lib/utils";

export function Toggle({ on, onChange, labelOn = "Activado", labelOff = "Desactivado" }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn(
        "chip min-w-[6.4rem] justify-center hover:border-gold",
        on ? "chip-gold" : "text-dim"
      )}
    >
      {on ? `● ${labelOn}` : `○ ${labelOff}`}
    </button>
  );
}

export function Segmented({ value, options, onChange }) {
  return (
    <div className="seg" role="group">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          data-on={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function SettingRow({ title, help, children }) {
  return (
    <div className="setting-row">
      <div className="min-w-0 flex-1">
        <div className="font-heading text-[0.5rem] uppercase leading-relaxed text-ink">{title}</div>
        {help ? <p className="mt-1 font-body text-[0.78rem] leading-snug text-dim">{help}</p> : null}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}