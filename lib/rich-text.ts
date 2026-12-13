/**
 * Whether a dashboard rich-text value has anything in it.
 *
 * An emptied rich-text field is not null: Lexical keeps a root holding one
 * blank paragraph. Pages that swap their own copy for the editor's must check
 * for actual text (or a non-text block such as an image) first, or clearing
 * the field would blank the section instead of bringing the original back.
 */
export function hasRichText(value: unknown): boolean {
  const root = (value as { root?: unknown } | null | undefined)?.root;
  const hasContent = (node: unknown): boolean => {
    if (!node || typeof node !== "object") return false;
    const n = node as { type?: string; text?: string; children?: unknown[] };
    if (n.type === "text") return Boolean(n.text?.trim());
    if (Array.isArray(n.children)) return n.children.some(hasContent);
    // A leaf that is not text (upload, horizontal rule…) still counts.
    return n.type !== "linebreak" && n.type !== "paragraph" && n.type !== "root";
  };
  return hasContent(root);
}
