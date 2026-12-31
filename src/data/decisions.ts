import type { Status } from "./garmentNotes";

/**
 * Registro de decisiones del proyecto, agrupado por certeza.
 * Procede de la antigua pestaña «Estado» de Mi Kit y de las decisiones de producto confirmadas.
 */
export interface DecisionItem { label: string; detail: string; status: Status }

export const decisionItems: DecisionItem[] = [
  { label: "Colección de tres prendas", detail: "Polo, Varsity y Hoodie forman la colección base y aparecen en Inicio.", status: "confirmado" },
  { label: "No es una tienda", detail: "La web no vende, no reserva y no recoge pedidos ni pagos.", status: "confirmado" },
  { label: "Parches es una galería independiente", detail: "Muestra propuestas; no personaliza prendas.", status: "confirmado" },
  { label: "Comunidad para 12°", detail: "Espacio independiente; grado fijo 12° y grupo en texto libre.", status: "confirmado" },
  { label: "Configurador retirado", detail: "«Personalizar tu Varsity» se retiró y no se reconstruye.", status: "confirmado" },
  { label: "Dirección visual «Jornada»", detail: "El colegio a tres horas del día, con su verde, su oro y los estandartes de raso.", status: "propuesta" },
  { label: "Paleta cromática", detail: "Esmeralda, oro, crema, celeste y marino en pantalla; los tonos físicos dependen de pruebas de color.", status: "propuesta" },
  { label: "Láminas de diseño de las prendas", detail: "Imágenes digitales conservadas como referencia del diseño vigente.", status: "referencia" },
  { label: "Insignia institucional", detail: "Archivo original disponible. Faltan el permiso del colegio para usarla y validar su digitalización para bordado.", status: "referencia" },
  { label: "Composición textil", detail: "Pendiente de fichas y muestras identificadas del proveedor.", status: "pendiente" },
  { label: "Prototipos físicos", detail: "Hace falta una muestra de cada prenda antes de fabricar.", status: "pendiente" },
  { label: "Diez motivos personales", detail: "Hay conceptos provisionales; falta aprobar el arte textil.", status: "pendiente" },
  { label: "Oferta académica y parches", detail: "Doce especialidades activas según el equipo de la promoción; el instituto debe confirmar la lista y los nombres exactos. Cada una tiene una propuesta digital de parche, sin fabricar.", status: "pendiente" },
  { label: "Pruebas de calidad", detail: "Encogimiento, lavado, solidez, pilling, costuras y adornos.", status: "pendiente" },
  { label: "Cotizaciones y precios", detail: "No hay precios comerciales confirmados.", status: "pendiente" },
  { label: "Producción masiva", detail: "Referencia de 1.500 unidades. No se autoriza hasta aprobar muestras y prototipos por escrito.", status: "no-aprobado" }
];
