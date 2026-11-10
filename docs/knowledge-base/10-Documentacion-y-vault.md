# Documentación y bóveda

Hay **dos** lugares con documentación, con propósitos distintos:

| Lugar | Contenido | Para quién |
| --- | --- | --- |
| `docs/knowledge-base/` | Bóveda completa (esta carpeta) | Desarrollo, Obsidian |
| `src/vault/*.md` | Seis notas resumidas | Lectura dentro del juego (`/cerebro`) |

## Por qué dos

`src/vault` se importa con `?raw` y se muestra con ReactMarkdown en la pantalla
`/cerebro`: solo Markdown básico (sin Mermaid ni enlaces wiki). La bóveda de
`docs/` sí admite Obsidian completo, pero no se empaqueta en la app.

## Cómo mantenerlas

1. La bóveda de `docs/` es la **verdad**.
2. `src/vault` guarda el resumen jugable: si cambia una regla visible para el
   jugador, actualiza también la nota corta correspondiente.
3. Enlaces entre notas: `[[Nombre-Exacto]]`.
4. Diagramas: bloques ` ```mermaid `.
5. Cada módulo de código lleva una cabecera `NOTA DE CONTEXTO` que explica el
   *por qué*, no el *qué*.

## Estilo de escritura

- Explicar decisiones, no listar archivos.
- Tablas para datos comparables; listas para pasos.
- Frases cortas. Si una nota necesita un resumen, va arriba.

## Abrir en Obsidian

Abrir carpeta como bóveda → `docs/knowledge-base`. El grafo se forma solo con
los `[[enlaces]]`. Ver también [[09-Versionado-y-changelog]].
