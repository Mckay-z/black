import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "page_content_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"label" varchar,
  	"kind" varchar,
  	"default_text" varchar,
  	"default_image" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"hidden" boolean DEFAULT false
  );
  
  CREATE TABLE "page_content" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page_name" varchar NOT NULL,
  	"page" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "page_content_id" integer;
  ALTER TABLE "page_content_items" ADD CONSTRAINT "page_content_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "page_content_items" ADD CONSTRAINT "page_content_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "page_content_items_order_idx" ON "page_content_items" USING btree ("_order");
  CREATE INDEX "page_content_items_parent_id_idx" ON "page_content_items" USING btree ("_parent_id");
  CREATE INDEX "page_content_items_image_idx" ON "page_content_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "page_content_page_idx" ON "page_content" USING btree ("page");
  CREATE INDEX "page_content_updated_at_idx" ON "page_content" USING btree ("updated_at");
  CREATE INDEX "page_content_created_at_idx" ON "page_content" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_page_content_fk" FOREIGN KEY ("page_content_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_page_content_id_idx" ON "payload_locked_documents_rels" USING btree ("page_content_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_content_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_content" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "page_content_items" CASCADE;
  DROP TABLE "page_content" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_page_content_fk";
  
  DROP INDEX "payload_locked_documents_rels_page_content_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "page_content_id";`)
}
