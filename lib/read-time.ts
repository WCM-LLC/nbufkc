/**
 * Estimated reading time for a Tina rich-text body (≈200 words per minute).
 * Walks the rich-text tree and counts words in its text nodes.
 */
export function readTime(body: unknown): string {
  let words = 0;
  const walk = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    const n = node as { text?: unknown; children?: unknown };
    if (typeof n.text === "string") {
      words += n.text.split(/\s+/).filter(Boolean).length;
    }
    if (Array.isArray(n.children)) n.children.forEach(walk);
  };
  if (typeof body === "string") {
    words = body.split(/\s+/).filter(Boolean).length;
  } else {
    walk(body);
  }
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}
