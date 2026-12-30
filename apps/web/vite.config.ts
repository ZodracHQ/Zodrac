import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const server = { target: "http://localhost:3000", changeOrigin: false };

export default defineConfig({
  plugins: [react()],
  // During development the pages come from here, and the data from the server.
  // Start the server with ZODRAC_URL=http://localhost:5173 to match.
  server: { port: 5173, strictPort: true, proxy: { "/v1": server, "/auth": server, "/about": server } },
});
