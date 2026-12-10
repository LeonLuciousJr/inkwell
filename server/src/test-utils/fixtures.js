import { prisma } from "../db/client.js";
import bcrypt from "bcrypt";
import { TokenService } from "../services/token.service.js";
let userCounter = 0;
export async function createTestUser({ email, password = "correcthorse" } = {}) {
  userCounter += 1;
  const passwordHash = await bcrypt.hash(password, 4);
  return prisma.user.create({ data: { email: email ?? `test-user-${userCounter}@example.com`, displayName: "Test User", passwordHash, isVerified: true } });
}
export async function resetDatabase() {
  if (!process.env.TEST_DATABASE_URL || process.env.DATABASE_URL !== process.env.TEST_DATABASE_URL || new URL(process.env.DATABASE_URL).pathname !== "/inkwell_test") throw new Error("Unsafe test database reset refused");
  await prisma.postTag.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();
}

export async function createTestPost({ authorId }) { return prisma.post.create({ data: { authorId, title: "Fixture post", body: "Fixture body", status: "PUBLISHED", publishedAt: new Date() } }); }
export function tokenFor(user) { return TokenService.issueTokens(user).accessToken; }
