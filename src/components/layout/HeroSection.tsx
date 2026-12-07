import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, ArrowRight, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { assetUrl } from "../../data/products";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  { src: "modelos_varsity.png", title: "VARSITY", subtitle: "La pieza insignia", alt: "Modelos vistiendo chaquetas Varsity de IPTCH Promoción 2027" },
  { src: "modelos_polo.png", title: "POLO", subtitle: "Identidad compartida", alt: "Modelos mostrando el polo institucional IPTCH" },
  { src: "modelos_hoodie.png", title: "HOODIE", subtitle: "Streetwear institucional", alt: "Modelos vistiendo el Hoodie IPTCH" }
];

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "center" });
  const [active, setActive] = useState(0);
  const onSelect = useCallback(() => setActive(api?.selectedScrollSnap() ?? 0), [api]);

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    onSelect();
    return () => { api.off("select", onSelect); };
  }, [api, onSelect]);

  useGSAP(() => {
    if (reduced) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-copy > *", { y: 24, opacity: 0, duration: 0.85, stagger: 0.09, ease: "power3.out", delay: 0.15 });
      gsap.from(".hero-art", { y: 36, opacity: 0, scale: 0.97, duration: 1.15, ease: "power3.out", delay: 0.2 });
      gsap.to(".hero-outline", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.65 }
      });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [reduced] });

  const prev = () => api?.scrollPrev();
  const next = () => api?.scrollNext();

  return (
    <section className="hero-section" id="inicio" ref={root}>
      <div className="hero-outline" aria-hidden="true">27</div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark"/> COLLEGIATE COLLECTION · LA CHORRERA, PANAMÁ</p>
          <h1>IPTCH<span>PROMOCIÓN<br/><em>2027</em></span></h1>
          <p className="hero-slogan">IPTCH... SOY YO.</p>
          <p className="hero-description">Tres prendas, una sola identidad. Un lenguaje universitario que une tradición, técnica y estilo contemporáneo.</p>
          <div className="hero-meta"><span>VERDE INSTITUCIONAL</span><span>DORADO ANTIGUO</span><span>EDICIÓN 2027</span></div>
          <div className="hero-actions">
            <a className="button-gold" href="#coleccion">EXPLORAR COLECCIÓN <MoveUpRight size={15}/></a>
            <a className="button-ghost" href="#personaliza">PERSONALIZAR VARSITY</a>
          </div>
          <div className="hero-footnote mono">VISUALIZACIONES CONCEPTUALES · MATERIALES POR VALIDAR</div>
        </div>
        <div className="hero-art">
          <div className="hero-frame-label"><span>01 — 03</span><span>SELECTED GARMENTS</span></div>
          <div className="embla hero-embla" ref={viewportRef}>
            <div className="embla__container">
              {slides.map((slide, index) => (
                <div className="embla__slide hero-slide" key={slide.title}>
                  <img src={assetUrl(slide.src)} alt={slide.alt} fetchPriority={index === 0 ? "high" : "auto"} />
                  <div className="hero-slide-caption"><div><span className="mono">MODEL {String(index + 1).padStart(2, "0")}</span><h2>{slide.title}</h2><p>{slide.subtitle}</p></div><span className="hero-slide-index">0{index + 1}</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-carousel-controls">
            <span className="hero-count mono">0{active + 1} <i>/</i> 03</span>
            <div className="hero-dots">{slides.map((slide, index) => <button key={slide.title} aria-label={"Ver " + slide.title} aria-current={active === index ? "true" : undefined} className={active === index ? "active" : ""} onClick={() => api?.scrollTo(index)}/>)}</div>
            <div className="hero-arrows"><button onClick={prev} aria-label="Modelo anterior"><ArrowLeft size={17}/></button><button onClick={next} aria-label="Modelo siguiente"><ArrowRight size={17}/></button></div>
          </div>
          <motion.div className="hero-stamp" initial={reduced ? false : { opacity: 0, rotate: -10 }} animate={{ opacity: 1, rotate: 4 }} transition={{ delay: 0.8, duration: 0.6 }}>LA CHORRERA · PANAMÁ</motion.div>
        </div>
      </div>
      <a className="scroll-cue" href="#coleccion"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
    </section>
  );
}