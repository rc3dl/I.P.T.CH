// Gestión de datos locales y copias portables entre Windows y Android.
import { useEffect, useRef, useState } from "react";
import { SAVE_KEY } from "@/game/config";
import { SETTINGS_KEY, storageFootprint } from "@/game/settings";
import { createBackup, parseBackup } from "@/game/backup";
import { useGame } from "@/lib/game-store";
import { useSettings } from "@/lib/settings-store";
import { fmt } from "@/game/format";

function fileName() { return "snake-evolution-" + new Date().toISOString().slice(0, 10) + ".json"; }
function download(text, name) {
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = name;
  document.body.appendChild(link); link.click(); link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DataSection() {
  const { profile, reset, commit } = useGame();
  const { settings, update, reset: resetSettings } = useSettings();
  const [footprint, setFootprint] = useState({ profile: 0, settings: 0 });
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef(null);
  const refreshFootprint = () => setFootprint(storageFootprint());
  useEffect(() => { refreshFootprint(); }, []);

  const wipe = () => {
    reset(); setConfirming(false); setMessage("El progreso local se ha borrado."); refreshFootprint();
  };
  const restore = (text) => {
    const data = parseBackup(text);
    commit(data.profile); update(data.settings);
    setConfirming(false);
    setMessage("Copia restaurada correctamente. Se recuperaron el progreso y los ajustes.");
    refreshFootprint();
  };
  const exportBackup = async () => {
    setBusy(true); setMessage("");
    try {
      const text = JSON.stringify(createBackup(profile, settings), null, 2);
      const name = fileName();
      if (window.desktopBridge && window.desktopBridge.saveBackup) {
        const result = await window.desktopBridge.saveBackup({ text, fileName: name });
        if (!result.canceled) setMessage("Copia guardada en: " + result.filePath);
        return;
      }
      const { Capacitor } = await import("@capacitor/core");
      if (Capacitor.isNativePlatform()) {
        const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([
          import("@capacitor/filesystem"), import("@capacitor/share")
        ]);
        const file = await Filesystem.writeFile({
          path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8
        });
        await Share.share({
          title: "Copia de Snake Evolution",
          text: "Guarda este archivo para transferir tu progreso a otro dispositivo.",
          files: [file.uri], dialogTitle: "Guardar copia de seguridad"
        });
        setMessage("Copia preparada. Guárdala desde el menú de compartir.");
        return;
      }
      download(text, name);
      setMessage("Copia descargada. Conserva el archivo JSON fuera de la aplicación.");
    } catch (error) {
      setMessage("No se pudo exportar la copia: " + (error?.message || "error desconocido"));
    } finally {
      setBusy(false); refreshFootprint();
    }
  };
  const openImport = async () => {
    setMessage("");
    try {
      if (window.desktopBridge && window.desktopBridge.openBackup) {
        const result = await window.desktopBridge.openBackup();
        if (!result.canceled) restore(result.text);
        return;
      }
      fileInput.current?.click();
    } catch (error) {
      setMessage("No se pudo abrir la copia: " + (error?.message || "error desconocido"));
    }
  };
  const onFileSelected = async (event) => {
    const file = event.target.files?.[0]; event.target.value = "";
    if (!file) return;
    setBusy(true); setMessage("");
    try {
      if (file.size > 5000000) throw new Error("El archivo supera el tamaño permitido.");
      restore(await file.text());
    } catch (error) {
      setMessage("No se pudo importar la copia: " + (error?.message || "error desconocido"));
    } finally {
      setBusy(false); refreshFootprint();
    }
  };

  return (
    <div className="space-y-3">
      <p className="font-body text-[0.85rem] leading-relaxed text-dim">
        Tu progreso y tus ajustes se guardan <b className="text-ink">localmente en este dispositivo</b>.
        No necesitas iniciar sesión ni conectarte a un servidor. Para cambiar de equipo, exporta una
        copia JSON e impórtala en el otro dispositivo.
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="panel-flat px-3 py-2"><div className="label-pixel text-[0.4rem]">Monedas</div><div className="font-heading text-[0.6rem] text-gold">{fmt(profile.coins)} ◈</div></div>
        <div className="panel-flat px-3 py-2"><div className="label-pixel text-[0.4rem]">Partidas</div><div className="font-heading text-[0.6rem] text-ink">{profile.runs || 0}</div></div>
        <div className="panel-flat px-3 py-2"><div className="label-pixel text-[0.4rem]">Espacio usado</div><div className="font-heading text-[0.6rem] text-ink">{Math.max(1, Math.round((footprint.profile + footprint.settings) / 1024))} KB</div></div>
      </div>
      <p className="font-body text-[0.74rem] leading-snug text-dim/70">
        Claves locales: <span className="text-dim">{SAVE_KEY}</span> (progreso) y{" "}
        <span className="text-dim">{SETTINGS_KEY}</span> (ajustes).
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={exportBackup} disabled={busy} className="pbtn pbtn-sm">{busy ? "Preparando..." : "Exportar copia JSON"}</button>
        <button type="button" onClick={openImport} disabled={busy} className="pbtn pbtn-ghost pbtn-sm">Importar copia JSON</button>
        <input ref={fileInput} type="file" accept=".json,application/json" className="hidden" onChange={onFileSelected} />
      </div>
      {message ? <p role="status" aria-live="polite" className="font-body text-[0.78rem] leading-snug text-dim">{message}</p> : null}
      {confirming ? (
        <div className="panel panel-gold p-3">
          <p className="font-body text-[0.85rem] leading-snug text-ink">Se borrarán <b>monedas, árbol, reliquias, amuletos, consumibles, récords y bitácora</b>. Esta acción no se puede deshacer.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={wipe} className="pbtn pbtn-danger pbtn-sm">Sí, borrar todo</button>
            <button type="button" onClick={() => setConfirming(false)} className="pbtn pbtn-ghost pbtn-sm">Cancelar</button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setConfirming(true)} className="pbtn pbtn-danger pbtn-sm">Borrar progreso</button>
          <button type="button" onClick={resetSettings} className="pbtn pbtn-ghost pbtn-sm">Restablecer ajustes</button>
        </div>
      )}
    </div>
  );
}
