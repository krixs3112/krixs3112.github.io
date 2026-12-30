import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// GitHub Pages serves docs/ through .github/workflows/deploy.yml
export default defineConfig({ base: "./", plugins: [react()], build: { outDir: "docs", emptyOutDir: true } });
