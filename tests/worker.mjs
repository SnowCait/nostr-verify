import init, { initSync, verify } from "./node_modules/@nostter/nostr-verify/nostr_verify.js";
import { checkEvents } from "./verify.mjs";

try {
  if (new URL(import.meta.url).searchParams.get("mode") === "sync") {
    const wasm = new URL("./node_modules/@nostter/nostr-verify/nostr_verify_bg.wasm", import.meta.url);
    const response = await fetch(wasm);
    initSync({ module: await response.arrayBuffer() });
  } else {
    await init();
  }
  checkEvents(verify);
  postMessage("ok");
} catch (error) {
  postMessage(String(error));
}
