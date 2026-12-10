import { test, expect } from "@playwright/test";
test("a new user can register and publish a post", async ({ page, request }) => {
  const email = `e2e-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`;
  const password = "correcthorse";
  const registration = await request.post("http://127.0.0.1:4000/api/auth/register", { data: { email, displayName: "E2E Writer", password } });
  expect(registration.status()).toBe(201);
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page).toHaveURL("http://127.0.0.1:5173/");
  await page.getByRole("link", { name: "Write", exact: true }).click();
  const title = `E2E post ${Date.now()}`;
  await page.getByLabel("Title").fill(title);
  await page.getByLabel("Body").fill("End to end post body");
  await page.getByRole("button", { name: "Publish" }).click();
  await expect(page).toHaveURL("http://127.0.0.1:5173/");
  await expect(page.getByRole("heading", { name: title })).toBeVisible();
});
