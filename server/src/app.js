// Assemble middleware and mount routes in accordance with ADR-001.
import express from "express";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import "./events/listeners/log-published-posts.listener.js";
import { getPublishedCount } from "./events/listeners/count-published-posts.listener.js";

export const app = express();
app.use(express.json());
app.use("/api", healthRoutes);
app.use("/api", authRoutes);
app.use("/api", postRoutes);
app.get("/api/stats", (req, res) => res.status(200).json({ totalPostsPublished: getPublishedCount() }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: { code: err.code || "INTERNAL_ERROR", message: err.message } });
});
