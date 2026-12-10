import { Bench } from "tinybench";
import inputs from "./inputs.js";

/**
 * @param {string} packageURL
 * @param {ArrayBuffer | Uint8Array<ArrayBuffer>} wasmBytes
 */
export async function benchmark(packageURL, wasmBytes) {
  /** @type {string[]} */
  const warnings = [];
  /** @param {import("tinybench").BenchEvent<"warning">} event */
  const recordWarning = ({ task, reason }) => {
    warnings.push(`Timer warning (${reason}) for ${task.name}`);
  };

  const initialization = new Bench({
    time: 0,
    iterations: 20,
    warmupTime: 0,
    warmupIterations: 5,
    throws: true,
  });
  initialization.addEventListener("warning", recordWarning);

  /** @type {typeof import("@nostter/nostr-verify")} */
  let fresh;
  let sample = 0;
  initialization.add("WASM initialization", () => {
    fresh.initSync({ module: wasmBytes });
  }, {
    async: false,
    beforeEach: async () => {
      // wasm-bindgen caches the instance in module scope. Load a fresh copy
      // of the glue outside the timed interval for every initialization.
      const module = await import(`${packageURL}?sample=${sample++}`);
      if (module === fresh) {
        throw new Error("WASM initialization requires a fresh module");
      }
      fresh = module;
    },
  });
  await initialization.run();

  /** @type {typeof import("@nostter/nostr-verify")} */
  const { initSync, verify } = await import(packageURL);
  initSync({ module: wasmBytes });

  const verification = new Bench({
    time: 500,
    iterations: 5,
    warmupTime: 250,
    warmupIterations: 3,
    throws: true,
  });
  verification.addEventListener("warning", recordWarning);
  const counts = [1, 100, 1_000, 10_000];
  for (const count of counts) {
    verification.add(`verify × ${count}`, () => {
      for (let i = 0; i < count; i++) {
        if (!verify(inputs.short)) {
          throw new Error("Verification rejected the signed fixture");
        }
      }
    }, { async: false });
  }
  const tasks = verification.runSync();
  const rows = verification.table().map((row, i) => {
    const { result } = tasks[i];
    if (result.state !== "completed") {
      throw new Error(`Benchmark did not complete: ${tasks[i].name}`);
    }
    return {
      ...row,
      "Throughput med (events/s)": Math.round(result.throughput.p50 * counts[i]),
    };
  });

  return { wasmBytes: wasmBytes.byteLength, rows: [...initialization.table(), ...rows], warnings };
}
