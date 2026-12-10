import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { PostService } from "../services/post.service.js";
const router = Router();
router.post("/posts", requireAuth, async (req, res) => {
  try {
    const { title, body, tagNames } = req.body;
    const authorId = req.user.id;
    const post = await PostService.publish({ authorId, title, body, tagNames });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: { code: err.code || "VALIDATION_ERROR", message: err.message } });
  }
});
router.get("/posts", async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const requestedPageSize = Number(req.query.pageSize ?? 10);
    if (!Number.isInteger(requestedPageSize) || requestedPageSize < 1 || requestedPageSize > 100) return res.status(400).json({ error: { code: "INVALID_PAGE_SIZE", message: "pageSize must be an integer from 1 to 100." } });
    const pageSize = requestedPageSize;
    const result = req.query.search
      ? await PostService.search({ query: req.query.search, page, pageSize })
      : await PostService.listPublished({ page, pageSize });
    res.status(200).json(result);
  } catch (err) { next(err); }
});
router.delete("/posts/:id", requireAuth, async (req, res, next) => {
  try {
    const post = await PostService.getById(req.params.id);
    if (!post) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Post not found." } });
    if (post.authorId !== req.user.id) return res.status(403).json({ error: { code: "FORBIDDEN", message: "Not permitted." } });
    await PostService.delete(req.params.id);
    return res.status(204).end();
  } catch (err) { next(err); }
});
export default router;
