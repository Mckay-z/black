import "dotenv/config";
import { getPayload } from "payload";
import config from "../payload.config";
import { applyNola2027Launch } from "../cms/nola-2027-launch";

/**
 * Applies the NOLA 2027 launch changes to the events in whichever database the
 * environment points at (the local SQLite file by default). The hosted
 * database gets the same change from a migration on deploy. See
 * cms/nola-2027-launch.ts.
 *
 *   npm run update:nola
 */
async function main() {
  const payload = await getPayload({ config });
  for (const line of await applyNola2027Launch(payload)) console.log("  " + line);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
