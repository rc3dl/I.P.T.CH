# Guardado y copias portables

El progreso y las preferencias se guardan localmente. No existe una cuenta ni un
servicio remoto.

| Clave | Contenido | Módulo |
| --- | --- | --- |
| serpiente_evolucion_v2 | Monedas, árbol, equipo, récords y bitácora | src/game/save.js |
| serpiente_evolucion_settings_v1 | Controles y preferencias | src/game/settings.js |

sanitize() reconstruye el perfil con ids y límites conocidos. sanitizeSettings()
normaliza preferencias. Ambos saneadores se reutilizan al importar.

src/game/backup.js define el contenedor JSON: identificador y versión de formato,
versión de guardado, fecha, perfil y preferencias. Ajustes → Datos permite
exportar e importar. Windows usa diálogos de Electron; Android usa Filesystem y
Share de Capacitor; navegador usa descarga y selector de archivos.

La importación valida el formato y la compatibilidad antes de actualizar los
stores React. Para cambiar de dispositivo: exporta JSON en el equipo de origen,
transfiere el archivo y luego impórtalo en el equipo destino. El almacenamiento
local no se sincroniza automáticamente.
