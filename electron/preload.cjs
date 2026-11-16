const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("desktopBridge", {
  saveBackup: (payload) => ipcRenderer.invoke("backup:save", payload),
  openBackup: () => ipcRenderer.invoke("backup:open")
});
