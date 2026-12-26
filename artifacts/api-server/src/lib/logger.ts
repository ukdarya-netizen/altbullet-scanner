import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

// Owner 2026-12-21: the recorder child process's own log lines never reached the production logs — in the child every
// line goes to the bot process over IPC and the bot writes it to its stdout (falls back to stdout without IPC).
const recorderChild =
  isProduction &&
  process.env.CAB_RECORDER_CHILD === "1" &&
  typeof process.send === "function";
const ipcDestination = {
  write(line: string): void {
    try {
      if (process.connected) {
        process.send!({ t: "log", line });
        return;
      }
    } catch {
      /* parent gone */
    }
    process.stdout.write(line);
  },
};

export const logger = pino(
  {
    level: process.env.LOG_LEVEL ?? "info",
    redact: [
      "req.headers.authorization",
      "req.headers.cookie",
      "res.headers['set-cookie']",
    ],
    ...(isProduction
      ? {}
      : {
          transport: {
            target: "pino-pretty",
            options: { colorize: true },
          },
        }),
  },
  recorderChild ? ipcDestination : undefined,
);
