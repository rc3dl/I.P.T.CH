import { SiteHeader } from "../components/layout/SiteHeader";
import { HeroSection } from "../components/layout/HeroSection";
import { ProductSections } from "../components/layout/ProductSection";
import { MaterialLab } from "../components/layout/MaterialLab";
import { ProcessSection } from "../components/layout/ProcessSection";
import { IdentityOverview } from "../features/identity/IdentityOverview";
import { PatchGalleries } from "../features/personalization/PatchGalleries";
import { VarsityConfigurator } from "../features/personalization/VarsityConfigurator";
import { ToolsSection } from "../features/tools/ToolsSection";
import { ArrowUpRight } from "lucide-react";

export function App() {
  return <>
    <div className="scroll-progress" aria-hidden="true"/>
    <SiteHeader/>
    <main>
      <HeroSection/>
      <div className="collection-marquee" aria-label="Valores institucionales"><div>IPTCH... SOY YO. <i>✳</i> CULTURA <i>✳</i> TRABAJO <i>✳</i> PROGRESO <i>✳</i> PROMOCIÓN 2027 <i>✳</i> VERDE · DORADO · CREMA <i>✳</i> IPTCH... SOY YO.</div></div>
      <ProductSections/>
      <MaterialLab/>
      <IdentityOverview/>
      <PatchGalleries/>
      <VarsityConfigurator/>
      <ToolsSection/>
      <ProcessSection/>
      <section className="campaign-section" id="referencia-insignia">
        <img src="/I.P.T.CH/assets/site_image_005.webp" alt="Insignia institucional IPTCH original"/>
        <div><p className="eyebrow">INSTITUTIONAL HERITAGE · LA CHORRERA</p><h2>IPTCH...<br/><em>SOY YO.</em></h2><p>La insignia original se conserva como distintivo de origen. No se redibuja ni se reemplaza por emblemas inventados.</p><a className="text-arrow" href="/I.P.T.CH/assets/site_image_005.webp" target="_blank" rel="noreferrer">VER INSIGNIA ORIGINAL <ArrowUpRight size={15}/></a></div>
      </section>
    </main>
    <footer className="site-footer"><div><b>IPTCH · PROMOCIÓN 2027</b><span>INSTITUTO PROFESIONAL Y TÉCNICO DE LA CHORRERA</span></div><strong>IPTCH... SOY YO.</strong><span className="mono">CULTURA · TRABAJO · PROGRESO</span><p>CATÁLOGO CONCEPTUAL · PRENDAS AÚN NO FABRICADAS · MATERIALES Y ACABADOS POR VALIDAR MEDIANTE MUESTRAS FÍSICAS.</p><a href="galerias.html">ARCHIVO DE GALERÍAS <ArrowUpRight size={14}/></a></footer>
  </>;
}