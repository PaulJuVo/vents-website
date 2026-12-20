// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: "https://vents.paulvogt.xyz",
  trailingSlash: "never",
  // keeps the spaces between text and links that are on separate lines
  compressHTML: true,
  build: {
    format: "file",
  },
});
