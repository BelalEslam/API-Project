import { Router } from "express";
import { healthCheck, ingestEvent } from "../controllers/ingest.controller";

const router = Router();

/** GET /health — liveness probe */
router.get("/health", healthCheck);

/** POST /ingest — receive and log an ApiEvent from middleware */
router.post("/ingest", ingestEvent);

export default router;
