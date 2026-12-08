import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { assetUrl } from "../../data/products";

const models = [
  {
    id: "polo",
    src: "modelos_polo.webp",
    label: "Polo",
    alt: "Estudiantes mostrando el Polo IPTCH Promoción 2027"
  },
  {
    id: "varsity",
    src: "modelos_varsity.webp",
    label: "Varsity",
    alt: "Estudiantes mostrando la chaqueta Varsity IPTCH Promoción 2027"
  },
  {
    id: "hoodie",
    src: "modelos_hoodie.webp",
    label: "Hoodie",
    alt: "Estudiantes mostrando la Hoodie IPTCH Promoción 2027"
  }
] as const;

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section className="home-hero" id="inicio" aria-labelledby="home-hero-title">
      <div className="home-hero-inner">
        <motion.div
          className="home-hero-copy"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="home-hero-eyebrow">Promoción 2027</p>
          <h1 className="home-hero-title" id="home-hero-title">
            Más que
            <br />
            una generación.
            <em>Una identidad.</em>
          </h1>
          <p className="home-hero-tagline">Diseño. Calidad. Legado.</p>
          <div className="home-hero-actions">
            <a className="home-hero-button" href="coleccion.html">
              Explorar Colección <ArrowRight size={17} />
            </a>
            <a className="home-hero-button home-hero-button--outline" href="materiales.html">
              Conocer Materiales
            </a>
          </div>
          <a className="home-discover" href="#home-highlights">
            <span className="home-discover-mark" aria-hidden="true">⌁</span>
            Descubre más <ArrowDown size={16} />
          </a>
        </motion.div>

        <div className="home-hero-models" aria-label="Modelos de la colección">
          {models.map((model, index) => (
            <motion.figure
              className={"home-model home-model--" + model.id}
              key={model.id}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: reduced ? 0 : 0.12 + index * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <img
                src={assetUrl(model.src)}
                alt={model.alt}
                loading={index === 1 ? "eager" : "lazy"}
                fetchPriority={index === 1 ? "high" : "auto"}
                decoding="async"
              />
              <figcaption>{model.label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
