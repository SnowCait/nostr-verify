import inputs from "./inputs.js";
import compatibility from "./compatibility.js";

// Signed inputs and compatibility cases from the direct-conversion PoC.
/** @param {(event: unknown) => boolean} verify */
export function checkEvents(verify) {
  const accepted = [
    "valid", "minKind", "maxKind", "minTime", "maxSafeTime",
    "unicode", "surrogatePair", "replacementCharacter",
  ];
  const cases = [
    ...Object.entries(inputs).map(([name, event]) => [name, event, true]),
    ...Object.entries(compatibility).map(([name, event]) => [name, event, accepted.includes(name)]),
    ["changedContent", { ...inputs.short, content: "changed content" }, false],
    ["extra", { ...inputs.short, extra: { ignored: true } }, true],
    ["null", null, false],
    ["array", [], false],
    ["string", "event", false],
    ["wrongTagsType", { ...inputs.short, tags: {} }, false],
    ["wrongTagType", { ...inputs.short, tags: ["t"] }, false],
    ["wrongTimeType", { ...inputs.short, created_at: "1" }, false],
  ];
  for (const [name, event, expected] of cases) {
    const result = verify(event);
    if (result !== expected) {
      throw new Error(`${name}: expected ${expected}, got ${result}`);
    }
  }
}
