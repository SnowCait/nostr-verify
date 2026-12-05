import init, { initSync, verify } from "@nostter/nostr-verify";

declare const event: unknown;
declare const bytes: Uint8Array;
const verified: boolean = verify(event);

type IsAny<T> = 0 extends (1 & T) ? true : false;
const parameterIsAny: IsAny<Parameters<typeof verify>[0]> = false;
const resultIsAny: IsAny<ReturnType<typeof verify>> = false;

const asyncInit: Promise<unknown> = init({ module_or_path: bytes });
const syncInit: WebAssembly.Memory = initSync({ module: bytes }).memory;
void init();
