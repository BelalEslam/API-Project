import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";
import { ApiEvent } from "../../shared/types/event";
import { sendEvent } from "./sender";

/**
 * Express middleware that captures request/response data and ships
 * it to the backend ingestion service after the response finishes.
 *
 * Flow:
 *  1. Record start time + snapshot request data immediately on entry.
 *  2. Let the request continue normally via next().
 *  3. On res "finish" event: build ApiEvent and call sendEvent() — non-blocking.
 */
export function monitorMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // ── Snapshot request data at entry (before any handler mutates it) ──
  const startTime = Date.now();
  const requestId = randomUUID();

  const capturedMethod = req.method;
  const capturedPath = req.path;
  const capturedHeaders = { ...req.headers } as Record<
    string,
    string | string[] | undefined
  >;
  const capturedQuery = { ...req.query } as Record<string, unknown>;

  // ── Hook into response lifecycle ──
  res.on("finish", () => {
    const latency = Date.now() - startTime;

    const event: ApiEvent = {
      requestId,
      timestamp: startTime,
      method: capturedMethod,
      path: capturedPath,
      headers: capturedHeaders,
      query: capturedQuery,
      // req.body is fully populated by finish time (express.json runs before this middleware)
      body: req.body ?? {},
      status: res.statusCode,
      latency,
    };

    // Non-blocking: intentionally NOT awaited
    sendEvent(event);
  });

  next();
}
