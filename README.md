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
const event = JSON.parse(message);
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

Configure Vite to treat WASM files as assets:

```ts
// vite.config.ts
import { defineConfig } from "vite";

export default defineConfig({ assetsInclude: ["**/*.wasm"] });
```

The inline import embeds the WASM in JavaScript, so no separate WASM fetch is
needed at runtime.

```ts
import { initSync, verify } from "@nostter/nostr-verify";
import wasmDataUrl from "@nostter/nostr-verify/nostr_verify_bg.wasm?inline";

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

The same package runs in Chromium, Firefox, WebKit, browser module Workers,
Node.js, and Deno. The generated module requires WebAssembly, and verification
uses `String.prototype.isWellFormed()`.

| Runtime | Earliest version verified |
| --- | --- |
| Chromium | 140.0.7339.186 |
| Firefox | 141.0 |
| WebKit (Playwright) | 26.0 |
| Node.js | 24.21.0 |
| Deno | 2.9.6 |

The browser versions above were verified in both a page and a module Worker
using Playwright on macOS. Safari itself has yet to be tested.

## Development

Use Rust 1.100.1 (stable) with the `wasm32-unknown-unknown` target and the
`rustfmt` and `clippy` components, wasm-pack 0.15.1, WASI SDK 34, Node.js,
and Deno. Set `CC_wasm32_unknown_unknown` to the WASI SDK's `bin/clang`.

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
