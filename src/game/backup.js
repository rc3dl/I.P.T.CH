// Formato portable para transferir el perfil y las preferencias entre dispositivos.
import { SAVE_VERSION } from "./config";
import { sanitize } from "./save";
import { sanitizeSettings } from "./settings";
import { GAME_VERSION } from "@/config/version";

export const BACKUP_FORMAT = "snake-evolution-backup";
export const BACKUP_VERSION = 1;

export function createBackup(profile, settings) {
  return {
    format: BACKUP_FORMAT, backupVersion: BACKUP_VERSION,
    game: GAME_VERSION.name, gameVersion: GAME_VERSION.version,
    saveVersion: SAVE_VERSION, createdAt: new Date().toISOString(),
    profile: sanitize(profile), settings: sanitizeSettings(settings),
  };
}

export function parseBackup(text) {
  if (typeof text !== "string" || text.length > 5000000) {
    throw new Error("El archivo está vacío o supera el tamaño permitido.");
  }
  let data;
  try { data = JSON.parse(text); }
  catch { throw new Error("El archivo no contiene JSON válido."); }

  if (!data || data.format !== BACKUP_FORMAT) throw new Error("Este archivo no es una copia de Snake Evolution.");
  if (!Number.isInteger(data.backupVersion) || data.backupVersion > BACKUP_VERSION) {
    throw new Error("La copia fue creada por una versión más reciente del formato.");
  }
  if (!data.profile || typeof data.profile !== "object" || !data.settings || typeof data.settings !== "object") {
    throw new Error("La copia está incompleta: faltan el progreso o los ajustes.");
  }
  if (Number(data.saveVersion || 0) > SAVE_VERSION) {
    throw new Error("La copia usa una versión de guardado más reciente. Actualiza el juego antes de importarla.");
  }
  return {
    profile: sanitize(data.profile),
    settings: sanitizeSettings(data.settings),
    createdAt: typeof data.createdAt === "string" ? data.createdAt : null,
  };
}
