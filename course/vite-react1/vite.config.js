import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
     vue(),
  ],
});
// https://vite.dev/config/

