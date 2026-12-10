import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { assetUrl } from "../../data/products";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

const copyStack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } }
};

const copyRise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: easeOut } }
};

const frameStack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.18 } }
};

const frameRise: Variants = {
  hidden: { y: 36 },
  show: { y: 0, transition: { duration: 0.95, ease: easeOut } }
};

const imageOpen: Variants = {
  hidden: { clipPath: "inset(16% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.95, ease: easeOut } }
};

export function HeroSection() {
  const reduced = useReducedMotion();
  const initial = reduced ? false : "hidden";

  return (
    <section
      className="home-hero"
      id="inicio"
      aria-labelledby="home-hero-title"
      data-motion={reduced ? "reduced" : "full"}
    >
      <div className="home-hero-inner">
        <motion.div className="home-hero-copy" variants={copyStack} initial={initial} animate="show">
          <motion.p className="home-hero-eyebrow" variants={copyRise}>Promoción 2027</motion.p>
          <motion.h1 className="home-hero-title" id="home-hero-title" variants={copyRise}>
            Más que
            <br />
            una generación.
            <em>Una identidad.</em>
          </motion.h1>
          <motion.p className="home-hero-tagline" variants={copyRise}>Diseño. Calidad. Legado.</motion.p>
          <motion.div className="home-hero-actions" variants={copyRise}>
            <a className="home-hero-button" href="coleccion.html">
              Explorar Colección <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="home-hero-button home-hero-button--outline" href="materiales.html">
              Conocer Materiales
            </a>
          </motion.div>
          <motion.a className="home-discover" href="#home-highlights" variants={copyRise}>
            <span className="home-discover-mark" aria-hidden="true" />
            Descubre más <ArrowDown size={16} aria-hidden="true" />
          </motion.a>
        </motion.div>

        <motion.div
          className="home-hero-models"
          aria-label="Colección de prendas de la promoción 2027"
          variants={frameStack}
          initial={initial}
          animate="show"
        >
          <motion.figure className="home-model home-model--polo" variants={frameRise}>
            <motion.img
              src={assetUrl("modelos_polo.webp")}
              alt="Modelo con el polo verde de la promoción 2027"
              decoding="async"
              variants={imageOpen}
            />
            <figcaption>Polo</figcaption>
          </motion.figure>
          <motion.figure className="home-model home-model--varsity" variants={frameRise}>
            <motion.img
              src={assetUrl("modelos_varsity.webp")}
              alt="Modelo con la chaqueta Varsity de la promoción 2027"
              decoding="async"
              fetchPriority="high"
              variants={imageOpen}
            />
            <figcaption>Varsity</figcaption>
          </motion.figure>
          <motion.figure className="home-model home-model--hoodie" variants={frameRise}>
            <motion.img
              src={assetUrl("modelos_hoodie.webp")}
              alt="Modelo con el hoodie de la promoción 2027"
              decoding="async"
              variants={imageOpen}
            />
            <figcaption>Hoodie</figcaption>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
}
