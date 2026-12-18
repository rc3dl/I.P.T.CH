import { lazy, Suspense, type ComponentType } from "react";
import { HomePage } from "../pages/HomePage";
import { currentPage } from "../components/layout/SiteHeader";

/* Cada .html de entrada (vite.config.ts) monta esta app; aquí se elige la página.
   Inicio se carga de inmediato; el resto, bajo demanda. */
const named = <K extends string>(load: () => Promise<Record<K, ComponentType>>, key: K) =>
  lazy(() => load().then((m) => ({ default: m[key] })));

const CollectionPage = named(() => import("../pages/CollectionPage"), "CollectionPage");
const MaterialsPage = named(() => import("../pages/MaterialsPage"), "MaterialsPage");
const PatchesPage = named(() => import("../pages/PatchesPage"), "PatchesPage");
const CommunityPage = named(() => import("../pages/CommunityPage"), "CommunityPage");
const ProcessPage = named(() => import("../pages/ProcessPage"), "ProcessPage");
const IdentityPage = named(() => import("../pages/IdentityPage"), "IdentityPage");
const TransparencyPage = named(() => import("../pages/TransparencyPage"), "TransparencyPage");
const ManufacturerPage = named(() => import("../pages/ManufacturerPage"), "ManufacturerPage");
const WorkshopPage = named(() => import("../pages/WorkshopPage"), "WorkshopPage");
const ArchivePage = named(() => import("../pages/ArchivePage"), "ArchivePage");
const ProductPage = lazy(() => import("../pages/ProductPage").then((m) => ({ default: m.ProductPage })));

export const routes: Record<string, () => React.JSX.Element> = {
  "index.html": () => <HomePage />,
  "coleccion.html": () => <CollectionPage />,
  "polo.html": () => <ProductPage id="polo" />,
  "varsity.html": () => <ProductPage id="varsity" />,
  "hoodie.html": () => <ProductPage id="hoodie" />,
  "materiales.html": () => <MaterialsPage />,
  "parches.html": () => <PatchesPage />,
  "comunidad.html": () => <CommunityPage />,
  "proceso.html": () => <ProcessPage />,
  "identidad.html": () => <IdentityPage />,
  "transparencia.html": () => <TransparencyPage />,
  "fabricante.html": () => <ManufacturerPage />,
  "herramientas.html": () => <WorkshopPage />,
  "galerias.html": () => <ArchivePage />
};

export function RouteApp({ page }: { page?: string }) {
  const render = routes[page ?? currentPage()] ?? routes["index.html"];
  return <Suspense fallback={<div className="route-loading" role="status">Cargando…</div>}>{render()}</Suspense>;
}
