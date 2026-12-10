import request from "supertest";
import { requireIsolatedTestDatabase } from "../../test-utils/test-db-guard.js";
requireIsolatedTestDatabase();
const { app } = await import("../../app.js");
const { prisma } = await import("../../db/client.js");
const { resetDatabase, createTestUser, createTestPost, tokenFor } = await import("../../test-utils/fixtures.js");
beforeEach(async () => { await resetDatabase(); });
afterAll(async () => { await prisma.$disconnect(); });
test("a user cannot delete another user's post", async () => {
  const owner = await createTestUser(); const attacker = await createTestUser();
  const post = await createTestPost({ authorId: owner.id });
  const response = await request(app).delete(`/api/posts/${post.id}`).set("Authorization", `Bearer ${tokenFor(attacker)}`);
  expect(response.status).toBe(403);
  expect(await prisma.post.findUnique({ where: { id: post.id } })).not.toBeNull();
});
