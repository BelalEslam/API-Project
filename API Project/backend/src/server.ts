import express from "express";
import "dotenv/config";
import ingestRouter from "./routes/ingest.route";
import { logger } from "./utils/logger";

const app = express();
const PORT = process.env.BACKEND_PORT ?? 4000;

// Parse incoming JSON bodies
app.use(express.json());

// Mount all ingest routes (includes /health and /ingest)
app.use("/", ingestRouter);

app.listen(PORT, () => {
  logger.info(`Backend ingestion service running on port ${PORT}`);
});
