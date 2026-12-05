import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createReadStream } from "node:fs";
import { copyFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, firefox, webkit } from "playwright";

const root = fileURLToPath(new URL("../", import.meta.url));
const consumer = await mkdtemp(join(tmpdir(), "nostr-verify-test-"));

function run(command, args) {
  execFileSync(command, args, { cwd: consumer, stdio: "inherit" });
}

try {
  const [packed] = JSON.parse(execFileSync(
    "npm", ["pack", "--json", join(root, "pkg")], { cwd: consumer, encoding: "utf8" },
  ));
  assert.equal(packed.name, "@nostter/nostr-verify");
  const files = packed.files.map(({ path }) => path);
  const requiredFiles = [
    "LICENSE", "README.md", "package.json", "nostr_verify.js", "nostr_verify.d.ts", "nostr_verify_bg.wasm",
  ];
  for (const file of requiredFiles) {
    assert.ok(files.includes(file), `Missing packaged file ${file}`);
  }

  for (const file of files) {
    assert.ok(requiredFiles.includes(file) || file.startsWith("snippets/"),
      `Unexpected packaged file ${file}`);
  }

  await writeFile(join(consumer, "package.json"), JSON.stringify({ private: true, type: "module" }));
  run("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", `./${packed.filename}`]);
  const manifest = JSON.parse(await readFile(
    join(consumer, "node_modules/@nostter/nostr-verify/package.json"), "utf8",
  ));
  assert.equal(manifest.type, "module");
  assert.equal(manifest.license, "MIT");
  assert.deepEqual(manifest.dependencies ?? {}, {});

  for (const file of ["inputs.mjs", "compatibility.mjs", "verify.mjs", "runtime.mjs", "worker.mjs", "types.mts"]) {
    await copyFile(join(root, "tests", file), join(consumer, file));
  }

  run(process.execPath, [join(root, "node_modules/typescript/bin/tsc"),
    "--noEmit", "--strict", "--module", "nodenext", "--target", "es2022",
    "--lib", "es2022,dom", "types.mts"]);
  for (const mode of ["async", "sync"]) {
    run(process.execPath, ["runtime.mjs", mode]);
    run("deno", ["run", "--allow-read", "--node-modules-dir=manual", "--no-lock", "runtime.mjs", mode]);
  }
  console.log("Node.js", process.version);
  run("deno", ["--version"]);

  // Serve the installed files with their actual module paths and WASM MIME type.
  const mime = {
    ".js": "text/javascript", ".mjs": "text/javascript",
    ".json": "application/json", ".wasm": "application/wasm",
  };
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    if (pathname === "/") {
      response.setHeader("Content-Type", "text/html");
      response.end("<!doctype html><title>nostr-verify tests</title>");
      return;
    }

    const type = mime[extname(pathname)];
    if (!type) {
      response.writeHead(404).end();
      return;
    }
    const stream = createReadStream(join(consumer, pathname));
    stream.on("error", () => response.writeHead(404).end());
    stream.on("open", () => {
      response.setHeader("Content-Type", type);
      stream.pipe(response);
    });
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
      const browser = await engine.launch();
      try {
        const page = await browser.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/`);
        await page.evaluate(async () => {
          const { default: init, verify } = await import("./node_modules/@nostter/nostr-verify/nostr_verify.js");
          const { checkEvents } = await import("./verify.mjs");
          await init();
          checkEvents(verify);
        });
        for (const mode of ["async", "sync"]) {
          const worker = page.waitForEvent("worker");
          const result = page.evaluate((mode) => new Promise((resolve, reject) => {
            const worker = new Worker(`./worker.mjs?mode=${mode}`, { type: "module" });
            worker.onmessage = ({ data }) => { worker.terminate(); resolve(data); };
            worker.onerror = ({ message }) => { worker.terminate(); reject(new Error(message)); };
          }), mode);
          const [, outcome] = await Promise.all([worker, result]);
          assert.equal(outcome, "ok", `${name} module Worker (${mode}): ${outcome}`);
        }
        console.log(name, browser.version());
      } finally {
        await browser.close();
      }
    }
  } finally {
    server.close();
  }
} finally {
  await rm(consumer, { recursive: true, force: true });
}
