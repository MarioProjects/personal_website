import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import UnoCSS from "@unocss/astro";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://maparla.es/",
  // Astro 7's HTML compression drops the space in "text\n  <b>", gluing words together.
  compressHTML: false,
  integrations: [sitemap(), UnoCSS({ injectReset: true }), icon()],
});
