import type { CSSProperties } from "react";

/**
 * Laurel ornamental de la interfaz, hecho solo con CSS (sin SVG ni ilustración generada).
 * Es un detalle de diseño, no una insignia: nunca sustituye al escudo ni a los parches reales.
 * Cada rama es un arco fino con pares de hojas puntiagudas; la derecha es el reflejo de la izquierda.
 * --a: ángulo de la hoja sobre el arco (0° = derecha, 90° = abajo, 180° = izquierda).
 * --t: inclinación respecto a la tangente (negativo = hacia fuera). --s: escala de la hoja.
 */
const LEAVES: { a: number; t: number; s: number }[] = [
  ...[118, 146, 174, 202, 230].map((a, i) => ({ a, t: -34, s: 1 - i * 0.04 })),
  ...[128, 156, 184, 212].map((a, i) => ({ a, t: 30, s: 0.82 - i * 0.04 }))
];

function Branch({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <span className={`laurel__branch${mirrored ? " laurel__branch--r" : ""}`}>
      {LEAVES.map((leaf, i) => (
        <i key={i} style={{ "--a": `${leaf.a}deg`, "--t": `${leaf.t}deg`, "--s": leaf.s, "--i": i } as CSSProperties} />
      ))}
    </span>
  );
}

export function Laurel({ size = "md", className = "" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  return (
    <span className={`laurel laurel--${size} ${className}`.trim()} aria-hidden="true">
      <Branch />
      <Branch mirrored />
    </span>
  );
}

/** Separador: dos arcos finos que suben hacia un laurel pequeño. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <span className={`flourish ${className}`.trim()} aria-hidden="true">
      <span className="flourish__arc" />
      <Laurel size="sm" />
      <span className="flourish__arc flourish__arc--r" />
    </span>
  );
}
