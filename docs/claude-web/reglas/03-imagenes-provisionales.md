# 03 · Imágenes provisionales y recursos pendientes

## Regla principal

Las fotografías definitivas serán aportadas posteriormente por el usuario. Su ausencia **nunca debe detener** la composición, estructura, contenido, responsive, animaciones, transiciones o desarrollo.

- Evalúa críticamente cada imagen existente: contenido, calidad, resolución, proporción, encuadre, composición y utilidad para el nuevo diseño. No la reutilices solo porque ya existe.
- Si una imagen no sirve, utiliza otro recurso provisional, una composición CSS, textura, geometría o placeholder.
- No dejes imágenes rotas, rutas inexistentes, huecos vacíos ni secciones incompletas.
- Evita hotlinks frágiles y recursos sin licencia o procedencia clara. Los provisionales deben poder sustituirse fácilmente.
- No presentes un placeholder como fotografía real del IPTCH, prenda final, muestra física, persona identificada, proveedor o diseño aprobado.
- No es obligatorio mostrar al visitante una etiqueta antiestética si el placeholder es solo de desarrollo; sí debe quedar documentado para el equipo.

## Comentario en el código

Cada recurso temporal o espacio reservado para una imagen futura lleva una nota en español cerca de su uso. Adapta la sintaxis al lenguaje correspondiente:

```tsx
{/* IMAGEN PENDIENTE — sustituir por fotografía real de [descripción concreta].
     Ubicación: [página/componente].
     Formato y encuadre esperado: [orientación, proporción, resolución aproximada, punto focal].
     Recurso actual: provisional; no representa el resultado definitivo. */}
```

No insertes comentarios inválidos dentro de JSON o archivos binarios.

## Registro central

Actualiza [docs/gestion/IMAGENES-PENDIENTES.md](../../gestion/IMAGENES-PENDIENTES.md) cuando reserves un espacio o utilices un recurso provisional. Incluye identificador estable; página/componente y ruta; descripción de la fotografía definitiva; proporción, orientación y encuadre; recurso temporal utilizado; estado pendiente, recibido, integrado o verificado.

Cuando el usuario entregue la imagen, comprueba formato, dimensiones, calidad, procedencia y encuadre; integra el recurso, comprueba móvil/escritorio y actualiza el registro. Retira comentarios provisionales solo después de verificar la sustitución.

## Texto alternativo

El atributo `alt` describe concisamente el contenido o función real de la imagen. No inventes identidad, ubicación ni detalles que la imagen no demuestre. Los comentarios y etiquetas documentales se escriben en español.
