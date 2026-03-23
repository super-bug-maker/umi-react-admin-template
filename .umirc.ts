import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "index" },
    { path: "/docs", component: "docs" },
    { path: "/docs/settings", component: "settings" },
    { path: "/login", component: "Login" },
  ],
  tailwindcss: {},
  plugins: ['@umijs/plugins/dist/tailwindcss'],
  esbuildMinifyIIFE: true,
  npmClient: 'pnpm',
});
