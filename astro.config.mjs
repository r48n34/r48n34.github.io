import sitemap from "@astrojs/sitemap"
import { defineConfig } from "astro/config"

// https://astro.build/config
export default defineConfig({
  site: "https://r48n34.github.io/",
  base: "/",
  trailingSlash: "always",
  compressHTML: true,
  integrations: [sitemap()],
})
