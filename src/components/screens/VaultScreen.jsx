// ============================================================================
// VAULT SCREEN — lector de las notas del proyecto ("cerebro" para Obsidian).
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Los archivos viven en src/vault/*.md y se cargan como texto con `?raw`.
// Son los mismos que puedes copiar a Obsidian: la app solo los muestra bonitos.
// ============================================================================

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import PageShell from "@/components/game/PageShell";
import { Panel, Chip, PixelButton } from "@/components/game/PixelUI";
import { cn } from "@/lib/utils";

import intro from "@/vault/00-Inicio.md?raw";
import arquit from "@/vault/01-Arquitectura.md?raw";
import motor from "@/vault/02-Motor.md?raw";
import contenido from "@/vault/03-Contenido.md?raw";
import estilo from "@/vault/04-Estilo-pixel.md?raw";
import roadmap from "@/vault/05-Roadmap.md?raw";

const NOTES = [
  { id: "00", title: "Inicio", file: "00-Inicio.md", body: intro, icon: "◈" },
  { id: "01", title: "Arquitectura", file: "01-Arquitectura.md", body: arquit, icon: "▤" },
  { id: "02", title: "Motor", file: "02-Motor.md", body: motor, icon: "⚙" },
  { id: "03", title: "Contenido", file: "03-Contenido.md", body: contenido, icon: "✦" },
  { id: "04", title: "Estilo pixel", file: "04-Estilo-pixel.md", body: estilo, icon: "◫" },
  { id: "05", title: "Roadmap", file: "05-Roadmap.md", body: roadmap, icon: "➤" },
];

const MD = {
  h1: (p) => <h2 className="title-pixel mb-3 mt-2 text-[0.85rem] text-gold" {...p} />,
  h2: (p) => <h3 className="mb-2 mt-6 font-heading text-[0.58rem] uppercase tracking-wider text-ink" {...p} />,
  h3: (p) => <h4 className="mb-1 mt-4 font-heading text-[0.5rem] uppercase tracking-wider text-gold/80" {...p} />,
  p: (p) => <p className="mb-3 font-body text-[0.92rem] leading-relaxed text-ink/80" {...p} />,
  ul: (p) => <ul className="mb-3 list-disc space-y-1 pl-5 font-body text-[0.92rem] text-ink/80" {...p} />,
  ol: (p) => <ol className="mb-3 list-decimal space-y-1 pl-5 font-body text-[0.92rem] text-ink/80" {...p} />,
  strong: (p) => <strong className="text-gold" {...p} />,
  a: (p) => <a className="text-cyan-300 underline decoration-dotted" {...p} />,
  code: (p) => (
    <code className="border border-[#3d3468] bg-[#0b0819] px-1 py-0.5 font-mono text-[0.72rem] text-emerald-300" {...p} />
  ),
  pre: (p) => (
    <pre className="mb-3 overflow-x-auto border-2 border-[#3d3468] bg-[#0b0819] p-3 font-mono text-[0.7rem] leading-relaxed text-ink/90" {...p} />
  ),
  table: (p) => <table className="mb-3 w-full border-collapse font-body text-[0.85rem]" {...p} />,
  th: (p) => <th className="border-b-2 border-[#3d3468] pb-1 text-left font-heading text-[0.42rem] uppercase text-dim" {...p} />,
  td: (p) => <td className="border-b border-[#241d44] py-1.5 text-ink/80" {...p} />,
};

export default function VaultScreen() {
  const [active, setActive] = useState(NOTES[0].id);
  const [copied, setCopied] = useState(false);
  const note = NOTES.find((n) => n.id === active) || NOTES[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(note.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageShell
      title="Cerebro del proyecto"
      subtitle="Seis notas listas para abrir como bóveda de Obsidian. Explican cómo está hecho el juego, sus reglas y su estilo."
      actions={<Chip>{NOTES.length} notas</Chip>}
    >
      <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)]">
        <div className="space-y-2">
          <Panel className="p-2">
            {NOTES.map((n) => (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className={cn(
                  "mb-1 flex w-full items-center gap-2 border-2 px-2.5 py-2 text-left transition-colors",
                  active === n.id
                    ? "border-gold/60 bg-gold/10 text-gold"
                    : "border-transparent text-dim hover:border-[#4a3f7d] hover:text-ink"
                )}
              >
                <span className="w-4 text-center text-xs">{n.icon}</span>
                <span className="font-heading text-[0.44rem] uppercase leading-relaxed">{n.title}</span>
              </button>
            ))}
          </Panel>

          <Panel className="p-3">
            <div className="label-pixel text-[0.4rem]">Cómo usarlo</div>
            <p className="mt-2 font-body text-[0.8rem] leading-snug text-dim">
              Copia la carpeta <b className="text-ink">src/vault</b> y ábrela en Obsidian como bóveda.
              Los enlaces entre notas se convierten en el grafo.
            </p>
            <div className="mt-3 flex flex-col gap-1.5">
              <PixelButton size="sm" onClick={copy}>
                {copied ? "✓ Copiado" : "Copiar nota"}
              </PixelButton>
              <span className="chip justify-center">{note.file}</span>
            </div>
          </Panel>
        </div>

        <Panel className="max-h-[70vh] overflow-y-auto p-5">
          <ReactMarkdown components={MD}>{note.body}</ReactMarkdown>
        </Panel>
      </div>
    </PageShell>
  );
}