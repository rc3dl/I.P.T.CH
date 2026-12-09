import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const statePath = path.join(root, "docs", "gestion", "ESTADO-TRABAJO.md");

let state;
try {
  state = await readFile(statePath, "utf8");
} catch {
  state = "No existe docs/gestion/ESTADO-TRABAJO.md. Ejecuta /auditoria-inicial y crea el resumen de continuidad después de comprobar el repositorio.";
}

process.stdout.write(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: "SessionStart",
    additionalContext: [
      "Estado operativo de I.P.T.CH cargado desde docs/gestion/ESTADO-TRABAJO.md.",
      "Contrasta siempre este resumen con Git y los archivos reales antes de actuar.",
      "",
      state
    ].join("\n")
  }
}));