import app from "./app.js";
import path from "path";
import { createServer as createViteServer } from "vite";
import { connectDB, getIsMongoConnected } from "./config/db.js";

const PORT = 3000;

async function bootstrap() {
  // Connect to Database
  await connectDB();

  // Integrated Vite + Static assets serving
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Starting development mode with integrated Vite server...");
    const vite = await createViteServer({
      configFile: path.join(process.cwd(), "frontend/vite.config.ts"),
      root: path.join(process.cwd(), "frontend"),
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("📦 Starting production mode (serving optimized static workspace)...");
    const distPath = path.join(process.cwd(), "frontend/dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌐 Server running at http://localhost:${PORT}`);
    console.log(`📡 DB Status: ${getIsMongoConnected() ? "Online" : "Offline"}`);
  });
}

// Make sure express is imported in production static handler fallback
import express from "express";

bootstrap().catch((error) => {
  console.error("Critical error bootstrapping backend server:", error);
  process.exit(1);
});
