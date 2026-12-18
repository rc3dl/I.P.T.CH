import type { ReactNode } from "react";

interface PageHeadProps {
  title: ReactNode;
  intro?: ReactNode;
  crumb?: { href: string; label: string };
  theme?: "melton" | "sleeve" | "melton-deep" | "sleeve-deep";
  children?: ReactNode;
}

/** Cabecera tipográfica de las páginas interiores. Sin imagen: el título manda. */
export function PageHead({ title, intro, crumb, theme = "melton", children }: PageHeadProps) {
  return (
    <section className={`page-head theme-${theme}`}>
      <div className="wrap">
        {crumb && (
          <p className="page-head__crumb">
            <a href={crumb.href}>{crumb.label}</a>
          </p>
        )}
        <div className="page-head__grid">
          <h1 className="page-head__title">{title}</h1>
          {intro && <div className="page-head__intro">{intro}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
