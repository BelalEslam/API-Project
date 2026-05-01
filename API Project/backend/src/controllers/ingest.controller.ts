import { Request, Response } from "express";
import { ApiEvent } from "../../../shared/types/event";
import { logger } from "../utils/logger";

// Required fields on every inbound ApiEvent
const REQUIRED_FIELDS: (keyof ApiEvent)[] = [
  "requestId",
  "timestamp",
  "method",
  "path",
  "headers",
  "query",
  "body",
  "status",
  "latency",
];

/**
 * POST /ingest
 * Receives an ApiEvent from the middleware, validates it, and logs it.
 * No persistence — purely logs to stdout.
 */
export function ingestEvent(req: Request, res: Response): void {
  const payload = req.body as Partial<ApiEvent>;

  // Basic validation: ensure all required fields are present
  const missingFields = REQUIRED_FIELDS.filter(
    (field) => payload[field] === undefined || payload[field] === null
  );

  if (missingFields.length > 0) {
    res.status(400).json({
      success: false,
      error: "Missing required fields",
      missing: missingFields,
    });
    return;
  }

  // Log the captured event as structured JSON
  logger.info("API event received", payload as ApiEvent);

  res.status(200).json({ success: true });
}

/**
 * GET /health
 * Simple liveness check.
 */
export function healthCheck(_req: Request, res: Response): void {
  res.status(200).json({ status: "OK" });
}
