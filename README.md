# I.P.T.CH · Promoción 2027

Proyecto creativo de colección propia para la Promoción 2027 del Instituto Profesional y Técnico de La Chorrera (Panamá). Este repositorio contiene contexto del proyecto, especificaciones de Polo/Varsity/Hoodie, referencias textiles, renders conceptuales, galería visual, datos académicos con distintos estados de verificación y una implementación web que puede evolucionar.

## ¿Vas a crear una web nueva desde cero?

**Empieza aquí:**

Abre **[BRIEF-IMPECCABLE.md](BRIEF-IMPECCABLE.md)**. Es el dossier preparado para descargar el repositorio en ZIP y utilizarlo como contexto con Impeccable u otro agente de diseño/desarrollo. Explica el proyecto, las tres prendas, materiales, Parches, Comunidad, fabricante, pendientes, biblioteca visual y límites de veracidad. También incluye un prompt de arranque listo para usar.

**Importante:** la web incluida en el repositorio es una implementación de referencia, no una plantilla obligatoria. Para la reconstrucción puedes crear una experiencia, dirección visual, mapa de páginas, arquitectura y stack completamente nuevos. Reutiliza la información y los assets que sirvan, no el diseño existente por inercia.

## El proyecto en pocas palabras

La colección propia comprende tres prendas: **Polo IPTCH, Varsity Jacket y Hoodie IPTCH**. La web debe explicar su concepto, identidad, detalles y materiales; además, contiene espacios diferenciados para propuestas de Parches y Comunidad. No es una tienda online.

Los renders y referencias textiles no equivalen a prendas fabricadas ni muestras físicas aprobadas. Los programas académicos, los artes de parches, los datos del proveedor, los materiales y la producción tienen distintos estados de confirmación; el brief explica cómo comunicarlos con honestidad.

## Documentación

- [Brief maestro para Impeccable y reconstrucción desde cero](BRIEF-IMPECCABLE.md).
- [Índice de toda la documentación](docs/README.md).
- [Especificación técnica maestra y contexto ampliado](docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md).
- [Estado de trabajo e inventario de recursos](docs/gestion/ESTADO-TRABAJO.md).
- [Registro de imágenes pendientes](docs/gestion/IMAGENES-PENDIENTES.md).
- [Hoja de ruta y oportunidades](docs/gestion/PENDIENTES.md).
- [Procedencia de las nueve referencias textiles](assets/material-lab/PROVENANCE.md).
- [Historial de cambios](docs/gestion/CAMBIOS.md).

## Trabajar en la implementación actual

La guía operativa para contribuir a este repositorio con Claude Web es [CLAUDE-WEB.md](CLAUDE-WEB.md). Sus instrucciones de sesión/GitHub son específicas de ese flujo; **no son requisitos para el agente externo que use el brief para crear otra web en un proyecto independiente**.

Antes de proponer comandos, revisa `package.json`, el lockfile y las configuraciones vigentes. No asumas que el stack o los scripts actuales serán el stack del nuevo sitio.

## Conexión con Supabase

La inicialización del cliente y la sesión de Auth están en [SUPABASE-SETUP.md](SUPABASE-SETUP.md). El cliente usa exclusivamente la publishable key del proyecto I.P.T.CH; nunca uses una clave `service_role` o `sb_secret` en el frontend.
