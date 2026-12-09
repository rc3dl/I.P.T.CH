---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
  - "src/**/*.jsx"
  - "src/**/*.js"
  - "src/**/*.css"
  - "src/**/*.scss"
  - "assets/**/*"
  - "public/**/*"
  - "*.html"
  - "**/*.html"
  - "docs/gestion/IMAGENES-PENDIENTES.md"
---
# Imágenes provisionales y recursos pendientes

## Regla principal

Las fotografías definitivas serán proporcionadas más adelante por el usuario, en el formato que solicite el proyecto. Su ausencia **nunca debe detener el trabajo creativo o técnico**.

- Revisa críticamente las imágenes existentes: comprueba si su contenido, calidad, resolución, proporción, encuadre y composición sirven realmente al nuevo diseño.
- No conserves ni reutilices una imagen solo porque ya está en el repositorio. Si no es adecuada, reemplázala por un recurso provisional aunque no encaje con la estética final; lo importante es mantener el flujo creativo y funcional.
- Continúa con composición, layout, tipografía, estructura, contenido, estados, responsive, animación y transiciones.
- No esperes por una foto para completar una sección.
- Si una imagen es técnicamente necesaria para que un componente funcione o para validar el flujo, utiliza un recurso provisional. Puede no coincidir con la estética final: basta con que permita seguir trabajando.
- También puedes usar un placeholder CSS, una textura o un bloque visual propio cuando sea suficiente.
- No dejes imágenes rotas, rutas inexistentes, huecos vacíos ni secciones a medio construir.
- Evita hotlinks frágiles y recursos sin licencia clara. Los recursos provisionales deben poder sustituirse fácilmente.

## Identificación honesta

Nunca presentes un placeholder como una fotografía real del IPTCH, una prenda final, una muestra física, un proveedor, una persona o un diseño aprobado. Etiqueta los recursos temporales en el código y en el registro; no es obligatorio mostrar una etiqueta antiestética al visitante si el recurso es solo de desarrollo.

## Comentario obligatorio en el código

Cada recurso temporal o espacio reservado para una imagen futura debe llevar una nota en español, cerca de su uso. Utiliza este patrón y complétalo:

```tsx
{/* IMAGEN PENDIENTE — sustituir por fotografía real de [descripción concreta].
     Ubicación: [página/componente].
     Formato y encuadre esperado: [orientación, proporción, resolución aproximada, punto focal].
     Recurso actual: provisional; no representa el resultado definitivo. */}
```

Adapta la sintaxis al lenguaje utilizado (HTML, CSS, TS, JS, etc.). No insertes comentarios inválidos dentro de JSON o archivos binarios.

## Registro central

Actualiza `docs/gestion/IMAGENES-PENDIENTES.md` con:
- identificador;
- página/componente y ruta del archivo;
- qué debe mostrar la fotografía definitiva;
- proporción/orientación y encuadre esperado;
- recurso temporal utilizado;
- estado (pendiente, recibido, integrado y verificado).

Cuando el usuario entregue la imagen, comprueba formato, dimensiones, calidad, licencia/procedencia y encuadre; sustituye el recurso provisional y actualiza el registro. No elimines la nota hasta verificar que la imagen definitiva está integrada.

## Texto alternativo

Los comentarios, etiquetas de placeholder y documentación deben estar en español. El atributo alt debe describir de forma concisa el contenido o función real de la imagen. No inventes identidad, ubicación ni detalles que la imagen no demuestre.
