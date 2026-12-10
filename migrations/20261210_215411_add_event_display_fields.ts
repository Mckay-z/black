import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_events_format" AS ENUM('in-person', 'virtual', 'hybrid');
  CREATE TYPE "public"."enum__events_v_version_format" AS ENUM('in-person', 'virtual', 'hybrid');
  ALTER TYPE "public"."enum_events_type" ADD VALUE 'community' BEFORE 'wellness-retreat';
  ALTER TYPE "public"."enum__events_v_version_type" ADD VALUE 'community' BEFORE 'wellness-retreat';
  ALTER TABLE "events" ADD COLUMN "date_label" varchar;
  ALTER TABLE "events" ADD COLUMN "format" "enum_events_format" DEFAULT 'in-person';
  ALTER TABLE "events" ADD COLUMN "time_note" varchar;
  ALTER TABLE "events" ADD COLUMN "page_link" varchar;
  ALTER TABLE "events" ADD COLUMN "pin_first" boolean DEFAULT false;
  ALTER TABLE "_events_v" ADD COLUMN "version_date_label" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_format" "enum__events_v_version_format" DEFAULT 'in-person';
  ALTER TABLE "_events_v" ADD COLUMN "version_time_note" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_page_link" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_pin_first" boolean DEFAULT false;
`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "public"."enum_events_type";
  CREATE TYPE "public"."enum_events_type" AS ENUM('conference', 'wellness-retreat', 'leadership-retreat', 'global', 'local', 'meetup');
  ALTER TABLE "events" ALTER COLUMN "type" SET DATA TYPE "public"."enum_events_type" USING "type"::"public"."enum_events_type";
  ALTER TABLE "_events_v" ALTER COLUMN "version_type" SET DATA TYPE text;
  DROP TYPE "public"."enum__events_v_version_type";
  CREATE TYPE "public"."enum__events_v_version_type" AS ENUM('conference', 'wellness-retreat', 'leadership-retreat', 'global', 'local', 'meetup');
  ALTER TABLE "_events_v" ALTER COLUMN "version_type" SET DATA TYPE "public"."enum__events_v_version_type" USING "version_type"::"public"."enum__events_v_version_type";
  ALTER TABLE "events" DROP COLUMN "date_label";
  ALTER TABLE "events" DROP COLUMN "format";
  ALTER TABLE "events" DROP COLUMN "time_note";
  ALTER TABLE "events" DROP COLUMN "page_link";
  ALTER TABLE "events" DROP COLUMN "pin_first";
  ALTER TABLE "_events_v" DROP COLUMN "version_date_label";
  ALTER TABLE "_events_v" DROP COLUMN "version_format";
  ALTER TABLE "_events_v" DROP COLUMN "version_time_note";
  ALTER TABLE "_events_v" DROP COLUMN "version_page_link";
  ALTER TABLE "_events_v" DROP COLUMN "version_pin_first";
  DROP TYPE "public"."enum_events_format";
  DROP TYPE "public"."enum__events_v_version_format";`)
}
