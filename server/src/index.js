// Assemble middleware and mount routes in accordance with ADR-001.
import "dotenv/config";
import express from "express";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import "./events/listeners/log-published-posts.listener.js";
import { getPublishedCount } from "./events/listeners/count-published-posts.listener.js";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());
app.use("/api", healthRoutes);
app.use("/api", authRoutes);
app.use("/api", postRoutes);
app.get("/api/stats", (req, res) => res.status(200).json({ totalPostsPublished: getPublishedCount() }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: { code: err.code || "INTERNAL_ERROR", message: err.message } });
});
app.listen(PORT, () => {
  console.log(`Inkwell API listening on port ${PORT}`);
});
