import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// Absolute path to the naomi-fashion-hub app inside the monorepo
const appDir = path.resolve(import.meta.dirname, "artifacts/naomi-fashion-hub");

export default defineConfig({
  // Vite root = where index.html lives
  root: appDir,
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(appDir, "src"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    // Output to repo-root/dist so Render finds it at ./dist
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          motion: ["framer-motion"],
          ui: ["lucide-react", "wouter", "zustand"],
        },
      },
    },
  },
});
