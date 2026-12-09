import { stdin, stderr } from "node:process";

let raw = "";
for await (const chunk of stdin) raw += chunk;

let event;
try {
  event = JSON.parse(raw);
} catch {
  process.exit(0);
}

const toolName = String(event.tool_name || "");
if (toolName !== "Bash" && toolName !== "PowerShell") process.exit(0);

const command = String(event.tool_input?.command || "");
if (!command) process.exit(0);

const normalized = command.replace(/["']/g, "").replace(/\\/g, "/").toLowerCase();
const blocked = [
  {
    pattern: /\bgit(?:\.exe)?\b[\s\S]{0,160}\bpush\b[\s\S]{0,240}(?:--force(?:-with-lease)?(?:\s|$)|(?:^|\s)-f(?:\s|$))/,
    reason: "Push forzado bloqueado: no se permite reescribir el historial remoto."
  },
  {
    pattern: /\bgit(?:\.exe)?\b[\s\S]{0,160}\breset\b[\s\S]{0,160}--hard(?:\s|$)/,
    reason: "git reset --hard está bloqueado porque puede destruir cambios locales."
  },
  {
    pattern: /\bgit(?:\.exe)?\b[\s\S]{0,160}\bclean\b[\s\S]{0,160}(?:\s-[a-z]*f[a-z]*|\s--force(?:\s|$))/,
    reason: "git clean forzado está bloqueado porque puede borrar archivos sin seguimiento."
  },
  {
    pattern: /\bgit(?:\.exe)?\b[\s\S]{0,160}\b(?:restore\s+(?:--worktree\s+)?\.|checkout\s+--\s*\.)/,
    reason: "Descartar todo el árbol de trabajo está bloqueado para proteger cambios ajenos."
  }
];

const match = blocked.find(rule => rule.pattern.test(normalized));
if (match) {
  stderr.write(match.reason + " Conserva el estado actual y solicita autorización antes de una alternativa destructiva.\n");
  process.exit(2);
}

process.exit(0);