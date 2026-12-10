// Health-check logic is a deliberate exception to the service layer: it is trivial.
import { Router } from "express";

const router = Router();
router.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "inkwell-api" });
});
// Preserve the Workshop 1 version endpoint during the refactor.
router.get("/version", (req, res) => {
  res.status(200).json({ version: "0.1.0" });
});
export default router;
