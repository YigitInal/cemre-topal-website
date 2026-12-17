import "server-only";
import sanitizeHtml from "sanitize-html";

/** Panelden gelen yazı HTML'ini yalnızca editörün ürettiği etiketlere indirger. */
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p",
      "h2",
      "h3",
      "strong",
      "em",
      "u",
      "s",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
      "br",
      "hr",
    ],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      b: "strong",
      i: "em",
      h1: "h2",
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        const out: Record<string, string> = { href };
        if (/^https?:\/\//.test(href)) {
          out.target = "_blank";
          out.rel = "noopener noreferrer nofollow";
        }
        return { tagName, attribs: out };
      },
    },
  }).trim();
}

/** Yaklaşık okuma süresi (dakika), dakikada ~200 kelime */
export function readingMinutes(html: string): number {
  const words = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
