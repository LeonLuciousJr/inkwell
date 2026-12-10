import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e", fullyParallel: false, workers: 1,
  projects: [
    { name: "mobile", use: { ...devices["iPhone 12"] } },
    { name: "tablet", use: { ...devices["iPad (gen 7)"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
  use: { baseURL: "http://127.0.0.1:5173", trace: "on-first-retry" },
});
