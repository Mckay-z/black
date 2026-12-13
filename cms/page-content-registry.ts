import fs from "fs";
import path from "path";
import ts from "typescript";
import { DEFAULT_PHOTOS } from "../lib/images";

/**
 * Reads the site's source to find every editable piece of page copy.
 *
 * A page declares its content with `getPageContent("/path", "Page name")` and
 * wraps each piece in `c.text("key", "default")`, `c.rich(...)` or
 * `c.image("key", PHOTOS.name)` (see lib/page-content.ts). This walks those
 * calls with the TypeScript parser, so the dashboard rows always match what
 * the pages actually read — no hand-kept list to drift.
 *
 * It also collects every page that reads a Page Banner (`getHero("/path")` or
 * `<PageHero page="/path">`), so each of them gets a banner record to edit.
 *
 * Rules a page file must follow (reported as errors otherwise):
 *   - the content object is named `c`
 *   - keys and text defaults are plain string literals (use {placeholders})
 *   - a file reads at most one page's content
 */

export type RegistryItem = {
  key: string;
  label: string;
  kind: "text" | "rich" | "image";
  defaultText: string | null;
  defaultImage: string | null;
};

export type RegistryPage = { page: string; name: string; items: RegistryItem[] };

export type Registry = {
  pages: RegistryPage[];
  banners: { page: string; name: string }[];
  errors: string[];
};

const SOURCE_DIRS = ["app/(site)", "components"];

function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out.sort();
}

function words(segment: string): string {
  if (/^\d+$/.test(segment)) return `Item ${segment}`;
  const spaced = segment
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/** "intro.heading" → "Intro — Heading"; "days.2.note" → "Days — Item 2 — Note". */
export function labelFor(key: string): string {
  return key.split(".").map(words).join(" — ");
}

/** "/trips/ghana" → "Trips / Ghana"; "/" → "Homepage". */
export function nameForPath(page: string): string {
  if (page === "/") return "Homepage";
  return page
    .split("/")
    .filter(Boolean)
    .map((part) => words(part))
    .join(" / ");
}

function literal(node: ts.Expression | undefined): string | null {
  if (!node) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  return null;
}

export function scanPageContent(root = process.cwd()): Registry {
  const errors: string[] = [];
  const pages = new Map<string, RegistryPage>();
  const banners = new Map<string, string>();

  for (const dir of SOURCE_DIRS) {
    for (const file of walk(path.join(root, dir))) {
      const rel = path.relative(root, file).replace(/\\/g, "/");
      const source = ts.createSourceFile(
        file,
        fs.readFileSync(file, "utf8"),
        ts.ScriptTarget.Latest,
        true,
        file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
      );

      let filePage: { page: string; name: string } | null = null;
      const calls: { method: string; node: ts.CallExpression }[] = [];
      const where = (node: ts.Node) =>
        `${rel}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}`;

      const visit = (node: ts.Node) => {
        if (ts.isCallExpression(node)) {
          const callee = node.expression;

          if (ts.isIdentifier(callee) && callee.text === "getPageContent") {
            const page = literal(node.arguments[0]);
            if (!page) {
              errors.push(`${where(node)} getPageContent needs a literal page path`);
            } else if (filePage && filePage.page !== page) {
              errors.push(`${where(node)} reads two pages' content (${filePage.page}, ${page})`);
            } else {
              filePage = { page, name: literal(node.arguments[1]) ?? nameForPath(page) };
            }
          }

          if (ts.isIdentifier(callee) && callee.text === "getHero") {
            const page = literal(node.arguments[0]);
            if (page) banners.set(page, banners.get(page) ?? nameForPath(page));
          }

          if (
            ts.isPropertyAccessExpression(callee) &&
            ts.isIdentifier(callee.expression) &&
            callee.expression.text === "c" &&
            ["text", "rich", "image"].includes(callee.name.text)
          ) {
            calls.push({ method: callee.name.text, node });
          }
        }

        if (
          ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)
        ) {
          const isPageHero = node.tagName.getText(source) === "PageHero";
          for (const attr of node.attributes.properties) {
            const name = ts.isJsxAttribute(attr) ? attr.name.getText(source) : "";
            // `<PageHero page="/x">`, or any component that forwards a
            // `bannerPage="/x"` prop to its PageHero (e.g. SpeakerProfile).
            if (ts.isJsxAttribute(attr) && ((isPageHero && name === "page") || name === "bannerPage")) {
              const init = attr.initializer;
              const page = init && ts.isStringLiteral(init) ? init.text : null;
              if (page) banners.set(page, banners.get(page) ?? nameForPath(page));
            }
          }
        }

        ts.forEachChild(node, visit);
      };
      visit(source);

      if (!calls.length) continue;
      const owner = filePage as { page: string; name: string } | null;
      if (!owner) {
        errors.push(`${rel} uses c.text/c.rich/c.image but never calls getPageContent("/path", "Name")`);
        continue;
      }

      const entry =
        pages.get(owner.page) ?? { page: owner.page, name: owner.name, items: [] as RegistryItem[] };
      pages.set(owner.page, entry);

      for (const { method, node } of calls) {
        const key = literal(node.arguments[0]);
        if (!key) {
          errors.push(`${where(node)} c.${method} key must be a string literal`);
          continue;
        }

        let defaultText: string | null = null;
        let defaultImage: string | null = null;
        const arg = node.arguments[1];

        if (method === "image") {
          const text = literal(arg);
          if (text) defaultImage = text;
          else if (
            arg &&
            ts.isPropertyAccessExpression(arg) &&
            ts.isIdentifier(arg.expression) &&
            arg.expression.text === "PHOTOS"
          ) {
            defaultImage =
              (DEFAULT_PHOTOS as Record<string, string>)[arg.name.text] ?? null;
            if (!defaultImage) errors.push(`${where(node)} unknown photo PHOTOS.${arg.name.text}`);
          } else {
            // Allowed (e.g. an event's own photo), just no preview in the dashboard.
            defaultImage = null;
          }
        } else {
          defaultText = literal(arg);
          if (defaultText === null) {
            errors.push(
              `${where(node)} c.${method}("${key}") default must be a string literal — use {placeholders} for values`,
            );
            continue;
          }
        }

        const kind = method as RegistryItem["kind"];
        const existing = entry.items.find((item) => item.key === key);
        if (existing) {
          if (existing.kind !== kind || existing.defaultText !== defaultText || existing.defaultImage !== defaultImage) {
            errors.push(`${where(node)} key "${key}" is used twice on ${owner.page} with different defaults`);
          }
          continue;
        }
        entry.items.push({ key, label: labelFor(key), kind, defaultText, defaultImage });
      }
    }
  }

  return {
    pages: [...pages.values()],
    banners: [...banners.entries()].map(([page, name]) => ({
      page,
      name: pages.get(page)?.name ?? name,
    })),
    errors,
  };
}
