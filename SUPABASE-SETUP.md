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

const { user, session, loading, signIn, signInWithGoogle, signUp, signOut } = useAuth();
```

Las funciones `signIn`, `signUp` y `signOut` devuelven la respuesta de Supabase, incluyendo `error`; la interfaz que las utilice debe mostrar esos errores de forma controlada. En la portada clásica, el singleton queda disponible como `window.iptchSupabase`; los scripts que necesiten esperar su carga pueden escuchar `iptch:supabase-ready`.

## Variables locales

Copia `.env.example` a `.env.local` y conserva los valores del proyecto I.P.T.CH. El cliente incluye estos mismos valores públicos como fallback para que GitHub Pages pueda conectarse sin depender de secretos de Actions. Las variables Vite también permiten sobrescribirlos en local.

La publishable key es una clave pública para clientes. **No añadas** `service_role`, `sb_secret` ni credenciales de base de datos a archivos `VITE_*`, al frontend o al repositorio.

## Google OAuth

Se creó un cliente OAuth independiente para IPTCH en Google Cloud:

- Proyecto de Google Cloud existente: `FiaoDerekGrupal` (`fiaoderekgrupal`). No se modificó el cliente `FIAO Web Client`.
- Cliente nuevo: `IPTCH GitHub Pages Web` (tipo Web application).
- Client ID: `1029087485842-8si51pn4bfpa52oe34jp6ed06fmudre8.apps.googleusercontent.com`
- Orígenes autorizados: `https://rc3dl.github.io` y `http://localhost:5173`.
- Callback de Google hacia Supabase: `https://dizsatxbchtouuznmeik.supabase.co/auth/v1/callback`.
- Scopes solicitados por defecto: `openid`, `email` y `profile`; no se solicitan permisos adicionales de Google.

El método `signInWithGoogle()` del contexto inicia OAuth con PKCE y vuelve a la URL base de la aplicación. La sesión la restaura el mismo cliente Supabase. El Client Secret debe guardarse únicamente en **Supabase Dashboard → Authentication → Sign In / Providers → Google**; nunca en el repositorio, `.env` de Vite ni código del navegador.

## Configuración pendiente en Supabase Dashboard

En **Authentication → Sign In / Providers → Google**, activar el proveedor y guardar el Client ID anterior y su Client Secret recién generado. En el callback de Google Cloud ya está registrada la URL de callback indicada arriba.

En **Authentication → URL Configuration**, verificar y dejar:

- Site URL: `https://rc3dl.github.io/I.P.T.CH/`
- Redirect URLs:
  - `https://rc3dl.github.io/I.P.T.CH/**`
  - `http://localhost:5173/**`
  - `http://localhost:5173/I.P.T.CH/**`

Estas URLs permiten que Google OAuth y los correos de confirmación regresen a la aplicación en producción y desarrollo. Deben añadirse también como Redirect URLs permitidas.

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
