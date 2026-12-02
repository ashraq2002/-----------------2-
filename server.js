import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./backend/db.js";
import authRoutes from "./backend/routes/auth.js";
import officeRoutes from "./backend/routes/offices.js";
import propertyRoutes from "./backend/routes/properties.js";
import inquiryRoutes from "./backend/routes/inquiries.js";
import adminRoutes from "./backend/routes/admin.js";
import uploadRoutes from "./backend/routes/upload.js";

async function startServer() {
  const app = express();
  const PORT = 4000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      service: "Amlak Herat Backend API",
      timestamp: new Date().toISOString(),
      database: db.getStatus()
    });
  });

  // Database status and reconnection endpoints
  app.get("/api/db/status", (req, res) => {
    res.json(db.getStatus());
  });

  app.post("/api/db/connect", async (req, res) => {
    const { uri } = req.body;
    await db.initMongo(uri);
    res.json(db.getStatus());
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/offices", officeRoutes);
  app.use("/api/properties", propertyRoutes);
  app.use("/api/inquiries", inquiryRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/upload", uploadRoutes);

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`[Amlak Herat] Server running on:${PORT}`);
    console.log(`[Amlak Herat] Storage mode: ${db.storageMode} (MongoDB online: ${db.isMongoOnline})`);
  });
}

startServer();
