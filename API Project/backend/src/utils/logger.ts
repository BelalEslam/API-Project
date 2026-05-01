/**
 * Simple structured logger.
 * Outputs formatted JSON to stdout with a timestamp and severity level.
 */

type LogLevel = "INFO" | "WARN" | "ERROR";

function log(level: LogLevel, message: string, data?: unknown): void {
  const entry = {
    level,
    time: new Date().toISOString(),
    message,
    ...(data !== undefined ? { data } : {}),
  };
  console.log(JSON.stringify(entry, null, 2));
}

export const logger = {
  info: (message: string, data?: unknown) => log("INFO", message, data),
  warn: (message: string, data?: unknown) => log("WARN", message, data),
  error: (message: string, data?: unknown) => log("ERROR", message, data),
};
