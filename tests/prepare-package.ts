import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const staging = await mkdtemp(join(tmpdir(), "nostr-verify-test-"));
try {
  const filename = execFileSync("npm", ["pack", "--silent", "--pack-destination", staging, "./pkg"], {
    encoding: "utf8",
  }).trim();
  await rm("tests/consumer/node_modules/@nostter/nostr-verify", { recursive: true, force: true });
  execFileSync("npm", [
    "install", "--prefix", "tests/consumer", "--no-save", "--no-package-lock",
    "--ignore-scripts", "--no-audit", "--no-fund", join(staging, filename),
  ], { stdio: "inherit" });
} finally {
  await rm(staging, { recursive: true, force: true });
}
