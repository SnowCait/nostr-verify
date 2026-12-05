import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import init, { initSync, verify } from "@nostter/nostr-verify";
import * as api from "@nostter/nostr-verify";
import { checkEvents } from "./verify.mjs";

assert.deepEqual(Object.keys(api).sort(), ["default", "initSync", "verify"]);
assert.throws(() => verify(null), TypeError);

const wasm = new URL("./nostr_verify_bg.wasm", import.meta.resolve("@nostter/nostr-verify"));
const bytes = await readFile(wasm);
if (processArg() === "sync") {
  initSync({ module: bytes });
} else {
  await init({ module_or_path: bytes });
}
checkEvents(verify);

function processArg() {
  return globalThis.Deno ? Deno.args[0] : process.argv[2];
}
