import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import cheeseRoutes from "./routes/cheese.routes.js";
import boardRoutes from "./routes/board.routes.js";
import orderRoutes from "./routes/order.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { notFound, errorHandler } from "./middleware/error.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

// Render (y la mayoría de PaaS) terminan TLS en un proxy delante de la app.
// Sin esto, express-rate-limit no puede leer la IP real del cliente.
app.set("trust proxy", 1);

const localOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
];
const allowedOrigins = new Set([env.clientUrl, ...env.clientUrls, ...localOrigins]);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;

  // Dominios de preview de Vercel (*.vercel.app)
  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol === "https:" && hostname.endsWith(".vercel.app")) return true;
  } catch {
    return false;
  }

  return false;
}

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) return callback(null, true);
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
if (env.nodeEnv !== "test") app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Mundo del Queso API", time: new Date() });
});

app.use("/api/auth", authRoutes);
app.use("/api/cheeses", cheeseRoutes);
app.use("/api/boards", boardRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// Servir el build de React en producción (npm run build dentro de client)
const clientDist = path.resolve(__dirname, "../../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api")) {
      return res.sendFile(path.join(clientDist, "index.html"));
    }
    next();
  });
}

app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDB();
  app.listen(env.port, "0.0.0.0", () => {
    console.log(`API del Mundo del Queso escuchando en el puerto ${env.port}`);
  });
}

start();
