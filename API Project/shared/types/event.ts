/**
 * Shared data contract for API traffic events.
 * Used by middleware (to construct) and backend (to receive & validate).
 */
export interface ApiEvent {
  requestId: string;   // Unique identifier for this request
  timestamp: number;   // Unix ms when request was received
  method: string;      // HTTP method (GET, POST, etc.)
  path: string;        // Request path (e.g. /demo)
  headers: Record<string, string | string[] | undefined>; // Incoming request headers
  query: Record<string, unknown>;  // Query string parameters
  body: unknown;       // Request body (parsed JSON or empty object)
  status: number;      // HTTP response status code
  latency: number;     // Response time in milliseconds
}
