import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/consumer",
  testMatch: "browser.test.ts",
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  use: { baseURL },
  webServer: {
    command: "sirv tests/consumer --host 127.0.0.1 --port 4173 --quiet",
    url: baseURL,
  },
});
