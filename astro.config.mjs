// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: "https://vents.paulvogt.xyz",
  trailingSlash: "never",
  build: {
    format: "file",
  },
});
