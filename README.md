# nostr-verify

Fast Nostr event verification from JavaScript and TypeScript using WebAssembly.
The library converts ordinary JavaScript event objects directly into events from
[Nostr Dev Kit's `nostr` crate](https://github.com/nostrdevkit/nostr) and uses
the crate to verify their IDs and Schnorr signatures.

## Installation

```sh
npm install @nostter/nostr-verify
```

The ESM package includes TypeScript declarations and a separate
`nostr_verify_bg.wasm` file. Serve the WASM alongside the JavaScript module with
the `application/wasm` content type. Import the package through your bundler
or a browser import map.

## Usage

### Asynchronous initialization

In a browser or module Web Worker, the default initializer fetches the WASM
relative to the JavaScript module.

```js
import init, { verify } from "@nostter/nostr-verify";

await init();
const valid = verify(event);
```

<details>
<summary>Node.js / Deno</summary>

Read the WASM file explicitly and pass its bytes to the initializer.

```js
import { readFile } from "node:fs/promises";
import init, { verify } from "@nostter/nostr-verify";

const wasm = new URL(
  "./nostr_verify_bg.wasm",
  import.meta.resolve("@nostter/nostr-verify"),
);
await init({ module_or_path: await readFile(wasm) });
const valid = verify(event);
```

</details>

### Synchronous initialization

Pass WASM bytes or a compiled `WebAssembly.Module` to the initializer.

```js
import { initSync, verify } from "@nostter/nostr-verify";

initSync({ module: wasmBytes });
const valid = verify(event);
```

<details>
<summary>Vite</summary>

The inline import embeds the WASM in JavaScript, so no separate WASM fetch is
needed at runtime.

```ts
import { initSync, verify } from "@nostter/nostr-verify";
import wasmDataUrl from "@nostter/nostr-verify/nostr_verify_bg.wasm?url&inline";

const wasmBytes = Uint8Array.fromBase64(wasmDataUrl.split(",")[1]);
initSync({ module: wasmBytes });
const valid = verify(event);
```

</details>

Call either initializer before calling `verify`.

## Input and verification

`verify(event: unknown): boolean` accepts an ordinary JavaScript object
representing a JSON Nostr event. The required fields are `id`, `pubkey`,
`created_at`, `kind`, `tags`, `content`, and `sig`. Plain extra fields are
allowed. Objects with getters, proxies, or custom `toJSON()` methods are
outside the input contract.

Verification returns `false` for malformed fields or invalid IDs, signatures,
or public keys. The kind must be an integer from 0 through 65535. The
timestamp must be a nonnegative safe integer. Content and tag strings must be
well-formed UTF-16. Valid surrogate pairs and literal U+FFFD are accepted.

## Runtime compatibility

The package requires Chrome 111+, Firefox 119+, Safari 16.4+, Node.js 20.0.0+,
or Deno 1.32+. These version requirements are based on
`String.prototype.isWellFormed()` and the features used by the shipped module,
including WebAssembly reference types, bulk memory, sign extension, and
saturating float-to-int conversions.

The Node.js example above uses `import.meta.resolve()`, available without a
flag starting in Node.js 20.6.0.

The Vite synchronous example also requires `Uint8Array.fromBase64()`
(Chrome 140+, Firefox 133+, or Safari 18.2+).

## Development

Use rustup to select the toolchain specified in `rust-toolchain.toml`.
Also install wasm-pack 0.15.1, WASI SDK 34, Node.js, and Deno. Set
`CC_wasm32_unknown_unknown` to the WASI SDK's `bin/clang`.

```sh
cargo fmt --check
cargo clippy --locked --target wasm32-unknown-unknown -- -D warnings
wasm-pack build --target web --release --scope nostter -- --locked
npm ci
npm run test:install-browsers
npm test
```

On Linux, run `npm run test:install-browsers -- --with-deps` to install browser
system dependencies. `npm test` packs `pkg/`, installs the tarball in
`tests/consumer/`, and type-checks the tests and their use of the public API.
Node.js and Deno run the same `node:test` files. Playwright Test uses Chromium,
Firefox, and WebKit to verify events in pages and module Workers, including
both initialization modes and the WASM content type. Run `npm pack ./pkg` to
create a tarball.

After adding a workflow or changing a `uses` reference, run `gh actions-lock`
and commit the updated `.github/workflows/actions.lock`.

### Benchmarks

After building the release package and installing the npm dependencies and
Playwright browsers as shown above, run:

```sh
npm run benchmark
```

The command installs the packed release into the test consumer and runs Node.js,
Deno, Chromium, Firefox, and WebKit in sequence. Each verification sample calls
`verify(event)` 1, 100, 1,000, or 10,000 times using the same short signed
fixture. Tinybench reports the latency and throughput for each workload after
warmup. One operation is an entire workload. The median events/s column
multiplies Tinybench's unrounded median ops/s by the number of events per
workload. Tinybench rounds the displayed ops/s to a whole number.

If Tinybench detects limited timer precision, the report lists the task and
warning reason below the table. For example, `zero-dominated` means more than
half of the samples had zero measured latency. Tinybench estimates throughput
for those samples from the mean latency, so the table can still show a
throughput value. These warnings are informational and require at least
10 measured samples.

WASM initialization measures `initSync` from preloaded bytes, including
compilation and instantiation. Each sample uses a fresh copy of the JavaScript
module. File reads, browser fetches, and module loading happen before timing.
The output includes the WASM file size and the execution environment.

In GitHub Actions, run **Benchmark** with **Run workflow**. The job summary
contains the same tables, warnings, and environment information as the local
output.
