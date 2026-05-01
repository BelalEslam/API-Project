import { ApiEvent } from "../../shared/types/event";

const BACKEND_INGEST_URL =
  process.env.BACKEND_URL ?? "http://localhost:4000/ingest";

/**
 * Sends an ApiEvent to the backend ingestion service.
 *
 * - Fire-and-forget: does NOT await in the middleware call chain.
 * - Silent failure: errors are caught and logged to stderr only.
 * - Non-blocking: the original request/response flow is never delayed.
 */
export async function sendEvent(event: ApiEvent): Promise<void> {
  try {
    const response = await fetch(BACKEND_INGEST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    });

    if (!response.ok) {
      console.error(
        `[sender] Backend responded with status ${response.status} for requestId=${event.requestId}`
      );
    }
  } catch (err) {
    // Network errors, backend down, etc. — never propagate to the caller.
    console.error("[sender] Failed to send event to backend:", err);
  }
}
