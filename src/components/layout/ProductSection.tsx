import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight, ChevronDown, Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { products, assetUrl, type Product, type ProductView } from "../../data/products";
import { usePersonalizationStore } from "../../stores/personalization-store";

function ProductImageDialog({ src, alt }: { src: string; alt: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="zoom-image-button" aria-label={"Ampliar " + alt}><Maximize2 size={15}/></button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="radix-overlay"/>
        <Dialog.Content className="image-dialog">
          <Dialog.Close className="dialog-close" aria-label="Cerrar">×</Dialog.Close>
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <img src={src} alt={alt}/>
          <Dialog.Description className="mono tiny">RENDER DE DISEÑO / REFERENCIA VISUAL</Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const isVarsity = product.id === "varsity";
  const globalView = usePersonalizationStore((state) => state.activeView);
  const setGlobalView = usePersonalizationStore((state) => state.setActiveView);
  const [localView, setLocalView] = useState<ProductView>("front");
  const activeView = isVarsity ? globalView : localView;
  const setView = (view: string) => isVarsity ? setGlobalView(view as ProductView) : setLocalView(view as ProductView);
  const source = activeView === "front" ? product.front : activeView === "back" ? product.back : product.detail;
  const alt = product.name + (activeView === "front" ? " · vista frontal" : activeView === "back" ? " · vista posterior" : " · detalle de técnica");
  const isConcept = activeView === "detail";
  const status = ["Diseño visual · versión vigente", "Materiales · por validar", "Prototipo · pendiente", "Producción · no aprobado"];

  return (
    <motion.article className={"product-editorial product-" + product.id} id={product.id} layout initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65 }}>
      <div className="product-index-line"><span className="mono">MODEL {product.number}</span><span className="product-category">{product.englishName}</span></div>
      <div className="product-editorial-grid">
        <div className="product-copy">
          <p className="eyebrow">{product.material}</p>
          <h2>{product.name.split(" ")[0]}<br/><em>{product.id === "varsity" ? "JACKET" : product.id === "hoodie" ? "PULLOVER" : "INSTITUTIONAL"}</em></h2>
          <h3>{product.tagline}</h3>
          <p className="product-description">{product.description}</p>
          <div className="spec-strip">{product.specifications.map((spec) => <div className="spec-item" key={spec.label}><span>{spec.label}</span><strong>{spec.value}</strong>{spec.note && <small>{spec.note}</small>}</div>)}</div>
          <div className="feature-list">{product.features.map((feature, index) => <div className="feature-line" key={feature}><span className="mono">0{index + 1}</span><p>{feature}</p></div>)}</div>
          <Accordion.Root type="single" collapsible className="spec-accordion">
            <Accordion.Item value="tech">
              <Accordion.Header><Accordion.Trigger className="accordion-trigger">FICHA TÉCNICA Y CONSTRUCCIÓN <ChevronDown size={16}/></Accordion.Trigger></Accordion.Header>
              <Accordion.Content className="accordion-content">
                {product.construction.map((row) => <div className="construction-row" key={row.label}><b>{row.label}</b><span>{row.value}</span></div>)}
                <p className="tech-note">Especificaciones de desarrollo. Ninguna composición o técnica se considera aprobada sin muestra física y ficha verificable del fabricante.</p>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
          <div className="product-status">{status.map((item) => <span key={item}>{item}</span>)}</div>
          {isVarsity && <a className="text-arrow" href="#personaliza">PERSONALIZA ESTA PRENDA <ArrowUpRight size={15}/></a>}
        </div>
        <div className="product-viewer">
          <div className="viewer-topline"><span>IPTCH / GARMENT STUDY</span><span>{product.number} — 2027</span></div>
          <Tabs.Root value={activeView} onValueChange={setView} className="product-tabs">
            <Tabs.List className="tab-list" aria-label={"Vistas de " + product.name}>
              <Tabs.Trigger value="front">FRENTE</Tabs.Trigger>
              <Tabs.Trigger value="back">ESPALDA</Tabs.Trigger>
              <Tabs.Trigger value="detail">{product.id === "polo" ? "PIQUÉ" : product.id === "hoodie" ? "LOOPBACK" : "CHENILLE"}</Tabs.Trigger>
            </Tabs.List>
            <div className="product-figure">
              <AnimatePresence mode="wait">
                <motion.div className="product-figure-stage" key={activeView} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.22 }}>
                  <img src={assetUrl(source)} alt={alt} loading="lazy" />
                  {isConcept && <span className="concept-image-tag">ILUSTRACIÓN TÉCNICA · NO ES MUESTRA REAL</span>}
                </motion.div>
              </AnimatePresence>
              <ProductImageDialog src={assetUrl(source)} alt={alt}/>
            </div>
          </Tabs.Root>
          <div className="viewer-caption"><span className="mono">RENDER DE DISEÑO / VISUALIZACIÓN CONCEPTUAL</span><span>0{activeView === "front" ? 1 : activeView === "back" ? 2 : 3} / 03</span></div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductSections() {
  return (
    <section className="collection-section section-pad" id="coleccion">
      <div className="section-intro">
        <div><p className="eyebrow">01 / THE COLLECTION</p><h2>THREE PIECES.<br/><em>ONE IDENTITY.</em></h2></div>
        <p>Una colección construida alrededor de tres siluetas principales. Los diseños maestros se conservan; los materiales y acabados pasan por validación técnica antes de fabricar.</p>
      </div>
      <div className="collection-index">
        {products.map((product) => <a className="collection-index-card" href={"#" + product.id} key={product.id}>
          <div className="collection-index-image"><img src={assetUrl(product.image)} alt={product.name + " · referencia conceptual"} loading="lazy"/><span className="mono">0{product.number}</span></div>
          <div className="collection-index-copy"><div><small>{product.englishName}</small><h3>{product.name}</h3></div><ArrowUpRight size={18}/></div>
          <p>{product.summary}</p>
        </a>)}
      </div>
      <div className="product-list">{products.map((product) => <ProductDetail key={product.id} product={product}/>)}</div>
    </section>
  );
}