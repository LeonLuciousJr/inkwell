import request from "supertest";
import { requireIsolatedTestDatabase } from "../../test-utils/test-db-guard.js";
requireIsolatedTestDatabase();
const { app } = await import("../../app.js");
const { prisma } = await import("../../db/client.js");
const { resetDatabase } = await import("../../test-utils/fixtures.js");
beforeEach(async () => { await resetDatabase(); });
afterAll(async () => { await prisma.$disconnect(); });
test("register, publish, and browse", async () => {
  const registration = await request(app).post("/api/auth/register").send({ email: "alice@example.com", displayName: "Alice", password: "correcthorse" });
  expect(registration.status).toBe(201);
  const { user, accessToken } = registration.body;
  const published = await request(app).post("/api/posts").set("Authorization", `Bearer ${accessToken}`).send({ authorId: user.id, title: "Hello, Inkwell", body: "My first real post." });
  expect(published.status).toBe(201);
  const feed = await request(app).get("/api/posts?page=1");
  expect(feed.status).toBe(200); expect(feed.body.posts).toHaveLength(1); expect(feed.body.posts[0].title).toBe("Hello, Inkwell");
});
test("duplicate registration fails", async () => {
  const data = { email: "alice@example.com", displayName: "Alice", password: "correcthorse" };
  expect((await request(app).post("/api/auth/register").send(data)).status).toBe(201);
  const response = await request(app).post("/api/auth/register").send(data);
  expect(response.status).toBe(400); expect(response.body.error.code).toBe("EMAIL_ALREADY_REGISTERED");
});
test("registration and login work together", async () => {
  const data = { email: "bob@example.com", displayName: "Bob", password: "correcthorse" };
  expect((await request(app).post("/api/auth/register").send(data)).status).toBe(201);
  const response = await request(app).post("/api/auth/login").send({ email: data.email, password: data.password });
  expect(response.status).toBe(200); expect(response.body.user.email).toBe(data.email); expect(response.body.accessToken).toBeTruthy(); expect(response.body.user.passwordHash).toBeUndefined();
});
