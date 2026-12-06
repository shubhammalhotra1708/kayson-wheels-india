import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: "local-enquiry-api",
      configureServer(server) {
        server.middlewares.use("/api/enquiry", async (req, res) => {
          try {
            const api = await server.ssrLoadModule("/api/enquiry.ts");
            await api.default(req, res);
          } catch {
            res.statusCode = 503;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                error:
                  "We couldn’t send your enquiry. Please email our team directly.",
              }),
            );
          }
        });
      },
    },
  ],
  define: {
    "import.meta.env.VITE_SITE_URL": JSON.stringify(
      new URL(process.env.SITE_URL || "https://kayson-wheels-india.vercel.app")
        .origin,
    ),
    "import.meta.env.VITE_INDEXABLE": JSON.stringify(
      String(
        command === "build" &&
          process.env.VERCEL_ENV !== "preview" &&
          process.env.SITE_INDEXABLE !== "false",
      ),
    ),
  },
}));
