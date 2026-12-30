import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  publicDir: isSsrBuild ? false : "public",
  plugins: [react()],
  build: { outDir: "build" },
  server: { fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/archive/**"] } }
}));
