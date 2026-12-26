import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

const yol = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Üç sayfa aynı adreslerde kalır: /, /gizlilik.html, /404.html.
// Derlenen JS/CSS /static altına gider; /assets sitenin kendi görselleri (public/assets) için.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": yol("./src") } },
  build: {
    assetsDir: "static",
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        main: yol("./index.html"),
        gizlilik: yol("./gizlilik.html"),
        "404": yol("./404.html"),
      },
    },
  },
});
