# Versionado y changelog

src/config/version.js es la fuente de la versión visible en el juego.
CHANGELOG.md conserva el historial. MAJOR indica incompatibilidad del guardado o
un cambio estructural; MINOR, funcionalidad nueva o adaptación de plataforma;
PATCH, corrección compatible.

Antes de cambiar la versión, revisa save.js y backup.js. Un formato de backup
nuevo no debe aceptar silenciosamente archivos de una versión futura.
