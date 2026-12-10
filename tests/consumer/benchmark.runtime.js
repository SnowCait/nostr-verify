import { cp, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { arch, cpus, platform, release } from "node:os";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { benchmark } from "./benchmark.js";

const deno = process.versions.deno;
console.log(`${deno ? `Deno ${deno}` : `Node.js ${process.versions.node}`}`);
console.log(`OS: ${platform()} ${release()} (${arch()})`);
console.log(`CPU: ${cpus()[0].model} (${cpus().length} logical CPUs)`);

const packageURL = import.meta.resolve("@nostter/nostr-verify");
// Deno ignores query strings on modules inside node_modules.
await mkdir("test-results", { recursive: true });
const staging = await mkdtemp("test-results/benchmark-package-");
try {
  await cp(new URL(".", packageURL), staging, { recursive: true });
  const entry = pathToFileURL(`${staging}/nostr_verify.js`);
  const wasm = new URL("./nostr_verify_bg.wasm", entry);
  const result = await benchmark(entry.href, await readFile(wasm));
  console.log(`WASM: ${result.wasmBytes} bytes`);
  console.table(result.rows);
  for (const warning of result.warnings) {
    console.log(warning);
  }
} finally {
  await rm(staging, { recursive: true, force: true });
}
