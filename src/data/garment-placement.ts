export type VarsitySide="wearers-right"|"wearers-left";
export type RelativePlacement={left:number;top:number;width:number;height:number;side:VarsitySide};
export const varsitySleevePlacement={
 front:{
  institutional:{left:5.5,top:29,width:17,height:19,side:"wearers-right"},
  academic:{left:78,top:25.5,width:16.5,height:15,side:"wearers-left"},
  personal:{left:79,top:43,width:14.5,height:13,side:"wearers-left"}
 },
 back:{
  institutional:{left:79,top:29,width:17,height:18,side:"wearers-right"},
  academic:{left:5.5,top:27,width:16.5,height:15,side:"wearers-left"},
  personal:{left:6.5,top:44,width:14.5,height:13,side:"wearers-left"}
 }
} satisfies Record<"front"|"back",Record<"institutional"|"academic"|"personal",RelativePlacement>>;
export const varsityDistributionNote="Perspectiva de quien viste la prenda: insignia IPTCH fija en manga derecha; emblema académico arriba y parche personal abajo en manga izquierda. La posición visual se invierte entre frente y espalda.";
