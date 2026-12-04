import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O repositório frutuosolucas19.github.io é publicado na raiz do domínio, então base = "/"
export default defineConfig({
  plugins: [react()],
  base: "/",
});
