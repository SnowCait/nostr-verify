import { test } from "node:test";
import init from "@nostter/nostr-verify";
import { checkRuntime } from "./runtime.ts";

test("asynchronous initialization and event verification", () =>
  checkRuntime((bytes) => init({ module_or_path: bytes })));
