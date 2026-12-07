import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "/I.P.T.CH/",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        gallery: resolve(root, "galerias.html")
      },
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["motion"],
          animation: ["gsap", "@gsap/react"],
          ui: ["zustand", "embla-carousel-react", "lucide-react"]
        }
      }
    }
  },
  test: {
    environment: "jsdom"
  }
});