export function hasWellFormedText(event) {
    if (event == null) return false;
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
