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
| HERO-INICIO-01 | Inicio · hero (`src/pages/HomePage.tsx`, `.opening` en `src/styles/pages/home.css`, entrada `hero-fondo` del registro) | Fotografía auténtica de estudiantes reales de la promoción 2027 con las prendas, con autorización escrita de cada persona (y de su representante si es menor). Luz natural, campus del IPTCH. | Horizontal 16:9, mínimo 2400 px de ancho; grupo a la derecha para dejar el titular a la izquierda. | Renders de las tres prendas sobre foto de ambiente temporal (FOTO-T01). | Pendiente: depende de prendas fabricadas y autorizaciones |
| PRENDA-FOTO-01 | Fichas Polo / Varsity / Hoodie (`src/pages/ProductPage.tsx`) | Fotografía de la muestra física de cada prenda: frente, espalda y detalle de costura. | Vertical 4:5, fondo neutro. | Render conceptual etiquetado como tal (`site_image_008`–`013`). | Pendiente: no existen muestras |
| COMUNIDAD-01 | Comunidad · muro (`src/pages/CommunityPage.tsx`) | Fotos enviadas por estudiantes de 12° con consentimiento. | Libre; se recorta a 4:5. | Estado vacío sin ejemplos inventados. | Pendiente: requiere moderación y almacenamiento |

## Fotografías de ambiente temporales (18-12-2026)

**Dónde se cambian:** `src/data/editorialImages.ts` (registro único). Para sustituir una foto:
1. ejecuta `node scripts/editorial/procesar-fotos.mjs <original> <nombre>`;
2. copia en la entrada la línea `src/widths/width/height` que imprime;
3. escribe un `alt` verdadero;
4. pon `temporary: false` solo si la foto es propia y autorizada;
5. ejecuta `npm test`.

Ninguna página tiene rutas de foto propias.

**Origen y límites:**
- Unsplash y Pexels rechazaron el acceso automatizado (403). Todas las fotos se tomaron de **Wikimedia Commons**; varias son copias CC0 de fotos de Unsplash anteriores a 2017.
- La licencia, el autor y las dimensiones se verificaron en la API de Commons el 18-12-2026.
- Las fotos marcadas «3840 px» se descargaron en la miniatura estándar más grande de Commons, porque el servidor de originales limitó las peticiones. Siguen siendo de mayor resolución que lo publicado (máximo 2200 px).
- Los originales se guardan en `recursos/fotografia-original/` (ignorado por Git y fuera de `assets/`, que se publica entero).

**Qué no son:** ninguna muestra el IPTCH, a sus estudiantes ni prendas de la colección. Los pies de foto y `role` lo dicen en cada caso. Todas son **TEMPORALES**.

| ID | Entrada | Uso | Archivo publicado | Autor | Licencia | Fuente | Descargado |
|---|---|---|---|---|---|---|---|
| FOTO-T01 | `hero-fondo` | Fondo del hero de Inicio | `assets/editorial/arquitectura-columnas-cupula-{800,1400,2200}.webp` | Pixel.la Free Stock Photos | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Greenwich_Hospital_-_Royal_Naval_College_(23698680824).jpg) | original 3456 px |
| FOTO-T02 | `materiales` | Portada de Materiales y tarjeta | `punto-lana-verde-*` | Auckland War Memorial Museum (AM 1982.276-7) | CC BY 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Pullover_(AM_1982.276-7).jpg) | 3840 px |
| FOTO-T03 | `parches` | Cabecera de Parches | `bordado-hilo-oro-*` | Ineffablebookkeeper | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Japanese_gold_and_silver_embroidery.jpg) | 3840 px |
| FOTO-T04 | `proceso` | Cabecera de Proceso | `maniqui-sastre-cinta-*` | Igor Ovsyannykov (Unsplash) | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Igor_Ovsyannykov_2017-05-08_(Unsplash).jpg) | 3840 px |
| FOTO-T05 | `taller` | Cabecera de Fabricante | `maquina-de-coser-*` | Théotime (Unsplash) | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Sewing_machine_(Unsplash).jpg) | original 3456 px |
| FOTO-T06 | `comunidad` | Portada de Comunidad y tarjeta | `graduacion-birretes-*` | AKS.9955 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Square_academic_cap_(graduation_hats).JPG) | 3840 px |
| FOTO-T07 | `territorio` | Banda «Desde La Chorrera» en Inicio | `la-chorrera-atardecer-*` | George Lou | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Dusk_in_Costa_Verde_area_of_La_Chorrera,_Panama_West.jpg) | 3840 px |
| FOTO-T08 | `coleccion` | Portada de Colección | `chaquetas-perchero-*` | Igor Ovsyannykov (Unsplash) | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Blazer_Jackets_on_Rack_(Unsplash).jpg) | 3840 px |
| FOTO-T09 | `identidad` | Cabecera de Identidad | `biblioteca-clasica-*` | Gabriel Ghnassia (Unsplash) | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Chantilly_library_study_(Unsplash).jpg) | 3840 px |

