import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { requireDashboardAccess } from "./middleware/dashboardAccess.js";
import {
  bruteForceGuard,
  securityAuditMiddleware,
} from "./lib/security-monitor.js";
import tradingPositionSyncRouter from "./routes/trading-position-sync.js";
import tradingStrategyReportRouter from "./routes/trading-strategy-report.js";
import { tradingCommandAcksRouter } from "./routes/trading-commands.js";

const app: Express = express();

// Disable ETag — prevents 304 Not Modified caching of API responses in the dashboard
app.set("etag", false);

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
// Owner 2026-11-30: every rejected request (401/403) is recorded for the Bot Health security block.
app.use(securityAuditMiddleware);
// The receiver has no dashboard session. Keep this narrowly authenticated
// machine route ahead of the browser CORS and dashboard middleware.
app.use("/api/trading/position-sync", tradingPositionSyncRouter);
app.use("/api/trading/strategy-report", tradingStrategyReportRouter);
app.use("/api/trading/command-acks", tradingCommandAcksRouter);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Owner 2026-11-30: brute-force protection — 5 wrong tries / 15 min per IP (10 per account, 10 PIN tries globally).
app.use("/api/auth/login", bruteForceGuard("login"));
app.use("/api/admin/verify-pin", bruteForceGuard("pin"));

// Force no-cache on all API responses so the dashboard always gets fresh data
app.use("/api", (_, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use("/api", requireDashboardAccess);
app.use("/api", router);

export default app;
