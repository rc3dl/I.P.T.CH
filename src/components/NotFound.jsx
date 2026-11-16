import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-heading text-xs uppercase tracking-widest text-gold">404 · Ruta perdida</p>
      <h1 className="font-heading text-xl text-ink">Esta zona no existe</h1>
      <p className="max-w-lg font-body text-base text-dim">
        La pantalla que buscas no está disponible. Regresa al campamento y continúa tu aventura.
      </p>
      <Link to="/" className="pbtn">Volver al campamento</Link>
    </main>
  );
}

export default NotFound;
