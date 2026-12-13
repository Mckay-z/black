import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "stats_placement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "stats_placement" CASCADE;
  DROP TABLE "stats" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_stats_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_stats_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "stats_id";
  DROP TYPE "public"."enum_stats_placement";
  DROP TYPE "public"."enum_stats_icon";
  DROP TYPE "public"."enum_stats_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_stats_placement" AS ENUM('homepage', 'impact', 'service', 'community-online');
  CREATE TYPE "public"."enum_stats_icon" AS ENUM('Users', 'BookOpen', 'GraduationCap', 'Globe', 'HeartHandshake', 'Stethoscope', 'HandHeart');
  CREATE TYPE "public"."enum_stats_status" AS ENUM('draft', 'published');
  CREATE TABLE "stats_placement" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_stats_placement",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"icon" "enum_stats_icon" DEFAULT 'Users' NOT NULL,
  	"status" "enum_stats_status" DEFAULT 'draft' NOT NULL,
  	"source_note" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "stats_id" integer;
  ALTER TABLE "stats_placement" ADD CONSTRAINT "stats_placement_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."stats"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "stats_placement_order_idx" ON "stats_placement" USING btree ("order");
  CREATE INDEX "stats_placement_parent_idx" ON "stats_placement" USING btree ("parent_id");
  CREATE INDEX "stats_updated_at_idx" ON "stats" USING btree ("updated_at");
  CREATE INDEX "stats_created_at_idx" ON "stats" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_stats_fk" FOREIGN KEY ("stats_id") REFERENCES "public"."stats"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_stats_id_idx" ON "payload_locked_documents_rels" USING btree ("stats_id");`)
}
