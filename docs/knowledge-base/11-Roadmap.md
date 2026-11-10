# Roadmap

Prioridad de arriba abajo. Cada punto pasa por [[09-Versionado-y-changelog]].

## Ahora (v1.2.x)

- [ ] Revisar legibilidad del HUD en móvil pequeño (< 360 px).
- [ ] Comprobar que el rediseño de cartas no rompe el texto largo en 2 columnas.
- [ ] Igualar `src/vault` con los cambios visuales de la v1.2.0.

## Siguiente (v1.3)

- [ ] Nuevo bioma jugable con su propio peligro.
- [ ] Modo "sin fin" con dificultad creciente y récord aparte.
- [ ] Sonido ambiente por bioma (sintetizado, sin archivos).
- [ ] Tutorial de 60 segundos en el primer arranque.

## Más adelante

- [ ] Tabla de logros con recompensas en monedas.
- [ ] Exportar e importar perfil (JSON) desde Ajustes → Datos.
- [ ] Semilla de partida visible y compartible.
- [ ] Rejugabilidad: modificadores semanales.

## Ideas descartadas por ahora

- Multijugador en tiempo real: el motor es de un solo jugador y el guardado es
  local; requeriría servidor y cuentas.
- Gráficos con imágenes externas: rompe la regla de sprites en código
  ([[07-Estilo-pixel]]).
- Backend de cuentas: el juego está diseñado para funcionar sin registro.

## Criterio para añadir algo

1. ¿Mejora una decisión del jugador (comer / elegir carta / arriesgar)?
2. ¿Se puede desactivar si afecta al rendimiento?
3. ¿Cabe en el sistema visual sin inventar colores nuevos?
