> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../../BRIEF-IMPECCABLE.md). Este archivo aporta: Criterios para inspeccionar, reutilizar y etiquetar imágenes existentes, provisionales y pendientes. La biblioteca del ZIP es una fuente de recursos; comprueba cada archivo antes de usarlo. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# 03 · Imágenes existentes, provisionales y pendientes

## Auditoría obligatoria antes de declarar una ausencia

El repositorio ya contiene imágenes aportadas anteriormente, renders de productos, referencias textiles, galería, miniaturas, recursos heredados e imágenes comprimidas. **No afirmes que faltan fotografías ni solicites otras hasta inventariar y revisar lo que ya existe.**

Antes de pedir o declarar que falta una imagen:

1. Inspecciona el árbol Git de `main`, la única rama de trabajo; no una copia antigua ni solo la carpeta `public/`.
2. Consulta el [inventario de imágenes existentes](../../gestion/ESTADO-TRABAJO.md#inventario-de-imagenes-existentes), revisa las rutas y comprueba si han aparecido recursos nuevos en `main`.
3. Incluye en la búsqueda `assets/`, `docs/referencias/`, carpetas con imágenes aportadas anteriormente, galerías, miniaturas, SVG, archivos comprimidos y referencias enlazadas.
4. Abre visualmente los candidatos relevantes. No clasifiques solo por nombre de archivo.
5. Evalúa contenido, nitidez, encuadre, resolución, formato, peso, procedencia/licencia, utilidad para el diseño concreto y compatibilidad de composición.
6. Distingue claramente fotografía real, render/mockup conceptual, referencia externa, captura histórica de interfaz, muestra visual de material, original y miniatura.
7. Si existe un ZIP u otro archivo que no puedas abrir, registra esa limitación. No afirmes que sus imágenes no existen ni solicites sustitutos antes de poder inspeccionarlo.
8. Solo después registra una necesidad concreta en [IMAGENES-PENDIENTES.md](../../gestion/IMAGENES-PENDIENTES.md).

La existencia de un archivo no lo convierte en definitivo, auténtico, aprobado ni adecuado para una página. Tampoco la ausencia de una fotografía final bloquea diseño, estructura, responsive, animaciones, transiciones o código.

## Criterio de uso

- Evalúa críticamente cada recurso existente; no lo reutilices solo porque ya está en el repositorio.
- Si una imagen no sirve, utiliza otro recurso provisional, una composición CSS, textura, geometría o placeholder.
- No dejes imágenes rotas, rutas inexistentes, huecos vacíos ni secciones incompletas.
- Evita hotlinks frágiles y recursos sin licencia o procedencia clara. Los provisionales deben poder sustituirse fácilmente.
- No presentes un placeholder ni render como fotografía real del IPTCH, prenda fabricada, muestra física, proveedor o diseño aprobado.
- Conserva los originales y sus referencias; no elimines candidatos por semejanza visual sin verificar duplicidad real.

## Comentario en el código

Cada recurso temporal o espacio reservado para una imagen futura lleva una nota en español cerca de su uso. Adapta la sintaxis al lenguaje correspondiente:

```tsx
{/* IMAGEN PENDIENTE — sustituir solo si se confirma que hace falta fotografía real de [descripción].
     Ubicación: [página/componente].
     Formato y encuadre esperado: [orientación, proporción, resolución aproximada, punto focal].
     Recurso actual: provisional; no representa el resultado definitivo. */}
```

No insertes comentarios inválidos dentro de JSON o archivos binarios.

## Registro central

Actualiza [docs/gestion/IMAGENES-PENDIENTES.md](../../gestion/IMAGENES-PENDIENTES.md) cuando, después de revisar los recursos existentes, identifiques un hueco real o utilices un recurso provisional. Incluye identificador estable; página/componente y ruta; descripción de la fotografía que falta; proporción, orientación, encuadre; alternativas existentes evaluadas y motivo por el que no sirven; recurso temporal y estado.

Cuando el usuario entregue una imagen, comprueba formato, dimensiones, calidad, procedencia y encuadre; integra el recurso, comprueba móvil/escritorio y actualiza el registro. Retira comentarios provisionales solo después de verificar la sustitución.

## Texto alternativo

El atributo `alt` describe concisamente el contenido o función real de la imagen. No inventes identidad, ubicación ni detalles que la imagen no demuestre. Los comentarios y etiquetas documentales se escriben en español.
