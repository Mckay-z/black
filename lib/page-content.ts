import "server-only";
import { cache, createElement, Fragment, type ReactNode } from "react";
import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";

/**
 * Editable page copy (dashboard → Page Content → Page Text & Photos).
 *
 * A page asks for its content once and wraps each editable piece:
 *
 *   const c = await getPageContent("/trips/conference", "Conference");
 *   <h2>{c.text("intro.heading", "Our Flagship Gathering")}</h2>
 *   <p>{c.rich("intro.body", "Read the [FAQs](/resources/faqs).")}</p>
 *   <img src={c.image("intro.photo", PHOTOS.conferencePodium)} />
 *
 * The second argument is the wording the page ships with. It must be a plain
 * string literal: `scripts/sync-page-content.ts` reads it straight out of the
 * source to create the dashboard row. Values that come from elsewhere go in as
 * `{placeholders}`: `c.text("intro.p1", "The {title} brings…", { title })`.
 *
 * Nothing the editor does can break a page. An empty box, an unchanged box, a
 * missing record or an unreachable database all give the shipped wording.
 */

type Item = {
  key: string;
  kind?: string | null;
  text?: string | null;
  defaultText?: string | null;
  hidden?: boolean | null;
  image?: unknown;
};

type Vars = Record<string, string | number | null | undefined>;

export type PageContent = {
  /** Plain text. Returns "" when the editor ticked "Hide". */
  text(key: string, fallback: string, vars?: Vars): string;
  /**
   * Text that may hold [links](/path) and **bold**. Returns null when hidden.
   * `linkClassName` styles the links (defaults to the site's gold link).
   */
  rich(key: string, fallback: string, options?: { vars?: Vars; linkClassName?: string }): ReactNode;
  /** A photo URL: the editor's replacement, or the shipped photo. */
  image(key: string, fallback: string): string;
  /** True when the editor ticked "Hide" on this row. */
  hidden(key: string): boolean;
};

function fill(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name] ?? "") : match,
  );
}

const DEFAULT_LINK_CLASS =
  "font-semibold text-primary underline-offset-4 transition-colors hover:text-accent hover:underline";

/** `[words](href)` and `**words**`, nothing else — enough for page copy. */
export function renderInline(source: string, linkClassName = DEFAULT_LINK_CLASS): ReactNode {
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of source.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > last) out.push(source.slice(last, at));
    if (match[1] !== undefined) {
      const href = match[2];
      const external = /^(https?:|mailto:|tel:)/.test(href);
      out.push(
        external
          ? createElement(
              "a",
              {
                key: index++,
                href,
                className: linkClassName,
                ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
              },
              match[1],
            )
          : createElement(Link, { key: index++, href, className: linkClassName }, match[1]),
      );
    } else {
      out.push(createElement("strong", { key: index++ }, match[3]));
    }
    last = at + match[0].length;
  }
  if (last < source.length) out.push(source.slice(last));
  return createElement(Fragment, null, ...out);
}

function build(items: Item[]): PageContent {
  const byKey = new Map(items.map((item) => [item.key, item]));

  /** The editor's text, unless it is empty or still the shipped wording. */
  const edited = (key: string): string | null => {
    const item = byKey.get(key);
    const value = item?.text;
    if (!value || !value.trim()) return null;
    if (item.defaultText != null && value === item.defaultText) return null;
    return value;
  };

  const isHidden = (key: string) => Boolean(byKey.get(key)?.hidden);

  return {
    text(key, fallback, vars) {
      if (isHidden(key)) return "";
      return fill(edited(key) ?? fallback, vars);
    },
    rich(key, fallback, options) {
      if (isHidden(key)) return null;
      return renderInline(fill(edited(key) ?? fallback, options?.vars), options?.linkClassName);
    },
    image(key, fallback) {
      const image = byKey.get(key)?.image;
      if (image && typeof image === "object" && "url" in image) {
        const url = (image as { url?: string | null }).url;
        if (url) return url;
      }
      return fallback;
    },
    hidden: isHidden,
  };
}

/** Shipped wording only — for when the database cannot be read. */
export const DEFAULT_PAGE_CONTENT: PageContent = build([]);

/**
 * One read per page per request, however many components ask. The name is
 * only for the dashboard (the sync script reads it from the source).
 */
export const getPageContent = cache(async (page: string, name?: string): Promise<PageContent> => {
  void name;
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "page-content",
      where: { page: { equals: page } },
      limit: 1,
      depth: 1,
    });
    return build((docs[0]?.items ?? []) as Item[]);
  } catch (error) {
    console.error(`[page-content] read failed for ${page}, using shipped copy:`, error);
    return DEFAULT_PAGE_CONTENT;
  }
});
