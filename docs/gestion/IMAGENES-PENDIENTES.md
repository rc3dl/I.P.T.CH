> **CONTEXTO PARA RECONSTRUCCIÓN DESDE CERO:** la fuente principal para entender I.P.T.CH · Promoción 2027 y crear una web nueva es [BRIEF-IMPECCABLE.md](../../BRIEF-IMPECCABLE.md). Este archivo aporta: Registro de briefs visuales pendientes de la implementación documentada. Es útil para conocer fotografías deseadas y placeholders, pero una nueva dirección de arte puede redefinir o sustituir esos briefs. La implementación actual que acompaña el ZIP es referencia de contenido y recursos, no una plantilla visual o arquitectura obligatoria.

# Registro de imágenes pendientes
## IPTCH · Promoción 2027

Este documento reúne las fotografías y recursos definitivos que el usuario proporcionará más adelante. **No es una lista de bloqueos:** Claude debe continuar el desarrollo con recursos provisionales y sustituirlos cuando las imágenes reales estén disponibles.

## Cómo registrar una imagen

Cada entrada debe indicar:
- **ID:** identificador estable.
- **Ubicación:** página, componente y archivo de código.
- **Imagen necesaria:** descripción concreta de lo que debe mostrar.
- **Formato y encuadre:** orientación, proporción, resolución y punto focal recomendado.
- **Uso provisional:** recurso temporal que mantiene funcionando el diseño.
- **Estado:** pendiente / recibida / integrada / verificada.

Añade una entrada cuando reserves un espacio para una imagen futura o utilices una imagen provisional. El código debe contener también un comentario en español junto al recurso, enlazando conceptualmente con esta ficha.

## Imágenes por definir

| ID | Ubicación | Imagen definitiva necesaria | Formato / encuadre | Uso provisional | Estado |
|---|---|---|---|---|---|
| HERO-MAT-01 | Materiales · `src/data/pageHeroes.ts` | Fotografía definitiva de la referencia textil melton verde bosque utilizada como cabecera. | Horizontal, 16:9 aproximado; mantener la textura y el punto focal central. | `assets/material-lab/03-melton-forest-green.webp` | Provisional |
| HERO-PAR-01 | Parches · `src/data/pageHeroes.ts` | Fotografía definitiva que represente la galería de parches y bordados de la colección. | Horizontal; motivo principal visible a la derecha para dejar espacio al texto. | `assets/galeria/g082-sudadera-universitaria-verde-con-bordados-y-parches.webp` | Provisional |
| HERO-PRO-01 | Proceso · `src/data/pageHeroes.ts` | Manos dibujando a lápiz el patrón de una chaqueta varsity sobre papel; luz cálida, verde bosque y dorado. | Horizontal, 16:9 aproximado; dejar espacio legible para el texto a la izquierda. | Marcador visual etiquetado, sin fotografía. | Pendiente |
| HERO-ID-01 | Identidad · `src/data/pageHeroes.ts` | Fotografía definitiva que represente la identidad colegial de IPTCH y los elementos de la promoción. | Horizontal; motivo principal a la derecha y espacio de texto a la izquierda. | `assets/galeria/g031-identidad-colegial-iptch-2027.webp` | Provisional |

**Nota de verificación:** los tres archivos provisionales existen en el árbol Git de `main`. Sus descripciones alternativas se basan en la denominación y el contexto registrado; confirma visualmente que cada archivo corresponde exactamente a su texto alternativo antes de considerarlo definitivo. Ninguna imagen se declara aprobada por estar presente en el repositorio.

## Al recibir imágenes del usuario

1. Revisar formato, dimensiones, nitidez, orientación y encuadre.
2. Determinar la ubicación más adecuada sin deformar la imagen.
3. Sustituir el recurso provisional y mantener el layout estable.
4. Verificar móvil y escritorio.
5. Actualizar estado a integrada y verificada.
6. Retirar comentarios temporales solo después de comprobar la sustitución.

No inventar fotografías reales ni atribuir carácter oficial a recursos provisionales.

## Implementación de los heroes secundarios

Las configuraciones se centralizan en `src/data/pageHeroes.ts`; los componentes no deben duplicar rutas de imágenes. Cada imagen provisional o pendiente se sustituye editando la entrada de su página. Si falta una fotografía, `ImagePlaceholder` conserva el área del hero y muestra una etiqueta accesible `[IMAGEN PENDIENTE: …]`. Las imágenes definitivas se integran siguiendo el procedimiento anterior y ejecutando las pruebas y el build.
