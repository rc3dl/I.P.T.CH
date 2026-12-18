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

> Actualizado el 18-12-2026 con la evolución «Hilván». `src/data/pageHeroes.ts`, `PageHero` e `ImagePlaceholder` se eliminaron: las cabeceras interiores ahora son tipográficas (`src/components/ui/PageHead.tsx`) y no dependen de fotografías. Las entradas HERO-MAT-01, HERO-PAR-01, HERO-PRO-01 y HERO-ID-01 quedan **retiradas**.

| ID | Ubicación | Imagen definitiva necesaria | Formato / encuadre | Uso provisional | Estado |
|---|---|---|---|---|---|
| HERO-INICIO-01 | Inicio · hero (`src/pages/HomePage.tsx`, `.hero` en `src/styles/pages/home.css`) | Fotografía auténtica de estudiantes reales de la promoción 2027 con las prendas, con autorización escrita de cada persona (y de su representante si es menor). Luz natural, campus del IPTCH. | Horizontal 16:9, mínimo 2400 px de ancho; grupo a la derecha para dejar el titular a la izquierda. | Dibujos técnicos SVG de las tres prendas sobre textura real de Melton (`assets/material-lab/03-melton-forest-green.webp`, opacidad 16 %). | Pendiente: depende de prendas fabricadas y autorizaciones |
| PRENDA-FOTO-01 | Fichas Polo / Varsity / Hoodie (`src/pages/ProductPage.tsx`) | Fotografía de la muestra física de cada prenda: frente, espalda y detalle de costura. | Vertical 4:5, fondo neutro. | Render conceptual etiquetado como tal (`site_image_008`–`013`). | Pendiente: no existen muestras |
| COMUNIDAD-01 | Comunidad · muro (`src/pages/CommunityPage.tsx`) | Fotos enviadas por estudiantes de 12° con consentimiento. | Libre; se recorta a 4:5. | Estado vacío sin ejemplos inventados. | Pendiente: requiere moderación y almacenamiento |

## Investigación en Instagram (18-12-2026)

Se consultaron con el navegador integrado de Claude, **sin iniciar sesión, sin cookies ni credenciales y sin descargar archivos**. Los cinco perfiles son públicos (respuesta 200). No se descargó ninguna foto: las publicaciones muestran estudiantes identificables y encontrar una foto no da derechos para publicarla. Ninguna se usa en la web.

| ID | Fuente | Enlace exacto | Descripción verificable | Página / función posible | Encuadre | Autorización | Sustitución definitiva |
|---|---|---|---|---|---|---|---|
| IG-01 | @iptch (cuenta informativa «IPTCH SOY YO 2026», ~13 mil seguidores) | https://www.instagram.com/iptch/ | Biografía: «Cultura - Trabajo - Progreso», La Chorrera, Panamá Oeste. Historias destacadas: IPTCH, Especialidades, Misión y Visión, Folclor, BandaMusica. | Identidad: fuente para confirmar lema y especialidades | — | Sin autorización | Pedir permiso a la administración de la cuenta |
| IG-02 | @iptch, publicación propia del 16-09-2025 | https://www.instagram.com/iptch/p/DOsRzN-jYOW/ | Solo se registró la fecha y el autor (texto alternativo genérico); el contenido no se analizó. | Por decidir | — | Sin autorización | — |
| IG-03 | @iptdelachorrera (~5,5 mil seguidores, 629 publicaciones) | https://www.instagram.com/iptdelachorrera/ | Perfil público del IPT de La Chorrera. | Identidad / Proceso | — | Sin autorización | Pedir permiso |
| IG-04 | @bmiptchsoyyo, Banda de Música (~5,4 mil seguidores) | https://www.instagram.com/bmiptchsoyyo/ | Perfil público; publicaciones de 2025 (p. ej. /p/DKhPu3Nuy3W/, 05-06-2025). | Comunidad: ambiente escolar, solo con permiso | — | Sin autorización | Pedir permiso a la banda y a las personas que salen |
| IG-05 | @maritima_iptch_, Bachiller Marítimo (~1,6 mil seguidores) | https://www.instagram.com/maritima_iptch_/ | Perfil público del bachillerato marítimo. | Parches: confirmar nombre y símbolos del programa | — | Sin autorización | Confirmar con el plantel |
| IG-06 | @bf.iptch, Ballet folclórico (533 seguidores) | https://www.instagram.com/bf.iptch/ | Perfil público del ballet folclórico. | Comunidad, solo con permiso | — | Sin autorización | Pedir permiso |

## Al recibir imágenes del usuario

1. Revisar formato, dimensiones, nitidez, orientación y encuadre.
2. Determinar la ubicación más adecuada sin deformar la imagen.
3. Sustituir el recurso provisional y mantener el layout estable.
4. Verificar móvil y escritorio.
5. Actualizar estado a integrada y verificada.
6. Retirar comentarios temporales solo después de comprobar la sustitución.

No inventar fotografías reales ni atribuir carácter oficial a recursos provisionales.

## Implementación actual

Las cabeceras interiores son tipográficas y no necesitan imagen. Los únicos espacios reservados para fotografía real son los de la tabla anterior. Al integrar una foto autorizada, guarda el archivo en `assets/` (nunca en `assets/galeria/`), añade su texto alternativo verdadero y ejecuta `npm test`, `npm run build` y `npx playwright test`.
