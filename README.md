# IPTCH · Promoción 2027

Frontend editorial React para el catálogo de la colección universitaria IPTCH Promoción 2027.

## Stack

- React 19 + TypeScript + Vite (multipágina).
- Tailwind CSS 4 mediante el plugin oficial de Vite; estilos de marca propios.
- Motion for React para transiciones y estados visuales.
- GSAP + ScrollTrigger para la apertura editorial y secuencias de scroll.
- Zustand + persist para una sola configuración de personalización local.
- Embla Carousel para lookbook y catálogos de insignias.
- Radix UI para Dialog, Tabs, Accordion, Select, Popover, Tooltip y Toast; componentes estilizados con la identidad IPTCH.
- Vitest + React Testing Library + Playwright.

## Ejecutar localmente

npm install
npm run dev

La aplicación local usa la base /I.P.T.CH/, igual que GitHub Pages. Abre http://localhost:5173/I.P.T.CH/.

Para crear la compilación y verla localmente:

npm run build
npm run preview

Pruebas:

npm test
npm run test:e2e

La primera instalación local crea package-lock.json con las versiones directas fijadas en package.json. El workflow de GitHub Actions regenera ese lockfile en el runner antes de npm ci, para que el despliegue no dependa de un lockfile generado por otra máquina.

## Páginas

- index.html → aplicación React principal.
- galerias.html → archivo histórico original, conservado como segunda entrada HTML de Vite para mantener /I.P.T.CH/galerias.html.

## Recursos y decisiones

- Se reutilizan los modelos y las referencias originales que ya estaban en assets/.
- Los nuevos paneles del Material Lab y la vista 2D del configurador son ilustraciones conceptuales, no fotografías de muestras ni prototipos.
- El configurador Varsity utiliza una ilustración SVG técnica de frente y espalda para mostrar las posiciones desde la perspectiva de quien viste la chaqueta. Las fotos originales siguen disponibles en modo de referencia y no reciben parches superpuestos.
- No se incluye un visor 3D: no existe un archivo GLB propio ni geometría textil validada de la Varsity. No se finge un modelo 3D mediante rotación de fotografías.
- Los diez diseños personales y los nueve emblemas académicos se mantienen como placeholders numerados, sin nombres de especialidad ni símbolos inventados.
- Los materiales y gramajes siguen siendo objetivos de desarrollo pendientes de muestras físicas.
