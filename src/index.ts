import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import eventsRouter from "./api/events.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use("/api", eventsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Event Booking API' });
});

// Health check
app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;
