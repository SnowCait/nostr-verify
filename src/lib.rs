use nostr::event::Event;
use wasm_bindgen::prelude::*;

// Check JavaScript strings before conversion to Rust can replace lone surrogates with U+FFFD.
#[wasm_bindgen(inline_js = r#"
export function hasValidTimeAndText(event) {
    if (!Number.isSafeInteger(event?.created_at)) return false;
    const { content, tags } = event;
    if (typeof content !== "string" || !content.isWellFormed() ||
        !Array.isArray(tags)) return false;
    for (const tag of tags) {
        if (!Array.isArray(tag)) return false;
        for (const value of tag) {
            if (typeof value !== "string" || !value.isWellFormed()) return false;
        }
    }
    return true;
}
"#)]
extern "C" {
    #[wasm_bindgen(js_name = hasValidTimeAndText)]
    fn has_valid_time_and_text(event: &JsValue) -> bool;
}

/// Verify the ID and signature of a Nostr event.
#[wasm_bindgen]
pub fn verify(#[wasm_bindgen(unchecked_param_type = "unknown")] event: JsValue) -> bool {
    has_valid_time_and_text(&event)
        && serde_wasm_bindgen::from_value::<Event>(event).is_ok_and(|event| event.verify().is_ok())
}
