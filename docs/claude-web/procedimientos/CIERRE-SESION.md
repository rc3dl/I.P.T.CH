# Procedimiento de cierre de trabajo para Claude Web

Aplica al terminar un cambio sustancial, hito o sesión que haya modificado el repositorio. No es un comando slash ni un Skill instalado.

## 1. Revisar cambios

1. Consulta el diff de la rama frente a su base.
2. Revisa la lista completa de archivos añadidos, modificados y eliminados.
3. Comprueba que no se alteró contenido ajeno al alcance.
4. Relee archivos guardados desde la rama; no confíes solo en el contenido enviado a la herramienta de escritura.
5. Revisa rutas, enlaces relativos, encabezados, idioma y contradicciones.
6. Comprueba que no se añadieron secretos, binarios temporales ni dependencias no solicitadas.

## 2. Confirmar GitHub

1. Verifica rama origen y rama base.
2. Confirma SHA del commit y archivos incluidos.
3. Comprueba que el PR existe, está abierto y apunta a la rama base correcta.
4. No fusiones el PR ni alteres `main` sin autorización.
5. No declares persistido algo que GitHub no haya confirmado.

## 3. Confirmar calidad

Registra por separado análisis estático/lectura; pruebas ejecutadas en entorno real; build ejecutado; Playwright ejecutado; workflow Actions y SHA asociado; deployment Pages y URL abierta; revisión visual, viewports y dispositivos efectivamente utilizados.

Indica fallos, pruebas omitidas y limitaciones. No deduzcas una prueba de otra: un build verde no demuestra que Playwright se ejecutara.

## 4. Continuidad

Actualiza `docs/gestion/ESTADO-TRABAJO.md` con fase, rama, SHA, cambios, pruebas, Actions, Pages, limitaciones y próxima acción. Actualiza `CAMBIOS.md` solo para hitos o decisiones importantes; actualiza `PENDIENTES.md` solo cuando cambien prioridades o tareas. No conviertas el estado en transcripción de la conversación.

## 5. Informe final

Informa archivos leídos; añadidos, modificados y retirados; commit y PR reales; pruebas y workflows con resultado; revisión visual y alcance; pendientes y límites no verificados. Distingue operaciones completadas de capacidades no disponibles. No incluyas credenciales, tokens, datos privados ni logs extensos.
