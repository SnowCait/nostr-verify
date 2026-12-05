import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as api from "@nostter/nostr-verify";
import { checkEvents } from "./verify.js";

export async function checkRuntime(initialize: (bytes: Uint8Array<ArrayBuffer>) => unknown) {
  assert.deepEqual(Object.keys(api).sort(), ["default", "initSync", "verify"]);
  assert.throws(() => api.verify(null), TypeError);

  const wasm = new URL("./nostr_verify_bg.wasm", import.meta.resolve("@nostter/nostr-verify"));
  await initialize(await readFile(wasm));
  checkEvents(api.verify);
}
