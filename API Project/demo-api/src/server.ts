import express from "express";
import "dotenv/config";
import { monitorMiddleware } from "../../middleware/src/monitor.middleware";
import demoRouter from "./routes/demo.routes";

const app = express();
const PORT = process.env.DEMO_PORT ?? 3000;

// 1. Parse JSON bodies first — req.body must be populated before finish fires
app.use(express.json());

// 2. Attach observability middleware globally (before routes)
app.use(monitorMiddleware);

// 3. Mount demo routes
app.use("/", demoRouter);

app.listen(PORT, () => {
  console.log(`[demo-api] Listening on port ${PORT}`);
  console.log(
    `[demo-api] Sending events to: ${process.env.BACKEND_URL ?? "http://localhost:4000/ingest"}`
  );
});
