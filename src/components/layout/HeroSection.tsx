import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { assetUrl } from "../../data/products";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section className="home-hero" id="inicio" aria-labelledby="home-hero-title">
      <div className="home-hero-inner">
        <motion.div
          className="home-hero-copy"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0, 1] }}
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

        <div className="home-hero-models" aria-label="Colección de prendas de la promoción 2027">
          <figure className="home-model home-model--polo">
            <img
              src={assetUrl("modelos_polo.webp")}
              alt="Modelo con el polo verde de la promoción 2027"
              fetchPriority="high"
            />
            <figcaption>Polo</figcaption>
          </figure>
          <figure className="home-model home-model--varsity">
            <img
              src={assetUrl("modelos_varsity.webp")}
              alt="Modelo con la chaqueta Varsity de la promoción 2027"
              fetchPriority="high"
            />
            <figcaption>Varsity</figcaption>
          </figure>
          <figure className="home-model home-model--hoodie">
            <img
              src={assetUrl("modelos_hoodie.webp")}
              alt="Modelo con el hoodie de la promoción 2027"
              fetchPriority="high"
            />
            <figcaption>Hoodie</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
