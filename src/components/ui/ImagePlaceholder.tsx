interface ImagePlaceholderProps {
  /** What the missing photograph must show. Rendered as [IMAGEN PENDIENTE: …]. */
  description: string;
  className?: string;
}

/** Keeps the space, proportions and composition of an image that still has to be delivered. */
export function ImagePlaceholder({ description, className }: ImagePlaceholderProps) {
  return (
    <div
      className={className ? "ip-image-pending " + className : "ip-image-pending"}
      role="img"
      aria-label={"Imagen pendiente: " + description}
      data-pending-image="true"
    >
      <span className="ip-image-pending__label">{"[IMAGEN PENDIENTE: " + description + "]"}</span>
    </div>
  );
}
