import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const day = process.env.DAY || "1";

const dayEntryPlugin = {
  name: "day-entry",
  transformIndexHtml: {
    order: "pre",
    handler(html) {
      return html
        .replaceAll("%DAY%", day)
        .replaceAll("%DAY_ENTRY%", `/Day ${day}/main.jsx`);
    },
  },
};

export default defineConfig({
  plugins: [react(), dayEntryPlugin],
  server: {
    port: 5173,
    open: true,
  },
});
