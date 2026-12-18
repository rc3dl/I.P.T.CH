import type { ProductId } from "../../data/products";
import { garmentNotes } from "../../data/garmentNotes";

/*
  Dibujos técnicos (flats) originales de las tres prendas, vista frontal.
  Son diagramas de diseño, no fotografías ni renders: muestran construcción
  y zonas de aplicación. Las zonas cuyo arte o ubicación no está aprobado
  se dibujan en hilván (línea discontinua), igual que en la interfaz.
*/

type Variant = "colour" | "line";

interface GarmentFlatProps {
  garment: ProductId;
  variant?: Variant;
  /** Muestra los puntos numerados de garmentNotes. */
  markers?: boolean;
  activeMarker?: number | null;
  onMarker?: (index: number | null) => void;
  /** Animación de trazo al montar (una sola vez). */
  draw?: boolean;
  className?: string;
  title?: string;
}

const titles: Record<ProductId, string> = {
  polo: "Dibujo técnico del Polo IPTCH, vista frontal",
  varsity: "Dibujo técnico de la Varsity Jacket, vista frontal",
  hoodie: "Dibujo técnico del Hoodie IPTCH, vista frontal"
};

function Polo() {
  return (
    <>
      <g className="f-sleeve-b">
        <path className="f-seam" pathLength={1} d="M122 72 L74 92 L46 166 L96 182 L110 140 Z" />
        <path className="f-seam" pathLength={1} d="M278 72 L326 92 L354 166 L304 182 L290 140 Z" />
      </g>
      <path className="f-trim f-seam" pathLength={1} d="M52 152 L100 167 M348 152 L300 167" />
      <path className="f-body f-seam" pathLength={1} d="M122 72 L163 60 Q200 76 237 60 L278 72 Q284 108 290 140 L292 370 Q200 384 108 370 L110 140 Q116 108 122 72 Z" />
      <path className="f-body f-seam" pathLength={1} d="M163 60 Q200 47 237 60" />
      <path className="f-body f-seam" pathLength={1} d="M163 60 Q169 82 176 102 L200 86 L224 102 Q231 82 237 60" />
      <path className="f-trim f-seam" pathLength={1} d="M168 67 Q173 84 178 96 M232 67 Q227 84 222 96" />
      <path className="f-body f-seam" pathLength={1} d="M192 86 L192 152 L208 152 L208 86" />
      <g className="f-hardware">
        <circle cx="200" cy="104" r="3" />
        <circle cx="200" cy="122" r="3" />
        <circle cx="200" cy="140" r="3" />
      </g>
      <g className="f-zone">
        <path d="M118 192 C150 172 196 202 196 252 C196 312 150 352 116 342 Z" />
        <rect x="232" y="112" width="44" height="26" />
        <circle cx="318" cy="118" r="12" />
      </g>
    </>
  );
}

function Varsity() {
  return (
    <>
      <g className="f-sleeve-c">
        <path className="f-seam" pathLength={1} d="M106 72 L62 94 Q44 210 34 318 L80 326 Q92 232 100 148 Z" />
        <path className="f-seam" pathLength={1} d="M294 72 L338 94 Q356 210 366 318 L320 326 Q308 232 300 148 Z" />
      </g>
      <path className="f-stripe f-seam" pathLength={1} d="M58 232 L88 215 M56 244 L90 226 M342 232 L312 215 M344 244 L310 226" />
      <g className="f-rib">
        <path className="f-seam" pathLength={1} d="M34 318 L80 326 L78 350 L31 343 Z" />
        <path className="f-seam" pathLength={1} d="M366 318 L320 326 L322 350 L369 343 Z" />
      </g>
      <path className="f-body f-seam" pathLength={1} d="M106 72 L152 58 Q200 92 248 58 L294 72 Q302 112 300 148 L300 354 L100 354 L100 148 Q98 112 106 72 Z" />
      <path className="f-rib f-seam" pathLength={1} d="M152 58 Q200 92 248 58 L240 49 Q200 80 160 49 Z" />
      <path className="f-rib f-seam" pathLength={1} d="M100 354 L300 354 L298 384 L102 384 Z" />
      <path className="f-rib-line" d="M101 364 L299 364 M101 374 L299 374 M33 327 L79 334 M32 336 L79 342 M367 327 L321 334 M368 336 L321 342 M156 54 Q200 86 244 54" />
      <path className="f-seam f-line" pathLength={1} d="M200 75 L200 384" />
      <path className="f-body f-seam" pathLength={1} d="M122 256 L140 312 L148 309 L130 253 Z M278 256 L260 312 L252 309 L270 253 Z" />
      <g className="f-hardware">
        {[104, 144, 184, 224, 264, 304, 342].map((y) => <circle key={y} cx="208" cy={y} r="3.5" />)}
      </g>
      <g className="f-zone">
        <rect x="226" y="112" width="48" height="64" />
        <rect x="124" y="116" width="56" height="42" />
        <circle cx="152" cy="196" r="11" />
        <circle cx="76" cy="150" r="13" />
        <circle cx="324" cy="150" r="13" />
      </g>
    </>
  );
}

