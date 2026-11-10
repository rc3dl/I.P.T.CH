// ============================================================================
// FORMAT — utilidades de número y texto.
// ----------------------------------------------------------------------------
// Un solo lugar para formatear, así los precios del campamento y los números
// del HUD siempre se ven igual. Usamos locale "es" de forma explícita para que
// el servidor y el navegador pinten lo mismo (evita errores de hidratación).
// ============================================================================

export function fmt(n) {
  const v = Math.round(Number(n) || 0);
  return v.toLocaleString("es-ES");
}

export function compact(n) {
  const v = Number(n) || 0;
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 10_000) return `${(v / 1000).toFixed(1)}k`;
  return fmt(v);
}

export function mult(n) {
  const v = Number(n) || 1;
  return `×${v.toFixed(v % 1 === 0 ? 0 : 2)}`;
}

export function pct(n) {
  return `${Math.round((Number(n) || 0) * 100)} %`;
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function shortDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return d && m ? `${d}/${m}/${String(y).slice(2)}` : iso;
}

export function roman(n) {
  return ["I", "II", "III", "IV", "V"][Math.max(0, Math.min(4, (n || 1) - 1))];
}