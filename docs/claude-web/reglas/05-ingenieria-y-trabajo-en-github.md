# 05 · Ingeniería y trabajo en GitHub

## Autonomía técnica

La implementación actual puede ser frágil, redundante o inadecuada para el producto futuro. No la protejas por costumbre:
- evalúa arquitectura, datos, dependencias, accesibilidad, rendimiento, seguridad, mantenibilidad y experiencia;
- refactoriza o reconstruye partes cuando una solución claramente mejor lo justifique;
- puedes cambiar framework, routing, estilos, estado, modelos, componentes, tests y carpetas si la petición lo permite;
- elige soluciones claras y mantenibles; no introduzcas complejidad por novedad;
- antes de retirar una función, identifica dependencias y datos útiles que deban preservarse;
- no restaures el configurador Varsity ni conectes Parches a él.

La autonomía no amplía el alcance de una tarea: una migración documental no autoriza a modificar la interfaz.

## Operaciones reales en GitHub

- Confirma repositorio, rama, SHA base y permisos.
- Crea una rama de trabajo desde el HEAD comprobado de `main` para cambios sustanciales, cuando la integración lo permita.
- Usa únicamente operaciones que aparezcan disponibles: lectura, listado, crear/actualizar archivos, crear commit y abrir PR.
- Respeta los SHA y resultados que exija la API. No sobreescribas un archivo si su contenido o versión cambió desde la lectura.
- Relee los archivos desde la rama para verificar persistencia y coherencia de enlaces.
- Crea commits descriptivos y un PR hacia `main` cuando la operación esté disponible.
- No edites `main` directamente, no fusiones PR ni reescribas historial sin autorización expresa.
- Nunca uses force-push. No cierres PR, borres ramas ni elimines archivos ajenos como limpieza rutinaria.
- Si no puedes crear rama, no escribas directamente a `main` sin autorización. Informa la capacidad que falta.

## Límites de herramientas

Claude Web no debe presumir terminal, Bash, PowerShell, Git local, hooks, permisos locales o comandos slash. No declares que ejecutaste instalaciones, scripts, tests o builds sin una herramienta de ejecución real y un resultado verificable. El acceso de lectura a GitHub no implica permiso de escritura.

## Seguridad y datos

- Mantén secretos fuera del frontend y de los registros.
- Protege cambios ajenos, datos persistidos y archivos originales.
- No realices operaciones destructivas, migraciones de datos, cambios de políticas de seguridad, publicación de credenciales, costes externos o acciones irreversibles sin autorización y evaluación de impacto.
- No añadas servicios de pago o suscripciones no solicitados.
