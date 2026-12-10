// Run before importing the app or Prisma: tests may delete every row.
export function requireIsolatedTestDatabase() {
  const value = process.env.TEST_DATABASE_URL;
  if (!value) throw new Error("TEST_DATABASE_URL is required for integration tests");
  const url = new URL(value);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !['localhost', '127.0.0.1', '::1', '[::1]'].includes(url.hostname) || url.pathname !== '/inkwell_test') {
    throw new Error('Integration tests require a local PostgreSQL database named inkwell_test');
  }
  if (process.env.DATABASE_URL && process.env.DATABASE_URL === value) throw new Error('DATABASE_URL must not equal TEST_DATABASE_URL');
  process.env.DATABASE_URL = value;
}
