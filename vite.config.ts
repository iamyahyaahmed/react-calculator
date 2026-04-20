import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, transformWithEsbuild } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "calculator-jsx-in-js",
      async transform(code, id) {
        if (!id.includes("/calculator/react-calculator/src/") || !id.endsWith(".js")) {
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
      ignored: ["**/calculator/**"],
    },
  },
});
