> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Procedimiento de cierre para cambios en este repositorio. Sus comprobaciones documentales no sustituyen las pruebas de la futura web. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Procedimiento de cierre de trabajo para Claude Web

Aplica al terminar un cambio sustancial, hito o sesión que haya modificado el repositorio. No es un comando slash ni un Skill instalado.

## 1. Revisar cambios

1. Confirma que el trabajo se realizó directamente en `main`.
2. Revisa el diff del commit generado en `main` frente a su padre.
3. Revisa la lista completa de archivos añadidos, modificados y eliminados.
4. Comprueba que no se alteró contenido ajeno al alcance.
5. Relee los archivos guardados desde `main`; no confíes solo en el contenido enviado a la herramienta de escritura.
6. Revisa rutas, enlaces relativos, encabezados, idioma y contradicciones.
7. Comprueba que no se añadieron secretos, binarios temporales ni dependencias no solicitadas.

## 2. Confirmar GitHub

1. Confirma que el repositorio es `rc3dl/I.P.T.CH` y el destino de escritura fue `main`.
2. Confirma el SHA del commit, su padre y los archivos incluidos.
3. Comprueba que el HEAD remoto de `main` corresponde al resultado guardado.
4. No abras Pull Requests ni crees ramas para presentar el cambio.
5. No declares persistido algo que GitHub no haya confirmado.

## 3. Confirmar calidad

Registra por separado análisis estático/lectura; pruebas ejecutadas en entorno real; build ejecutado; Playwright ejecutado; workflow Actions asociado al SHA de `main`; deployment Pages y URL abierta; revisión visual, viewports y dispositivos efectivamente utilizados.

Indica fallos, pruebas omitidas y limitaciones. No deduzcas una prueba de otra: un build verde no demuestra que Playwright se ejecutara.

## 4. Continuidad

Actualiza `docs/gestion/ESTADO-TRABAJO.md` con fase, rama (`main`), SHA, cambios, pruebas, Actions, Pages, limitaciones y próxima acción. Actualiza `CAMBIOS.md` solo para hitos o decisiones importantes; actualiza `PENDIENTES.md` solo cuando cambien prioridades o tareas. No conviertas el estado en transcripción de la conversación.

## 5. Informe final

Informa archivos leídos; añadidos, modificados y retirados; commit confirmado directamente en `main`; pruebas y workflows con resultado; revisión visual y alcance; pendientes y límites no verificados. Distingue operaciones completadas de capacidades no disponibles. No incluyas credenciales, tokens, datos privados ni logs extensos.
