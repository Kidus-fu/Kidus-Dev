import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

// Allow rawBody capture for Stripe, webhooks, etc.
declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));

app.use(express.urlencoded({ extended: false }));

// Logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  // Global error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  /**
   * DEV MODE
   * ──────────────────────────────────────────
   * If NODE_ENV=development → use Vite dev server
   */
  if (app.get("env") === "development") {
    await setupVite(app, server);
    log("Running in DEVELOPMENT mode with Vite");
  }

  /**
   * PRODUCTION MODE
   * ──────────────────────────────────────────
   * Serve static build files from /public
   */
  else {
    serveStatic(app);
    log("Running in PRODUCTION mode (serving static build)");
  }

  // Port
  const port = parseInt(process.env.PORT || "5000", 10);

  // SAFE cross-platform listen() — Windows compatible
  server.listen(port, "0.0.0.0", () => {
    log(`✔ Server running at http://localhost:${port}`);
  });
})();
