import type { ProductId } from "./products";

/**
 * Estado de cada dato que aparece en la web.
 * confirmado: decisión del proyecto confirmada por el usuario.
 * propuesta: especificación de diseño todavía sin ficha técnica ni muestra.
 * referencia: imagen o documento de referencia; no prueba calidad ni aprobación.
 * pendiente: falta un documento, una muestra o una aprobación concreta.
 * proveedor: declaración comercial de un proveedor, sin verificación independiente.
 * no-aprobado: explícitamente no autorizado.
 */
export type Status = "confirmado" | "propuesta" | "referencia" | "pendiente" | "proveedor" | "no-aprobado";

export const statusLabel: Record<Status, string> = {
  confirmado: "Confirmado",
  propuesta: "Propuesta",
  referencia: "Referencia",
  pendiente: "Pendiente",
  proveedor: "Dice el proveedor",
  "no-aprobado": "No aprobado"
};

export const statusMeaning: Record<Status, string> = {
  confirmado: "Decisión del proyecto confirmada.",
  propuesta: "Especificación de diseño sin ficha técnica ni muestra física.",
  referencia: "Imagen o documento que orienta; no prueba calidad ni aprobación.",
  pendiente: "Falta un documento, una muestra o una aprobación.",
  proveedor: "Declaración comercial sin verificación independiente.",
  "no-aprobado": "No está autorizado."
};

/** Puntos anotados sobre los dibujos técnicos. x/y en el viewBox 0 0 400 420 de GarmentFlat. */
export interface GarmentNote {
  x: number;
  y: number;
  title: string;
  detail: string;
  status: Status;
}

export const garmentNotes: Record<ProductId, GarmentNote[]> = {
  polo: [
    { x: 262, y: 300, title: "Cuerpo verde en poliéster 100 %", detail: "Interlock o piqué fino apto para sublimación. Objetivo de 160–220 GSM sin ficha técnica.", status: "propuesta" },
    { x: 152, y: 262, title: "Jaguar sublimado de gran formato", detail: "Color, definición y estabilidad tras lavado dependen de una prueba de impresión (strike-off).", status: "pendiente" },
    { x: 70, y: 150, title: "Mangas negras con franja dorada", detail: "Franja dorada en los puños.", status: "propuesta" },
    { x: 200, y: 92, title: "Cuello rib rayado y botones dorados", detail: "Rib verde y dorado; botones en dorado antiguo.", status: "propuesta" },
    { x: 254, y: 125, title: "IPTCH y laureles bordados", detail: "Bordado plano con relleno tatami y contornos satinados.", status: "propuesta" },
    { x: 318, y: 118, title: "Insignia institucional", detail: "Fija en la manga izquierda. El Polo no lleva parches personales ni académicos.", status: "propuesta" }
  ],
  varsity: [
    { x: 236, y: 250, title: "Cuerpo en Melton verde bosque", detail: "Referencia principal: lana/nylon 80/20 (24 oz comercial). Falta su equivalencia en g/m².", status: "propuesta" },
    { x: 58, y: 210, title: "Mangas crema en PU mate tipo gamuza", detail: "0,8 mm de referencia. Alternativa a muestrear: Melton crema. No es cuero ni sarga.", status: "propuesta" },
    { x: 200, y: 369, title: "Rib 2×2 tricolor", detail: "Verde, crema y dorado en cuello, puños y cintura. Recuperación y color por probar.", status: "propuesta" },
    { x: 250, y: 144, title: "I gótica en chenille", detail: "Con borde satinado. El arte final no existe todavía.", status: "pendiente" },
    { x: 152, y: 138, title: "CLASS OF 27 en Tackle Twill", detail: "Aplicación por capas con laureles. Arte y escala pendientes.", status: "pendiente" },
    { x: 152, y: 196, title: "Parche personal", detail: "Pequeño, en el pecho derecho. Distribución provisional.", status: "pendiente" },
    { x: 76, y: 150, title: "Parche académico", detail: "Manga derecha. Programas por confirmar con el instituto.", status: "pendiente" },
    { x: 324, y: 150, title: "Insignia institucional", detail: "Manga izquierda. Distribución provisional, sujeta a aprobación.", status: "pendiente" }
  ],
  hoodie: [
    { x: 248, y: 236, title: "French Terry loopback sin cepillar", detail: "Mezcla inicial 80 % algodón / 20 % poliéster. Comparar muestras de 260, 280 y 300 GSM.", status: "propuesta" },
    { x: 200, y: 52, title: "Forro de capucha dorado", detail: "Single Jersey ligero de 160–190 GSM. No es el tejido principal.", status: "propuesta" },
    { x: 182, y: 140, title: "Cordones crema, terminales dorados", detail: "Solo donde resulte apropiado; revisar seguridad y comodidad.", status: "pendiente" },
    { x: 200, y: 296, title: "Bolsillo canguro con vivo dorado", detail: "Esquinas reforzadas y vivo textil cosido.", status: "propuesta" },
    { x: 248, y: 138, title: "IPTCH en el pecho", detail: "Appliqué ligero con borde bordado.", status: "propuesta" },
    { x: 78, y: 160, title: "Insignia institucional", detail: "En una manga; «2027» vertical en la opuesta.", status: "propuesta" },
    { x: 326, y: 186, title: "2027 vertical", detail: "Aplicación ligera en la manga opuesta a la insignia.", status: "propuesta" }
  ]
};
