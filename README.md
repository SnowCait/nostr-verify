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

## Releasing

The package version is defined in `Cargo.toml`. After changing it, update
`Cargo.lock` with `cargo update --workspace` and commit both files.

### First release

After the release pull request is merged, run the build and test commands in
[Development](#development) in a clean checkout of the merged revision. A maintainer publishes
`1.0.0` locally using an npm account with publish access to `@nostter` and
two-factor authentication enabled. See npm's
[direct publishing guide](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/#direct-publishing).

```sh
npm login
npm publish ./pkg --access public
```

Complete the 2FA prompt when publishing. This manual release may lack
provenance. Do not push a `v1.0.0` tag, since it would trigger the publish
workflow for the same version.

### Subsequent releases

Once the package exists on npm, configure a
[trusted publisher](https://docs.npmjs.com/trusted-publishers/) in its npm
settings just before the next release:

- Provider: GitHub Actions
- Organization or user: `SnowCait`
- Repository: `nostr-verify`
- Workflow filename: `publish.yml`
- Environment name: leave empty
- Allowed actions: allow `npm publish`

A newly created trusted publisher must complete its first successful publish
within two days. If it expires, delete the configuration and create it again.
After the release changes are merged, tag the merged commit with the package
version prefixed by `v` and push the tag. For example, for version `1.0.1`:

```sh
git tag v1.0.1
git push origin v1.0.1
```

The tag triggers the publish workflow. It runs CI, checks the packed package
version against the tag, and publishes the tested package to npm with
automatically generated provenance.
