import { defineConfig } from "@playwright/test";
import config from "./playwright.config.ts";

export default defineConfig({
  ...config,
  testMatch: "benchmark.browser.ts",
  workers: 1,
  timeout: 300_000,
  reporter: "list",
  outputDir: "test-results/benchmark",
});
