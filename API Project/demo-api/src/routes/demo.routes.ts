import { Router, Request, Response } from "express";

const router = Router();

/**
 * GET /demo
 * Returns a simple success message to confirm the demo API is alive.
 */
router.get("/demo", (_req: Request, res: Response) => {
  res.status(200).json({
    message: "Demo API is running",
    timestamp: new Date().toISOString(),
  });
});

/**
 * POST /demo
 * Echoes the request body back to the caller.
 */
router.post("/demo", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Echo response",
    received: req.body,
  });
});

/**
 * GET /error
 * Deliberately returns a 500 to test that middleware captures error responses.
 */
router.get("/error", (_req: Request, res: Response) => {
  res.status(500).json({
    error: "Intentional server error for testing",
  });
});

export default router;
