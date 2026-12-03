// @ts-check
import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"

export default defineConfig({
  site: "https://tateren.github.io",
  // 記事の URL は Gatsby 版と同じ /<slug>/ にする
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      // Gatsby 版のサイトマップと同じ値にする
      changefreq: "daily",
      priority: 0.7,
    }),
  ],
  markdown: {
    // Gatsby 版は smartypants を使っていなかったので、' や ... をそのまま出す
    smartypants: false,
    shikiConfig: {
      theme: "one-dark-pro",
    },
  },
})
