const path = require("node:path");
const fs = require("node:fs/promises");
const { app, BrowserWindow, dialog, ipcMain, shell } = require("electron");

const devUrl = process.env.VITE_DEV_SERVER_URL;
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 900, minWidth: 900, minHeight: 640,
    backgroundColor: "#07050f", autoHideMenuBar: true, show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true, nodeIntegration: false, sandbox: true
    }
  });
  win.once("ready-to-show", () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) shell.openExternal(url);
    return { action: "deny" };
  });
  if (devUrl) {
    win.loadURL(devUrl).catch((error) => console.error("No se pudo abrir Vite:", error));
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html")).catch((error) => {
      console.error("No se encontró dist. Ejecuta npm run build.", error);
    });
  }
}
ipcMain.handle("backup:save", async (_event, payload = {}) => {
  if (typeof payload.text !== "string" || payload.text.length > 5000000) {
    throw new Error("La copia no es válida o es demasiado grande.");
  }
  const result = await dialog.showSaveDialog({
    title: "Guardar copia de Snake Evolution",
    defaultPath: payload.fileName || "snake-evolution-backup.json",
    filters: [{ name: "Copia de seguridad JSON", extensions: ["json"] }]
  });
  if (result.canceled || !result.filePath) return { canceled: true };
  await fs.writeFile(result.filePath, payload.text, "utf8");
  return { canceled: false, filePath: result.filePath };
});
ipcMain.handle("backup:open", async () => {
  const result = await dialog.showOpenDialog({
    title: "Importar copia de Snake Evolution", properties: ["openFile"],
    filters: [{ name: "Copia de seguridad JSON", extensions: ["json"] }]
  });
  if (result.canceled || !result.filePaths[0]) return { canceled: true };
  const text = await fs.readFile(result.filePaths[0], "utf8");
  if (text.length > 5000000) throw new Error("El archivo supera el tamaño permitido.");
  return { canceled: false, text };
});
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
