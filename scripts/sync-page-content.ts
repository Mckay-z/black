import "dotenv/config";
import { scanPageContent } from "../cms/page-content-registry";

/**
 * Keeps the dashboard's Page Text & Photos and Page Banners in step with the
 * code. Runs before every build (package.json `prebuild`) and by hand with
 * `npm run sync:content`. `--check` only scans the source and reports mistakes,
 * with no database: `npm run content:check`.
 *
 * Page Text & Photos — one record per page that calls getPageContent, one row
 * per c.text / c.rich / c.image call, in page order:
 *   - a new row starts out holding the shipped wording, so editors see what
 *     the page says today;
 *   - a row the editor never changed follows the code when the wording in the
 *     code changes; a row they changed keeps their text;
 *   - rows the page no longer reads are dropped.
 *
 * Page Banners — every page that reads a banner gets a (published, empty)
 * record, so there is one to open for each. An empty field keeps the page's
 * own banner, so creating them changes nothing on the site. Banner records for
 * pages that no longer read one are removed if they hold no edits.
 *
 * A source mistake (a non-literal default, a duplicate key) fails the build:
 * it is a code bug. A database that cannot be reached does not: the site still
 * renders its shipped copy, and the next build catches up.
 */

type Row = {
  id?: string | null;
  key: string;
  label?: string | null;
  kind?: string | null;
  defaultText?: string | null;
  defaultImage?: string | null;
  text?: string | null;
  image?: unknown;
  hidden?: boolean | null;
};

const idOf = (value: unknown) =>
  value && typeof value === "object" && "id" in value ? (value as { id: unknown }).id : value ?? null;

async function main() {
  const registry = scanPageContent();
  const itemCount = registry.pages.reduce((n, p) => n + p.items.length, 0);

  if (registry.errors.length) {
    console.error(`[content] ${registry.errors.length} problem(s) in the page source:`);
    for (const error of registry.errors) console.error("  - " + error);
    process.exit(1);
  }

  if (process.argv.includes("--check")) {
    console.log(
      `[content] OK: ${registry.pages.length} page(s), ${itemCount} editable item(s), ${registry.banners.length} banner page(s).`,
    );
    for (const page of registry.pages) console.log(`  ${page.page.padEnd(42)} ${page.items.length}`);
    process.exit(0);
  }

  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });

  // ── Page Text & Photos ────────────────────────────────────────────────
  const { docs } = await payload.find({
    collection: "page-content",
    limit: 1000,
    depth: 0,
    pagination: false,
  });
  const byPage = new Map(docs.map((doc) => [doc.page, doc]));
  let created = 0;
  let updated = 0;

  for (const page of registry.pages) {
    const doc = byPage.get(page.page);
    const oldRows = new Map(((doc?.items ?? []) as Row[]).map((row) => [row.key, row]));

    const items: Row[] = page.items.map((item) => {
      const old = oldRows.get(item.key);
      const untouched = !old?.text || !old.text.trim() || old.text === old.defaultText;
      return {
        ...(old?.id ? { id: old.id } : {}),
        key: item.key,
        label: item.label,
        kind: item.kind,
        defaultText: item.defaultText,
        defaultImage: item.defaultImage,
        text: item.kind === "image" ? null : untouched ? item.defaultText : old!.text,
        image: idOf(old?.image),
        hidden: Boolean(old?.hidden),
      };
    });

    if (!doc) {
      await payload.create({
        collection: "page-content",
        data: { page: page.page, pageName: page.name, items } as never,
      });
      created++;
      continue;
    }

    const comparable = (rows: Row[]) =>
      JSON.stringify(
        rows.map((r) => [r.key, r.label, r.kind, r.defaultText, r.defaultImage, r.text ?? null, idOf(r.image), Boolean(r.hidden)]),
      );
    if (doc.pageName !== page.name || comparable(items) !== comparable((doc.items ?? []) as Row[])) {
      await payload.update({
        collection: "page-content",
        id: doc.id,
        data: { pageName: page.name, items } as never,
      });
      updated++;
    }
  }

  // Pages that no longer read any content.
  const livePages = new Set(registry.pages.map((p) => p.page));
  let removed = 0;
  if (registry.pages.length) {
    for (const doc of docs) {
      if (!livePages.has(doc.page)) {
        await payload.delete({ collection: "page-content", id: doc.id });
        removed++;
      }
    }
  }

  // ── Page Banners ──────────────────────────────────────────────────────
  const heroes = await payload.find({ collection: "heroes", limit: 1000, depth: 0, pagination: false });
  const heroPages = new Set(heroes.docs.map((doc) => doc.page));
  let bannersCreated = 0;
  for (const banner of registry.banners) {
    if (heroPages.has(banner.page)) continue;
    await payload.create({
      collection: "heroes",
      data: { page: banner.page, pageName: banner.name, status: "published" },
    });
    bannersCreated++;
  }

  const bannerPages = new Set(registry.banners.map((b) => b.page));
  let bannersRemoved = 0;
  if (registry.banners.length) {
    for (const doc of heroes.docs) {
      if (bannerPages.has(doc.page)) continue;
      const edited =
        doc.heading || doc.highlight || doc.description || doc.image || doc.ctaLabel || doc.secondaryCtaLabel;
      if (edited) {
        console.warn(`[content] banner for ${doc.page} has edits but no page reads it — left in place`);
        continue;
      }
      await payload.delete({ collection: "heroes", id: doc.id });
      bannersRemoved++;
    }
  }

  console.log(
    `[content] ${registry.pages.length} pages / ${itemCount} items: ${created} created, ${updated} updated, ${removed} removed. ` +
      `Banners: ${bannersCreated} created, ${bannersRemoved} removed.`,
  );
  process.exit(0);
}

main().catch((error) => {
  console.warn("[content] sync skipped:", error instanceof Error ? error.message : error);
  process.exit(0);
});
