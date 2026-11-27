import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_search_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_background" AS ENUM('lilac', 'mist', 'navy', 'white');
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_showcase_section_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_simulator_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_search_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_background" AS ENUM('lilac', 'mist', 'navy', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_section_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_simulator_button_type" AS ENUM('reference', 'custom');
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'wrench';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'dollar-sign';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'wrench';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'dollar-sign';
  CREATE TABLE "pages_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum_pages_blocks_quick_links_items_icon",
  	"link_type" "enum_pages_blocks_quick_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_search" boolean,
  	"search_link_type" "enum_pages_blocks_quick_links_search_link_type" DEFAULT 'reference',
  	"search_link_new_tab" boolean,
  	"search_link_url" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_showcase_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"icon" "enum_pages_blocks_showcase_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"background" "enum_pages_blocks_showcase_items_background" DEFAULT 'lilac',
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_showcase_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"enable_section_link" boolean,
  	"section_link_type" "enum_pages_blocks_showcase_section_link_type" DEFAULT 'reference',
  	"section_link_new_tab" boolean,
  	"section_link_url" varchar,
  	"section_link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum__pages_v_blocks_quick_links_items_icon",
  	"link_type" "enum__pages_v_blocks_quick_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_search" boolean,
  	"search_link_type" "enum__pages_v_blocks_quick_links_search_link_type" DEFAULT 'reference',
  	"search_link_new_tab" boolean,
  	"search_link_url" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_showcase_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"icon" "enum__pages_v_blocks_showcase_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"background" "enum__pages_v_blocks_showcase_items_background" DEFAULT 'lilac',
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_showcase_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"enable_section_link" boolean,
  	"section_link_type" "enum__pages_v_blocks_showcase_section_link_type" DEFAULT 'reference',
  	"section_link_new_tab" boolean,
  	"section_link_url" varchar,
  	"section_link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages" ADD COLUMN "hero_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_enabled" boolean;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_question" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_example" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_result_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_result_value" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_type" "enum_pages_hero_simulator_button_type" DEFAULT 'reference';
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_new_tab" boolean;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_enabled" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_question" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_example" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_result_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_result_value" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_type" "enum__pages_v_version_hero_simulator_button_type" DEFAULT 'reference';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_new_tab" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_label" varchar;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase_items" ADD CONSTRAINT "pages_blocks_showcase_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase_items" ADD CONSTRAINT "pages_blocks_showcase_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_showcase" ADD CONSTRAINT "pages_blocks_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_items" ADD CONSTRAINT "_pages_v_blocks_showcase_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase_items" ADD CONSTRAINT "_pages_v_blocks_showcase_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showcase" ADD CONSTRAINT "_pages_v_blocks_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_quick_links_items_order_idx" ON "pages_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_items_parent_id_idx" ON "pages_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_order_idx" ON "pages_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_parent_id_idx" ON "pages_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_path_idx" ON "pages_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "pages_blocks_showcase_items_order_idx" ON "pages_blocks_showcase_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_showcase_items_parent_id_idx" ON "pages_blocks_showcase_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_showcase_items_image_idx" ON "pages_blocks_showcase_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_showcase_order_idx" ON "pages_blocks_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_showcase_parent_id_idx" ON "pages_blocks_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_showcase_path_idx" ON "pages_blocks_showcase" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quick_links_items_order_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_items_parent_id_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_order_idx" ON "_pages_v_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_parent_id_idx" ON "_pages_v_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_path_idx" ON "_pages_v_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_showcase_items_order_idx" ON "_pages_v_blocks_showcase_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_showcase_items_parent_id_idx" ON "_pages_v_blocks_showcase_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_showcase_items_image_idx" ON "_pages_v_blocks_showcase_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_showcase_order_idx" ON "_pages_v_blocks_showcase" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_showcase_parent_id_idx" ON "_pages_v_blocks_showcase" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_showcase_path_idx" ON "_pages_v_blocks_showcase" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_quick_links_items" CASCADE;
  DROP TABLE "pages_blocks_quick_links" CASCADE;
  DROP TABLE "pages_blocks_showcase_items" CASCADE;
  DROP TABLE "pages_blocks_showcase" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_showcase_items" CASCADE;
  DROP TABLE "_pages_v_blocks_showcase" CASCADE;
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "pages" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_enabled";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_title";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_question";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_example";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_result_label";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_result_value";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_type";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_new_tab";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_url";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_enabled";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_question";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_example";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_result_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_result_value";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_type";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_new_tab";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_label";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_quick_links_search_link_type";
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  DROP TYPE "public"."enum_pages_blocks_showcase_items_background";
  DROP TYPE "public"."enum_pages_blocks_showcase_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_showcase_section_link_type";
  DROP TYPE "public"."enum_pages_hero_simulator_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_search_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_background";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_showcase_section_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_simulator_button_type";`)
}
