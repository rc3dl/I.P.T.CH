# Versionado y changelog

## Fuente única

`src/config/version.js` contiene `GAME_VERSION` y `CHANGELOG`. **Ningún
componente escribe números de versión a mano**: la portada, el pie del
campamento y Ajustes → Información leen de ahí.

```js
export const GAME_VERSION = { name, version, releaseDate, description };
export const CHANGELOG = [{ version, date, type, title, changes, areas }];
```

## Semántica

| Tipo | Cuándo | Ejemplo |
| --- | --- | --- |
| MAJOR | Cambia estructura o rompe guardados | Formato nuevo de perfil |
| MINOR | Funcionalidad nueva | Pantalla de ajustes, HUD nuevo |
| PATCH | Corrección o ajuste menor | Un número de balance, un texto |

## Procedimiento de cada entrega

1. Cambiar código.
2. Añadir entrada **al principio** de `CHANGELOG` en `version.js`
   (versión, fecha, tipo, título, cambios, áreas).
3. Actualizar `version`, `releaseDate` y `description` en `GAME_VERSION`.
4. Duplicar la entrada en `CHANGELOG.md` (raíz) con los archivos tocados.
5. Actualizar la nota afectada de la bóveda.

> El historial no se recorta: es la memoria del proyecto.

## Dónde se ve la versión

- Portada del campamento (sello inferior del panel principal).
- Pie del campamento.
- `/ajustes` → Información (con las tres últimas entradas).

## Ejemplo de entrada

```js
{
  version: "1.3.0",
  date: "2026-11-12",
  type: "MINOR",
  title: "Nuevo bioma",
  changes: ["Añadido bioma La Fragua", "Ajustado el aviso del peligro"],
  areas: ["Contenido", "Render"],
}
```
