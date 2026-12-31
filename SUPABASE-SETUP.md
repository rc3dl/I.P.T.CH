# Conexión de I.P.T.CH con Supabase

## Proyecto conectado

- Proyecto: **I.P.T.CH**
- Proyecto ref: `dizsatxbchtouuznmeik`
- URL: `https://dizsatxbchtouuznmeik.supabase.co`
- Entorno: aplicación React + Vite desplegada en GitHub Pages.

El cliente usa `@supabase/supabase-js@2.121.0`, fijado sin rango flotante en `package.json` y `package-lock.json`.

## Archivos

- `src/lib/supabase.ts`: instancia única del cliente.
- `src/contexts/AuthContext.tsx`: sesión, usuario, estado de carga y operaciones de autenticación.
- `src/main.tsx`: `AuthProvider` envuelve las páginas React.
- `src/site-client.ts`: inicializa la misma instancia en la portada clásica y la expone como `window.iptchSupabase`, además de emitir el evento `iptch:supabase-ready`.
- `.env.example`: variables públicas para desarrollo local.

El navegador restaura la sesión persistida, mantiene la renovación automática y procesa el retorno de Auth con PKCE. Para consumir la sesión desde un componente:

```tsx
import { useAuth } from "./contexts/AuthContext";

const { user, session, loading, signIn, signUp, signOut } = useAuth();
```

Las funciones `signIn`, `signUp` y `signOut` devuelven la respuesta de Supabase, incluyendo `error`; la interfaz que las utilice debe mostrar esos errores de forma controlada. En la portada clásica, el singleton queda disponible como `window.iptchSupabase`; los scripts que necesiten esperar su carga pueden escuchar `iptch:supabase-ready`.

## Variables locales

Copia `.env.example` a `.env.local` y conserva los valores del proyecto I.P.T.CH. El cliente incluye estos mismos valores públicos como fallback para que GitHub Pages pueda conectarse sin depender de secretos de Actions. Las variables Vite también permiten sobrescribirlos en local.

La publishable key es una clave pública para clientes. **No añadas** `service_role`, `sb_secret` ni credenciales de base de datos a archivos `VITE_*`, al frontend o al repositorio.

## Configuración pendiente en Supabase Dashboard

En **Authentication → URL Configuration**, verificar y dejar:

- Site URL: `https://rc3dl.github.io/I.P.T.CH/`
- Redirect URLs:
  - `https://rc3dl.github.io/I.P.T.CH/**`
  - `http://localhost:5173/**`
  - `http://localhost:5173/I.P.T.CH/**`

Estas URLs permiten el retorno del correo de confirmación al origen correcto en producción y desarrollo. Esta parte debe revisarse en el Dashboard; el conector disponible permitió verificar el proyecto y su base, pero no modificar la lista de redirects de Auth.

## Estado actual de la base

La conexión de red y las credenciales del proyecto se comprobaron con una consulta de lectura. El esquema `public` no contiene tablas en este momento.

Por eso esta integración prepara el cliente y Auth, pero **no** habilita publicaciones, perfiles, almacenamiento, formularios persistentes ni galerías conectadas. La sección Comunidad sigue siendo una vista previa local. Antes de guardar datos habrá que definir las tablas, el modelo de moderación y las políticas RLS específicas para cada operación.

## Comprobaciones

Después de instalar dependencias:

```bash
npm ci
npm test
npm run build
```

La CI de GitHub Pages ya utiliza `npm ci`, pruebas y build. Esta rama aún debe pasar esas comprobaciones en GitHub Actions antes de integrarse en `main`.
