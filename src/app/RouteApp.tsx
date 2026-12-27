import { lazy, Suspense, type ComponentType } from "react";
import { currentPage } from "../components/layout/SiteHeader";

/* Páginas del registro del proyecto: cada .html monta esta app y aquí se elige la página.
   Inicio, Colección, las fichas y Participar viven en index.html + public/vivo/, fuera de React. */
const named = <K extends string>(load: () => Promise<Record<K, ComponentType>>, key: K) =>
  lazy(() => load().then((m) => ({ default: m[key] })));

const MaterialsPage = named(() => import("../pages/MaterialsPage"), "MaterialsPage");
const PatchesPage = named(() => import("../pages/PatchesPage"), "PatchesPage");
const CommunityPage = named(() => import("../pages/CommunityPage"), "CommunityPage");
const IdentityPage = named(() => import("../pages/IdentityPage"), "IdentityPage");
const TransparencyPage = named(() => import("../pages/TransparencyPage"), "TransparencyPage");
const ManufacturerPage = named(() => import("../pages/ManufacturerPage"), "ManufacturerPage");
const WorkshopPage = named(() => import("../pages/WorkshopPage"), "WorkshopPage");
const ArchivePage = named(() => import("../pages/ArchivePage"), "ArchivePage");

export const routes: Record<string, () => React.JSX.Element> = {
  "materiales.html": () => <MaterialsPage />,
  "parches.html": () => <PatchesPage />,
  "comunidad.html": () => <CommunityPage />,
  "identidad.html": () => <IdentityPage />,
  "transparencia.html": () => <TransparencyPage />,
  "fabricante.html": () => <ManufacturerPage />,
  "herramientas.html": () => <WorkshopPage />,
  "galerias.html": () => <ArchivePage />
};

export function RouteApp({ page }: { page?: string }) {
  const render = routes[page ?? currentPage()] ?? routes["transparencia.html"];
  return <Suspense fallback={<div className="route-loading" role="status">Cargando…</div>}>{render()}</Suspense>;
}
