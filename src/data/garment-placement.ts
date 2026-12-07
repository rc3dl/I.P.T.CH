export type PatchSlotId="institutional-left-sleeve"|"academic-right-sleeve"|"personal-right-chest";
export interface PatchSlot{id:PatchSlotId;label:string;view:"front"|"back";status:"Decidido provisional";description:string}
export const varsityPatchSlots:PatchSlot[]=[
{id:"institutional-left-sleeve",label:"Insignia institucional",view:"front",status:"Decidido provisional",description:"Manga izquierda; usar únicamente la insignia oficial."},
{id:"academic-right-sleeve",label:"Parche académico",view:"front",status:"Decidido provisional",description:"Manga derecha; el programa se asocia mediante programId."},
{id:"personal-right-chest",label:"Parche personal",view:"front",status:"Decidido provisional",description:"Pecho derecho, tamaño pequeño; motivo personal provisional."}
];
export const varsityDistributionNote="Distribución provisional: insignia institucional en manga izquierda, parche académico en manga derecha y parche personal pequeño en pecho derecho. Requiere confirmación del instituto y del arte final.";
