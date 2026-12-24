import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { n0ctane, n0ctaneAstro } from "@n0ctanedev/starlight-n0ct";
import n0ctConfig from "./n0ct.config.mjs";

export default defineConfig({
  site: "https://n0ctanedev.github.io",
  base: "/",
  output: "static",
  trailingSlash: "always",
  integrations: [
    ...n0ctaneAstro(n0ctConfig),
    react(),
    starlight(n0ctane(n0ctConfig)),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
