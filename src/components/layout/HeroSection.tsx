import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, ArrowRight, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { assetUrl } from "../../data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const slides = [
  { src: "product_varsity_actual.webp", title: "VARSITY", subtitle: "THE SIGNATURE PIECE", alt: "Varsity IPTCH Promoción 2027, referencia de diseño" },
  { src: "product_polo_actual.webp", title: "POLO", subtitle: "EVERYDAY IDENTITY", alt: "Polo IPTCH Promoción 2027, referencia de diseño" },
  { src: "product_hoodie_actual.webp", title: "HOODIE", subtitle: "CAMPUS ESSENTIAL", alt: "Hoodie IPTCH Promoción 2027, referencia de diseño" }
];

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "center", duration: 34 });
  const [active, setActive] = useState(0);
  const onSelect = useCallback(() => setActive(api?.selectedScrollSnap() ?? 0), [api]);

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    onSelect();
    return () => { api.off("select", onSelect); };
  }, [api, onSelect]);

  useGSAP(() => {
    if (reduced) {
      root.current?.setAttribute("data-hero-ready", "true");
      return;
    }
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" }, onComplete: () => root.current?.setAttribute("data-hero-ready", "true") });
      timeline
        .fromTo(".hero-kicker", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65 })
        .fromTo(".hero-year-mask", { clipPath: "inset(100% 0 0 0)", yPercent: 18 }, { clipPath: "inset(0% 0 0 0)", yPercent: 0, duration: 1.05 }, "-=.18")
        .fromTo(".hero-brand-char", { yPercent: 125, rotateX: -75, autoAlpha: 0 }, { yPercent: 0, rotateX: 0, autoAlpha: 1, duration: .72, stagger: .075 }, "-=.4")
        .fromTo(".hero-title-lock", { clipPath: "inset(0 100% 0 0)", x: -28 }, { clipPath: "inset(0 0% 0 0)", x: 0, duration: .88 }, "-=.3")
        .fromTo(".hero-slogan", { y: 20, autoAlpha: 0, letterSpacing: ".34em" }, { y: 0, autoAlpha: 1, letterSpacing: ".12em", duration: .7 }, "-=.24")
        .fromTo(".hero-art", { clipPath: "inset(0 0 100% 0)", y: 48, scale: 1.055 }, { clipPath: "inset(0 0 0% 0)", y: 0, scale: 1, duration: 1.15 }, "-=.62")
        .fromTo(".hero-frame-label, .hero-carousel-controls, .hero-footnote", { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .58, stagger: .06 }, "-=.4")
        .fromTo(".scroll-cue", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6 }, "-=.15");
      gsap.to(".hero-year-mask", { yPercent: -22, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: .8 } });
      gsap.to(".hero-outline", { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: .7 } });
      gsap.to(".hero-slide img", { yPercent: -5, scale: 1.035, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: .8 } });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [reduced] });

  return <section className="hero-section hero-cinematic" id="inicio" ref={root} data-motion={reduced ? "reduced" : "cinematic"}>
    <div className="hero-outline" aria-hidden="true">2027</div><div className="hero-year-mask" aria-hidden="true"><span>2027</span></div>
    <div className="hero-inner">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="eyebrow-mark"/> IPTCH · PROMOCIÓN 2027</p>
        <h1 aria-label="Más que una generación. Una identidad."><span className="hero-brand-word" aria-hidden="true">{["M","Á","S"].map((v,i)=><span className="hero-brand-char" key={v+i}>{v}</span>)}</span><span className="hero-title-lock">QUE UNA <em>GENERACIÓN.</em></span></h1>
        <p className="hero-slogan">Una identidad.</p>
        <div className="hero-actions"><a className="button-gold" href="coleccion.html">EXPLORAR COLECCIÓN <MoveUpRight size={15}/></a><a className="button-ghost" href="configurador.html">PERSONALIZAR VARSITY</a></div>
        <p className="hero-description">Diseño. Calidad. Legado. Una colección que representa a quienes somos y lo que construimos juntos.</p><div className="hero-footnote mono">CULTURA · TRABAJO · PROGRESO</div>
      </div>
      <div className="hero-art">
        <div className="hero-frame-label"><span>COLLECTION / 2027</span><span>SELECTED GARMENTS</span></div>
        <div className="embla hero-embla" ref={viewportRef}><div className="embla__container">{slides.map((slide,index)=><div className={"embla__slide hero-slide"+(active===index?" is-active":"")} key={slide.title}>
          <img src={assetUrl(slide.src)} alt={slide.alt} fetchPriority={index===0?"high":"auto"} loading={index===0?"eager":"lazy"} decoding="async"/>
          <div className="hero-slide-caption"><div><span className="mono">MODEL 0{index+1}</span><h2>{slide.title}</h2><p>{slide.subtitle}</p></div><span className="hero-slide-index">0{index+1}</span></div>
        </div>)}</div></div>
        <div className="hero-carousel-controls"><span className="hero-count mono">0{active+1} <i>/</i> 03</span><div className="hero-dots">{slides.map((slide,index)=><button key={slide.title} aria-label={"Ver "+slide.title} aria-current={active===index?"true":undefined} className={active===index?"active":""} onClick={()=>api?.scrollTo(index)}/>)}</div><div className="hero-arrows"><button onClick={()=>api?.scrollPrev()} aria-label="Modelo anterior"><ArrowLeft size={17}/></button><button onClick={()=>api?.scrollNext()} aria-label="Modelo siguiente"><ArrowRight size={17}/></button></div></div>
        <motion.div className="hero-stamp" initial={reduced?false:{opacity:0,rotate:-10,scale:.85}} animate={{opacity:1,rotate:4,scale:1}} transition={{delay:1.15,duration:.7,type:"spring",stiffness:110}}>LA CHORRERA · PANAMÁ</motion.div>
      </div>
    </div>
    <a className="scroll-cue" href="coleccion.html"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
  </section>;
}
