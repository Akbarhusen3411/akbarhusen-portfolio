import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://akbarhusen-portfolio.pages.dev",
  build: { format: "file" },
  // Keep scripts in files, never inline: public/_headers only allows scripts and styles from files.
  // cssTarget keeps the -webkit- prefix that the glass menu needs on iPhones before iOS 18.
  vite: { build: { assetsInlineLimit: 0, cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4"] } },
  devToolbar: { enabled: false },
});
