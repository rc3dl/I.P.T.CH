# I.P.T.CH · Promoción 2027

Proyecto web editorial e interactivo para presentar la colección y el proceso creativo de Promoción 2027 del Instituto Profesional y Técnico de La Chorrera.

La web es una base en evolución. Su objetivo es contar el concepto, explorar la colección, explicar materiales y decisiones de diseño, y ofrecer espacios diferenciados para Comunidad y Parches.

## Dirección visual

La identidad creativa se construye alrededor del **verde bosque**, el **dorado / oro antiguo** y los tonos **blanco marfil y crema**, con negros y tonos oscuros como apoyo. La relación entre estos colores debe seguir siendo reconocible aunque la dirección de arte, el diseño y la implementación evolucionen.

## Guía para trabajar con Claude

El sistema de instrucciones está separado del README para mantenerlo claro y fácil de ampliar:

1. **[CLAUDE.md](CLAUDE.md)** — punto de entrada obligatorio para Claude Code: misión, autonomía, decisiones y forma de trabajar.
2. **[Sistema de reglas y skills](.claude/README.md)** — índice de reglas modulares y selección de skills.
3. **[Reglas del proyecto](.claude/rules/)** — identidad, dirección visual, imágenes provisionales, animación, ingeniería, calidad e idioma.
4. **[Hoja de ruta](docs/gestion/PENDIENTES.md)** — oportunidades y trabajo por desarrollar.
5. **[Registro de imágenes pendientes](docs/gestion/IMAGENES-PENDIENTES.md)** — fotografías definitivas que el usuario proporcionará después.

Claude tiene libertad para reconstruir o reemplazar la implementación si detecta una solución mejor. La web existente es referencia, no obligación. La ausencia de fotografías definitivas no debe detener el trabajo: se permiten recursos provisionales documentados en español, mientras se desarrollan las composiciones, animaciones y transiciones.

## Secciones y decisiones del producto

- **Colección:** centro de la presentación.
- **Comunidad:** espacio independiente para propuestas de compañeros; grado fijo 12° y grupo/sección en texto libre.
- **Parches:** galería independiente que permanece en el proyecto.
- **«Personalizar tu Varsity»:** función retirada; no reconstruir.

El sitio no es una tienda ni un sistema de pedidos.

## Documentación

- [Índice documental](docs/README.md)
- [Especificación de producto y contexto](docs/especificaciones/ESPECIFICACION_TECNICA_MAESTRA_IPTCH_PROMOCION_2027%20%281%29.md)
- [Historial de cambios](docs/gestion/CAMBIOS.md)
- [Pendientes](docs/gestion/PENDIENTES.md)
- [Imágenes pendientes](docs/gestion/IMAGENES-PENDIENTES.md)

## Desarrollo

Los comandos dependen de la implementación vigente. Antes de ejecutar instrucciones, consulta el `package.json` y la configuración real del repositorio; no asumas que el stack o los scripts antiguos siguen vigentes.
