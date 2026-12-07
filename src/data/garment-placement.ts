export type PatchSlotId="institutional-left-sleeve"|"academic-right-sleeve"|"personal-right-chest";
export interface PatchSlot{id:PatchSlotId;label:string;view:"front"|"back";status:"Decidido provisional";description:string;x:number;y:number;width:number;height:number;sourceId:string}
export const varsityPatchSlots:PatchSlot[]=[
{id:"institutional-left-sleeve",label:"Insignia institucional",view:"front",status:"Decidido provisional",description:"Manga izquierda; usar únicamente la insignia oficial.",x:142,y:330,width:75,height:64,sourceId:"iptch-master-brief"},
{id:"academic-right-sleeve",label:"Parche académico",view:"front",status:"Decidido provisional",description:"Manga derecha; el programa se asocia mediante programId.",x:503,y:330,width:75,height:64,sourceId:"iptch-master-brief"},
{id:"personal-right-chest",label:"Parche personal",view:"front",status:"Decidido provisional",description:"Pecho derecho, tamaño pequeño; motivo personal provisional.",x:405,y:225,width:72,height:58,sourceId:"iptch-master-brief"}
];
export const varsityDistributionNote="Distribución provisional: insignia institucional en manga izquierda, parche académico en manga derecha y parche personal pequeño en pecho derecho. Requiere confirmación del instituto y del arte final.";
