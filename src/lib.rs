use nostr::event::Event;
use wasm_bindgen::prelude::*;

// Check JavaScript strings before conversion to Rust can replace lone surrogates with U+FFFD.
#[wasm_bindgen(module = "/src/validation.js")]
extern "C" {
    #[wasm_bindgen(js_name = hasWellFormedText)]
    fn has_well_formed_text(event: &JsValue) -> bool;
}

/// Verify the ID and signature of a Nostr event.
#[wasm_bindgen]
pub fn verify(#[wasm_bindgen(unchecked_param_type = "unknown")] event: JsValue) -> bool {
    has_well_formed_text(&event)
        && serde_wasm_bindgen::from_value::<Event>(event).is_ok_and(|event| event.verify().is_ok())
}
