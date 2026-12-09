> **ARCHIVO HISTÓRICO · NO USAR COMO INSTRUCCIÓN ACTIVA.**
> Esta nota conserva el propósito y los mecanismos de la guía anterior de Claude Code. Esa guía se retiró del punto de entrada al migrar a Claude Web. Los mecanismos mencionados abajo no deben ejecutarse desde Claude Web. La autoridad vigente es [CLAUDE-WEB.md](../../../CLAUDE-WEB.md).

# Sistema operativo anterior de Claude Code
## I.P.T.CH · Promoción 2027

La guía anterior definía a Claude Code como agente autónomo para evolucionar la web editorial de Promoción 2027. Establecía la colección propia como protagonista, Comunidad independiente (12° fijo y grupo/sección libre), Parches como galería separada y la retirada de «Personalizar tu Varsity». También prohibía ecommerce e inventar hechos institucionales, muestras, acuerdos o aprobaciones.

## Mecanismos que pertenecían a Claude Code

- `CLAUDE.md` como punto de entrada operativo.
- `.claude/README.md` y `.claude/rules/` como reglas modulares con activación por rutas.
- `.claude/settings.json` con permisos de Bash y PowerShell.
- Hooks `SessionStart` y `PreToolUse`, ejecutados mediante Node.
- Skills locales `/auditoria-inicial` y `/cierre-sesion`.
- Definiciones de agentes/subagentes para revisiones de arquitectura, accesibilidad y rendimiento.
- Comprobaciones con terminal local, `git`, comandos npm y Playwright.

Estos mecanismos se retiraron del flujo activo porque Claude Web no debe asumir que dispone de esas capacidades. Su utilidad conceptual se trasladó a procedimientos y reglas Markdown manuales; eso no instala ni reproduce hooks, agentes, Skills o permisos.

## Principios de producto y diseño preservados

La implementación existente se consideraba una base que podía reconstruirse. Las fotografías finales no debían bloquear la evolución y podían usarse placeholders documentados. La paleta verde bosque/dorado/oro antiguo/marfil/crema pasó a ser preferencia opcional, no requisito. Las decisiones de producto siguen vigentes según [CLAUDE-WEB.md](../../../CLAUDE-WEB.md).
