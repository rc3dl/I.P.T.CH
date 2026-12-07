import { academicPrograms } from "./academicPrograms";
export interface PatchOption { id:string; number:string; label:string; type:"personal"|"academic"; status:"Diseño pendiente"; programId?:string }
const personalMotifs=["Laurel","Estrella","Engranaje","Libro","Átomo","Llave inglesa","Rueda alada","Martillo","Compás","Antorcha"];
export const personalPatches:PatchOption[]=personalMotifs.map((label,i)=>({id:"personal-"+String(i+1).padStart(2,"0"),number:String(i+1).padStart(2,"0"),label,type:"personal",status:"Diseño pendiente"}));
export const academicEmblems:PatchOption[]=academicPrograms.filter(p=>p.visible).map((p,i)=>({id:"academic-"+p.id,number:String(i+1).padStart(2,"0"),label:p.officialName,type:"academic",status:"Diseño pendiente",programId:p.id}));