function Hoodie() {
  return (
    <>
      <g className="f-sleeve-h">
        <path className="f-seam" pathLength={1} d="M112 86 L70 104 Q50 210 42 320 L86 328 Q94 236 104 160 Z" />
        <path className="f-seam" pathLength={1} d="M288 86 L330 104 Q350 210 358 320 L314 328 Q306 236 296 160 Z" />
      </g>
      <g className="f-sleeve-h">
        <path className="f-seam" pathLength={1} d="M42 320 L86 328 L84 348 L39 341 Z" />
        <path className="f-seam" pathLength={1} d="M358 320 L314 328 L316 348 L361 341 Z" />
      </g>
      <path className="f-body f-seam" pathLength={1} d="M156 76 C140 44 156 14 200 10 C244 14 260 44 244 76 Z" />
      <path className="f-body f-seam" pathLength={1} d="M112 86 L160 72 L240 72 L288 86 Q298 124 296 160 L298 346 L102 346 L104 160 Q102 124 112 86 Z" />
      <path className="f-lining f-seam" pathLength={1} d="M174 84 C170 56 182 30 200 24 C218 30 230 56 226 84 L200 104 Z" />
      <path className="f-body f-seam" pathLength={1} d="M180 86 C178 62 188 40 200 34 C212 40 222 62 220 86 L200 100 Z" />
      
      <path className="f-body f-seam" pathLength={1} d="M102 346 L298 346 L296 374 L104 374 Z" />
      <path className="f-body f-seam" pathLength={1} d="M138 262 L262 262 L276 326 L124 326 Z" />
      <path className="f-trim f-seam" pathLength={1} d="M138 262 L127 312 M262 262 L273 312" />
      <path className="f-cord f-seam" pathLength={1} d="M186 96 L182 152 M214 96 L218 152" />
      <g className="f-hardware">
        <rect x="179" y="151" width="6" height="11" rx="1" />
        <rect x="215" y="151" width="6" height="11" rx="1" />
      </g>
      <g className="f-zone">
        <rect x="222" y="126" width="52" height="24" />
        <circle cx="78" cy="160" r="12" />
        <rect x="318" y="150" width="16" height="72" />
      </g>
    </>
  );
}

const drawings: Record<ProductId, () => React.JSX.Element> = { polo: Polo, varsity: Varsity, hoodie: Hoodie };

export function GarmentFlat({ garment, variant = "colour", markers = false, activeMarker = null, onMarker, draw = false, className = "", title }: GarmentFlatProps) {
  const Drawing = drawings[garment];
  const notes = garmentNotes[garment];
  return (
    <svg
      className={`flat flat--${garment} flat--${variant}${draw ? " flat--draw" : ""} ${className}`}
      viewBox="0 0 400 420"
      role="img"
      aria-label={title ?? titles[garment]}
    >
      <Drawing />
      {markers && (
        <g className="f-markers">
          {notes.map((note, i) => (
            <g
              key={note.title}
              className={"f-marker" + (activeMarker === i ? " is-active" : "") + (note.status === "pendiente" ? " is-pending" : "")}
              transform={`translate(${note.x} ${note.y})`}
              onPointerEnter={() => onMarker?.(i)}
              onPointerLeave={() => onMarker?.(null)}
              aria-hidden="true"
            >
              <circle r="11" />
              <text y="0.5" textAnchor="middle" dominantBaseline="middle">{i + 1}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