**Atribución:** CC BY y CC BY-SA exigen crédito. Cada foto lo muestra en su pie o superpuesto, y todas aparecen en Transparencia → «Créditos fotográficos», que se genera desde el registro. Las fotos no se modificaron salvo recorte, escala y un ajuste de tono por CSS en FOTO-T03.

**Sustitutos ideales** (material del usuario, con autorización):
- fachada o patio del IPTCH al atardecer (FOTO-T01);
- estudiantes de 12° de espaldas o en grupo con consentimiento (FOTO-T06);
- telas reales recibidas (FOTO-T02);
- parches bordados de muestra (FOTO-T03);
- taller del fabricante elegido (FOTO-T05).

## Investigación en Instagram (18-12-2026)

Se consultaron con el navegador integrado de Claude, **sin iniciar sesión, sin cookies ni credenciales y sin descargar archivos**. Los cinco perfiles son públicos (respuesta 200). No se descargó ninguna foto: las publicaciones muestran estudiantes identificables y encontrar una foto no da derechos para publicarla. Ninguna se usa en la web.

### Segunda revisión (18-12-2026, prompt de evolución visual)

**Método y límites.**
- Los cinco perfiles se abrieron uno a uno en el navegador integrado de Claude.
- Instagram muestra un aviso de registro. Se cerró sin iniciar sesión.
- Sin sesión se ve la cuadrícula de publicaciones, pero no se intentó abrir publicaciones sueltas ni historias. No se interactuó, no se descargó nada y no se guardaron capturas en el repositorio.
- Ningún perfil estuvo inaccesible.

**Observado** (lo que se vio en las cuadrículas):

| Perfil | Lo que se ve |
|---|---|
| @iptch | Uniforme diario: camisa blanca, corbata negra y pantalón oscuro. Graduaciones con estolas verdes con letras doradas. Un escenario con la pancarta «IPTCH PROMOCIÓN 2025» en verde y amarillo. Actividades al aire libre con luz de día tropical. |
| @iptdelachorrera | Comunicados institucionales verde y dorado con la insignia (boletines, cronograma de graduación 2026, «Apertura de las Fiestas Patrias»). Aulas y laboratorios. |
| @bmiptchsoyyo | Banda de música en desfiles por calles de La Chorrera; polleras y trajes típicos; lema «IPTCH SOY YO»; piezas gráficas en dorado sobre negro. |
| @maritima_iptch_ | Uniforme naval blanco del bachillerato marítimo, estandarte verde con insignia, desfiles. |
| @bf.iptch | Ballet folclórico: polleras, tembleques y montunos, retratos en exteriores y estudio. |

**Inferido** (para orientar el diseño, no son hechos del proyecto):
- El verde con dorado o amarillo es el color institucional dominante.
- Los momentos de identidad son la graduación (estola verde), los desfiles con banda y el folclore panameño.
- La fotografía real del instituto es de luz diurna y colores saturados, no la penumbra cinematográfica de la referencia visual. Por eso las fotos de ambiente de la web son temporales y deben sustituirse por fotos propias autorizadas.

**Uso en la web:** ninguno. Solo contexto. El rojo apagado `--color-oxblood` se añadió como acento complementario, en referencia al rojo de la pollera y la bandera.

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

Las fotos de ambiente están en `src/data/editorialImages.ts` y `assets/editorial/`. Al integrar una foto autorizada, procésala con `scripts/editorial/procesar-fotos.mjs` (nunca desde `assets/galeria/`), añade su texto alternativo verdadero y ejecuta `npm test`, `npm run build` y `npx playwright test`.
