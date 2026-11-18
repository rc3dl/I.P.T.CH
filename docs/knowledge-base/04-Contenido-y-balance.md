# Contenido y balance

Dos archivos gobiernan el juego sin tocar código de reglas:

- `src/game/config.js` → **números** (velocidad, tiempos, economía).
- `src/game/content.js` → **datos** (cartas, reliquias, amuletos, consumibles).

## Cartas

Cada carta declara: `id`, `name`, `type`, `rarity`, `icon` y `levels` (I–III).
El nivel N usa `levels[N-1]`, y su `desc` es lo que ve el jugador en la oferta.

Tipos y color:

| Tipo | Icono | Color |
| --- | --- | --- |
| Valor | ◆ | oro |
| Movilidad | ➤ | cian |
| Defensa | ⛨ | esmeralda |
| Economía | ◈ | ámbar |
| Utilidad | ✧ | violeta |
| Maldita | ☠ | carmesí |

Rarezas: común, rara, épica, maldita. La rareza cambia el borde de la carta
(`card-rare`, `card-epic`, `card-curse` en `index.css`).

## Reliquias

Se equipan antes de la partida (máximo `CONFIG.relics.maxEquipped` + nodo
Santuario). Aportan modificadores permanentes al `mod` de la partida.

## Amuletos

Cambian el arranque y se pueden combinar. Sin el nodo Vínculo se equipa uno;
con Vínculo se habilitan dos ranuras. *Semilla* concede una carta inicial y
*Suerte* amplía la primera oferta. `AMULETS` define nombre y descripción.

## Consumibles

Se gastan **al empezar** la partida (`CampScreen.play` los descuenta del
inventario). Efecto típico: congelar el peligro al inicio (`vela`).

## Árbol de mejoras (`tree.js`)

14 nodos con niveles; cada uno aporta modificadores al perfil (`treeMods`).
Se compra con monedas permanente en `/arbol`.

Ramas: economía (más monedas), supervivencia (escudos), movilidad (velocidad),
espacio (slots de reliquia y consumible), cartas (mejor oferta).

## Reglas de balance

1. **Un solo sitio para un número.** Si un valor se usa en dos sitios, vive en
   `config.js`.
2. **Las cartas no cambian reglas, cambian multiplicadores.** Excepción: las
   malditas, que sí pueden alterar el peligro.
3. **El jugador nunca debe morir sin entender por qué.** De ahí el aviso previo
   del peligro (`CONFIG.hazard.warn`) y el margen de gracia (`CONFIG.graceMs`),
   ampliado por las mejoras que multiplican `grace`.
4. **La dificultad escala por zonas**: la velocidad base es 7 tps en Pradera y
   8 tps en Cuevas; el intervalo del peligro baja 2 ticks por nivel hasta un
   mínimo de 18, con un factor adicional en la zona de Cuevas.

## Cómo probar un cambio de balance

1. Ajusta el número en `config.js`.
2. Juega un nivel con y otro sin la mejora implicada.
3. Anota la diferencia en [[09-Versionado-y-changelog]] si cambia la sensación.
