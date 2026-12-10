> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Reglas operativas para modificar este repositorio y trabajar con GitHub. No convierten React/Vite, GitHub Pages ni el flujo de main en requisitos del sitio nuevo. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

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

**Política obligatoria del repositorio: trabajar exclusivamente en `main`.** No se crean ramas de trabajo ni Pull Requests. Todas las lecturas, ediciones, guardados y commits se realizan directamente en `main`.

1. Confirma repositorio `rc3dl/I.P.T.CH`, rama predeterminada `main`, HEAD actual y permisos.
2. Lee y modifica los archivos desde `main`. No uses ramas alternativas como fuente ni como destino de escritura.
3. Usa únicamente operaciones reales que permitan consultar y actualizar archivos en `main`. Cuando la herramienta acepte un parámetro de rama, indica explícitamente `main`.
4. Respeta los SHA y versiones que exija la API. Si el archivo cambió desde la lectura, vuelve a leerlo y reconcilia el contenido antes de actualizarlo.
5. Después de guardar, relee los archivos desde `main`, verifica enlaces y confirma el commit y HEAD resultantes.
6. Los commits se guardan directamente en `main`. No abras Pull Requests ni solicites autorización para elegir otro flujo: esta política ya está decidida.
7. No hagas force-push ni reescribas historial. No borres ramas, PR, archivos ni cambios ajenos como limpieza rutinaria.
8. Si la integración no permite escribir en `main`, detente e informa el permiso u operación que falta. No crees una rama ni un PR como alternativa.

Las ramas o PR que existan por trabajos anteriores son solo antecedentes. No cambian el procedimiento vigente ni deben revisarse en cada sesión, salvo que el usuario lo solicite o una incidencia concreta lo requiera.

## Límites de herramientas

Claude Web no debe presumir terminal, Bash, PowerShell, Git local, hooks, permisos locales o comandos slash. No declares que ejecutaste instalaciones, scripts, tests o builds sin una herramienta de ejecución real y un resultado verificable. El acceso de lectura a GitHub no implica permiso de escritura.

## Seguridad y datos

- Mantén secretos fuera del frontend y de los registros.
- Protege cambios ajenos, datos persistidos y archivos originales.
- No realices operaciones destructivas, migraciones de datos, cambios de políticas de seguridad, publicación de credenciales, costes externos o acciones irreversibles sin autorización y evaluación de impacto.
- No añadas servicios de pago o suscripciones no solicitados.
