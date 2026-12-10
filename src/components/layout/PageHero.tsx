import { ArrowRight } from "lucide-react";
import type { PageHeroConfig } from "../../data/pageHeroes";
import { ImagePlaceholder } from "../ui/ImagePlaceholder";

export function PageHero({ config }: { config: PageHeroConfig }) {
  const { kicker, title, emphasis, lead, cta, image, pendingImage } = config;
  return (
    <section
      className="page-hero"
      aria-labelledby="page-hero-title"
      data-image-status={image ? image.status : "pending"}
    >
      <div className="page-hero__media">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            decoding="async"
            fetchPriority="high"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        ) : (
          <ImagePlaceholder description={pendingImage ?? "Imagen principal de la página"} />
        )}
      </div>
      <div className="page-hero__veil" aria-hidden="true" />
      <div className="page-hero__inner">
        <p className="page-hero__kicker">{kicker}</p>
        <h1 className="page-hero__title" id="page-hero-title">
          {title}{" "}
          {emphasis ? <em>{emphasis}</em> : null}
        </h1>
        <p className="page-hero__lead">{lead}</p>
        {cta ? (
          <a className="ip-button" href={cta.href}>
            {cta.label}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </section>
  );
}
