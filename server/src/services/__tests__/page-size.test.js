import express from "express";
import request from "supertest";
import { jest } from "@jest/globals";
jest.unstable_mockModule("../post.service.js", () => ({ PostService: { listPublished: jest.fn(), search: jest.fn() } }));
jest.unstable_mockModule("../token.service.js", () => ({ TokenService: { verifyAccessToken: jest.fn() } }));
const { default: routes } = await import("../../routes/post.routes.js");
test("rejects an oversized pageSize", async () => {
  const app = express(); app.use("/api", routes);
  const response = await request(app).get("/api/posts?pageSize=101");
  expect(response.status).toBe(400); expect(response.body.error.code).toBe("INVALID_PAGE_SIZE");
});
