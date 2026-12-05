import { test } from "node:test";
import { initSync } from "@nostter/nostr-verify";
import { checkRuntime } from "./runtime.ts";

test("synchronous initialization and event verification", () =>
  checkRuntime((bytes) => initSync({ module: bytes })));
