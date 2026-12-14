import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyNola2027Launch } from '../cms/nola-2027-launch'

/**
 * Data only, no schema change: the NOLA 2027 launch edits to the events (see
 * cms/nola-2027-launch.ts). The .json beside it is the previous snapshot,
 * unchanged, so the next `migrate:create` diffs against the right schema.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const line of await applyNola2027Launch(payload, req)) payload.logger.info(`[nola-2027] ${line}`)
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Nothing to undo automatically: the events are edited in the dashboard.
  payload.logger.info('[nola-2027] down: no change')
}
