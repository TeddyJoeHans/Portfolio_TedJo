import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  base: "/Portfolio_TedJo/",
  server: {
    watch: {
      usePolling: true,
    },
  },
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
