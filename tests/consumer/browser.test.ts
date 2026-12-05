import { expect, test } from "@playwright/test";

test("serves the distributed WASM with its standard MIME type", async ({ request }) => {
  const response = await request.get("/node_modules/@nostter/nostr-verify/nostr_verify_bg.wasm");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toBe("application/wasm");
});

for (const mode of ["async", "sync"]) {
  test(`verifies events in a page after ${mode} initialization`, async ({ page }) => {
    await page.goto("/");
    await page.evaluate(async (mode) => {
      const { default: init, initSync, verify } = await import("./node_modules/@nostter/nostr-verify/nostr_verify.js");
      const { checkEvents } = await import("./verify.js");
      if (mode === "sync") {
        const response = await fetch("./node_modules/@nostter/nostr-verify/nostr_verify_bg.wasm");
        initSync({ module: await response.arrayBuffer() });
      } else {
        await init();
      }
      checkEvents(verify);
    }, mode);
  });

  test(`verifies events in a module Worker after ${mode} initialization`, async ({ page }) => {
    await page.goto("/");
    const result = await page.evaluate((mode) => new Promise<unknown>((resolve, reject) => {
      const worker = new Worker(`./worker.js?mode=${mode}`, { type: "module" });
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = ({ message }) => reject(new Error(message));
    }), mode);
    expect(result).toBe("ok");
  });
}
