/**
 * Especialidades activas según el equipo de la promoción (26-12-2026). Tapicería no está activa.
 * No es una lista oficial: el instituto debe confirmar los nombres exactos, y por eso la web muestra `shortName`.
 * `status` y `sourceLabel` describen la evidencia pública de cada una; "team-reported" = activa según el equipo,
 * con fuente pública antigua.
 */
export type AcademicProgramStatus = "recently-reported" | "team-reported" | "officially-confirmed" | "pending-school-confirmation";
export interface AcademicProgram { id:string; officialName:string; shortName:string; category:"bachillerato"|"perito"; status:AcademicProgramStatus; sourceLabel:string; sourceId:string; patchApproval:"approved"|"concept"|"pending"; visible:boolean; historicalNames?:string[] }
export const academicPrograms:AcademicProgram[] = [
{id:"electronica",officialName:"Bachiller en Electrónica",shortName:"Electrónica",category:"bachillerato",status:"recently-reported",sourceLabel:"Asamblea Nacional · 04-02-2025",sourceId:"asamblea-iptch-2025",patchApproval:"pending",visible:true},
{id:"tecnologia-mecanica",officialName:"Bachiller en Tecnología Mecánica",shortName:"Tecnología Mecánica",category:"bachillerato",status:"recently-reported",sourceLabel:"Asamblea Nacional · 04-02-2025",sourceId:"asamblea-iptch-2025",patchApproval:"pending",visible:true},
{id:"refrigeracion",officialName:"Bachiller en Refrigeración",shortName:"Refrigeración",category:"bachillerato",status:"recently-reported",sourceLabel:"Asamblea Nacional · 04-02-2025",sourceId:"asamblea-iptch-2025",patchApproval:"pending",visible:true},
{id:"maritimo",officialName:"Bachiller Marítimo",shortName:"Marítimo",category:"bachillerato",status:"recently-reported",sourceLabel:"Asamblea Nacional · 04-02-2025",sourceId:"asamblea-iptch-2025",patchApproval:"pending",visible:true},
{id:"informatica",officialName:"Bachiller en Informática",shortName:"Informática",category:"bachillerato",status:"pending-school-confirmation",sourceLabel:"Asamblea Nacional 2025 / Decreto Ejecutivo 39 de 2023",sourceId:"decreto-39-2023",patchApproval:"pending",visible:true,historicalNames:["Bachillerato en Tecnología e Informática"]},
{id:"electricidad",officialName:"Bachiller Industrial en Electricidad",shortName:"Electricidad",category:"bachillerato",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true},
{id:"construccion",officialName:"Bachiller Industrial en Construcción",shortName:"Construcción",category:"bachillerato",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true},
{id:"autotronica",officialName:"Bachiller Industrial en Autotrónica",shortName:"Autotrónica",category:"bachillerato",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true}
,{id:"perito-fontaneria",officialName:"Perito en Fontanería",shortName:"Fontanería",category:"perito",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true},
{id:"perito-soldadura",officialName:"Perito en Soldadura",shortName:"Soldadura",category:"perito",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true},
{id:"perito-ebanisteria",officialName:"Perito en Ebanistería",shortName:"Ebanistería",category:"perito",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true},
{id:"perito-chapisteria",officialName:"Perito en Chapistería",shortName:"Chapistería",category:"perito",status:"team-reported",sourceLabel:"Oferta Académica IPTCH · 2017",sourceId:"iptch-blog-2017",patchApproval:"pending",visible:true}
];