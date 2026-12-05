import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import manifest from "./node_modules/@nostter/nostr-verify/package.json" with { type: "json" };

test("the installed npm package contains only the distribution files", async () => {
  const directory = fileURLToPath(new URL("./node_modules/@nostter/nostr-verify/", import.meta.url));
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) =>
    relative(directory, join(entry.parentPath, entry.name)),
  );
  const expected = [
    "LICENSE", "README.md", "package.json", "nostr_verify.js", "nostr_verify.d.ts", "nostr_verify_bg.wasm",
  ];
  assert.deepEqual(files.filter((file) => !file.startsWith("snippets/")).sort(), expected.sort());
});

test("the installed package is ESM with no runtime dependencies", () => {
  assert.equal(manifest.name, "@nostter/nostr-verify");
  assert.equal(manifest.type, "module");
  assert.equal(manifest.license, "MIT");
  for (const [field, value] of Object.entries(manifest)) {
    if (["dependencies", "optionalDependencies", "peerDependencies"].includes(field)) {
      assert.deepEqual(value, {}, field);
    }
  }
});
