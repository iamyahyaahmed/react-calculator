import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, transformWithEsbuild } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "calculator-jsx-in-js",
      async transform(code, id) {
        if (!id.includes("/calculator/src/") || !id.endsWith(".js")) {
          return null;
        }
        return transformWithEsbuild(code, id, { loader: "jsx", jsx: "automatic" });
      },
    },
    tailwindcss(),
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    watch: {
      // Keep fork source hot-reloadable while avoiding huge watcher load.
      ignored: ["**/calculator/node_modules/**", "**/calculator/build/**", "**/calculator/.git/**"],
    },
  },
});
