import { resolve } from "node:path";
import { cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = fileURLToPath(new URL(".", import.meta.url));

function preserveOriginalAssets() {
  return {
    name: "preserve-original-iptch-assets",
    apply: "build" as const,
    async closeBundle() {
      await cp(resolve(root, "assets"), resolve(root, "dist/assets"), { recursive: true, force: true, filter: (source) => !["/modelos_varsity.png", "/modelos_polo.png", "/modelos_hoodie.png"].some((suffix) => source.endsWith(suffix)) });
      await cp(resolve(root, ".nojekyll"), resolve(root, "dist/.nojekyll"));
    }
  };
}

export default defineConfig({
  base: "/I.P.T.CH/",
  plugins: [react(), tailwindcss(), preserveOriginalAssets()],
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
  }
});