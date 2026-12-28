import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

// script.js is a normal script (not a module), so Vite does not copy it by itself.
// This small step puts script.js into the dist folder.
const copyScript = {
  name: "copy-script",
  apply: "build",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "script.js",
      source: readFileSync("script.js", "utf8"),
    });
  },
};

export default defineConfig({
  base: "./", // use relative paths, so images also work in a sub-folder online
  plugins: [copyScript],
  build: {
    rolldownOptions: {
      // Vite builds only index.html by default, so list all four pages.
      input: ["index.html", "projects.html", "resume.html", "contact.html"],
    },
  },
});
