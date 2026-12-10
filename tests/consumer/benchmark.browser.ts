import { fileURLToPath } from "node:url";
import { test } from "@playwright/test";

const tinybench = fileURLToPath(import.meta.resolve("tinybench"));

test("benchmark the release package", async ({ page, browser, browserName }) => {
  await page.route("**/tinybench.js", (route) => route.fulfill({ path: tinybench }));
  // Cross-origin isolation enables a finer browser timer for short samples.
  await page.route("/", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        "cross-origin-opener-policy": "same-origin",
        "cross-origin-embedder-policy": "require-corp",
      },
    });
  });
  await page.goto("/");
  await page.addScriptTag({
    type: "importmap",
    content: JSON.stringify({ imports: { tinybench: "/tinybench.js" } }),
  });
  const result = await page.evaluate(async () => {
    const { benchmark } = await import("./benchmark.js");
    const packageURL = new URL("./node_modules/@nostter/nostr-verify/nostr_verify.js", location.href);
    const response = await fetch(new URL("./nostr_verify_bg.wasm", packageURL));
    if (!response.ok) {
      throw new Error(`Could not read WASM: HTTP ${response.status}`);
    }
    return benchmark(packageURL.href, await response.arrayBuffer());
  });
  console.log(`${browserName} ${browser.version()}`);
  console.log(`WASM: ${result.wasmBytes} bytes`);
  console.table(result.rows);
  for (const warning of result.warnings) {
    console.log(warning);
  }
});
