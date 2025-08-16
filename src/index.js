import express from "express";
import cors from "cors";
import { PORT } from "./config.js";
import scanRouter from "./routes/scan.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "ThreatOptics API running" });
});

app.use("/scan", scanRouter);

app.listen(PORT, () => {
  console.log(`ThreatOptics backend running on port ${PORT}`);
});
