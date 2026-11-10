// ============================================================================
// PAGE SHELL — cabecera común de las pantallas internas del campamento.
// ============================================================================

export default function PageShell({ title, subtitle, actions, children }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="label-pixel text-[0.42rem]">Campamento</div>
          <h1 className="title-pixel mt-2 text-[0.9rem] text-gold sm:text-[1rem]">{title}</h1>
          {subtitle ? (
            <p className="mt-2 max-w-xl font-body text-[0.88rem] leading-relaxed text-dim">{subtitle}</p>
          ) : null}
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}