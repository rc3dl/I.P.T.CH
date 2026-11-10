# Inicio — qué es Serpiente: Evolución

Un roguelike de serpiente en pixel art. Comes manzanas, creces, eliges cartas
entre manzanas y escapas de un peligro que avanza fila a fila hasta cubrir el
tablero.

## Bucle de juego

```mermaid
flowchart LR
  A[Campamento] -->|Jugar| B[Nivel 1..10]
  B --> C{¿Manzana?}
  C -->|sí| D[+monedas +longitud]
  D --> E{¿4 manzanas?}
  E -->|sí| F[Elegir carta]
  F --> B
  C -->|peligro te alcanza| G[Fin de partida]
  B -->|longitud objetivo + portal| H[Siguiente nivel]
  H --> B
  H -->|nivel 10| I[Victoria]
  G --> A
  I --> A
```

## Las tres decisiones que definen una partida

1. **Cuándo comer.** Comer pegado al peligro da más monedas (bonus de cercanía).
2. **Qué carta coger.** Se ofrecen tres; puedes cambiar cartas con relanzamientos
   o rechazar la oferta por monedas.
3. **Cuándo arriesgar.** El portal solo se abre al alcanzar la longitud objetivo.

## Diez niveles, cinco biomas

| Biomas | Niveles | Peligro |
| --- | --- | --- |
| Pradera Hueca | 1–2 | El Derrumbe |
| Cuevas de Musgo | 3–4 | Río de Lava |
| Cripta de Huesos | 5–6 | Marea de Huesos |
| La Fragua | 7–8 | Metralla |
| El Abismo | 9–10 | Vacío |

## Progresión permanente

Las monedas de cada partida se guardan y se gastan en el campamento:
[[04-Contenido-y-balance]] detalla el árbol de mejoras, reliquias y amuletos.

## Para seguir leyendo

- ¿Cómo está hecho? → [[01-Arquitectura]]
- ¿Qué reglas exactas tiene? → [[02-Motor-de-juego]]
- ¿Cómo se ve? → [[07-Estilo-pixel]]
