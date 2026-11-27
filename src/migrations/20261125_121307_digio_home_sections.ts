import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_tone" AS ENUM('light', 'blue', 'white');
  CREATE TYPE "public"."enum_pages_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  CREATE TYPE "public"."enum_pages_blocks_app_promo_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_spotlight_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faq_tabs_more_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_final_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_tone" AS ENUM('light', 'blue', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_spotlight_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_tabs_more_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_final_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_socials_network" AS ENUM('instagram', 'tiktok', 'x', 'facebook', 'linkedin', 'youtube', 'spotify');
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum_pages_blocks_archive_variant" ADD VALUE 'editorial';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'check';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'bar-chart';
  ALTER TYPE "public"."enum__pages_v_blocks_archive_variant" ADD VALUE 'editorial';
  CREATE TABLE "pages_blocks_app_promo_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum_pages_blocks_app_promo_chips_icon",
  	"tone" "enum_pages_blocks_app_promo_chips_tone" DEFAULT 'light'
  );
  
  CREATE TABLE "pages_blocks_app_promo_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_app_promo_features_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_app_promo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"avatars_id" integer,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_app_promo_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_spotlight_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_tabs_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Perguntas Frequentes',
  	"enable_more_link" boolean,
  	"more_link_type" "enum_pages_blocks_faq_tabs_more_link_type" DEFAULT 'reference',
  	"more_link_new_tab" boolean,
  	"more_link_url" varchar,
  	"more_link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_final_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_pages_blocks_final_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_app_promo_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum__pages_v_blocks_app_promo_chips_icon",
  	"tone" "enum__pages_v_blocks_app_promo_chips_tone" DEFAULT 'light',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_app_promo_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_app_promo_features_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_app_promo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"avatars_id" integer,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_app_promo_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_spotlight_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_tabs_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Perguntas Frequentes',
  	"enable_more_link" boolean,
  	"more_link_type" "enum__pages_v_blocks_faq_tabs_more_link_type" DEFAULT 'reference',
  	"more_link_new_tab" boolean,
  	"more_link_url" varchar,
  	"more_link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_final_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__pages_v_blocks_final_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" "enum_footer_socials_network" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_service_groups_items_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"phone" varchar NOT NULL
  );
  
  CREATE TABLE "footer_service_groups_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hours" varchar,
  	"link_label" varchar,
  	"link_url" varchar
  );
  
  CREATE TABLE "footer_service_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  ALTER TABLE "footer_columns" ADD COLUMN "stack" boolean;
  ALTER TABLE "footer" ADD COLUMN "address" varchar;
  ALTER TABLE "footer" ADD COLUMN "credit" varchar;
  ALTER TABLE "pages_blocks_app_promo_chips" ADD CONSTRAINT "pages_blocks_app_promo_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_app_promo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_app_promo_features" ADD CONSTRAINT "pages_blocks_app_promo_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_app_promo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_app_promo" ADD CONSTRAINT "pages_blocks_app_promo_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_app_promo" ADD CONSTRAINT "pages_blocks_app_promo_avatars_id_media_id_fk" FOREIGN KEY ("avatars_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_app_promo" ADD CONSTRAINT "pages_blocks_app_promo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spotlight" ADD CONSTRAINT "pages_blocks_spotlight_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_spotlight" ADD CONSTRAINT "pages_blocks_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_tabs_groups" ADD CONSTRAINT "pages_blocks_faq_tabs_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_tabs" ADD CONSTRAINT "pages_blocks_faq_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_final_cta" ADD CONSTRAINT "pages_blocks_final_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ADD CONSTRAINT "_pages_v_blocks_app_promo_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_app_promo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_app_promo_features" ADD CONSTRAINT "_pages_v_blocks_app_promo_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_app_promo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_app_promo" ADD CONSTRAINT "_pages_v_blocks_app_promo_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_app_promo" ADD CONSTRAINT "_pages_v_blocks_app_promo_avatars_id_media_id_fk" FOREIGN KEY ("avatars_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_app_promo" ADD CONSTRAINT "_pages_v_blocks_app_promo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spotlight" ADD CONSTRAINT "_pages_v_blocks_spotlight_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spotlight" ADD CONSTRAINT "_pages_v_blocks_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_tabs_groups" ADD CONSTRAINT "_pages_v_blocks_faq_tabs_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_tabs" ADD CONSTRAINT "_pages_v_blocks_faq_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_final_cta" ADD CONSTRAINT "_pages_v_blocks_final_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_socials" ADD CONSTRAINT "footer_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_service_groups_items_lines" ADD CONSTRAINT "footer_service_groups_items_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_service_groups_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_service_groups_items" ADD CONSTRAINT "footer_service_groups_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_service_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_service_groups" ADD CONSTRAINT "footer_service_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_app_promo_chips_order_idx" ON "pages_blocks_app_promo_chips" USING btree ("_order");
  CREATE INDEX "pages_blocks_app_promo_chips_parent_id_idx" ON "pages_blocks_app_promo_chips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_app_promo_features_order_idx" ON "pages_blocks_app_promo_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_app_promo_features_parent_id_idx" ON "pages_blocks_app_promo_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_app_promo_order_idx" ON "pages_blocks_app_promo" USING btree ("_order");
  CREATE INDEX "pages_blocks_app_promo_parent_id_idx" ON "pages_blocks_app_promo" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_app_promo_path_idx" ON "pages_blocks_app_promo" USING btree ("_path");
  CREATE INDEX "pages_blocks_app_promo_image_idx" ON "pages_blocks_app_promo" USING btree ("image_id");
  CREATE INDEX "pages_blocks_app_promo_avatars_idx" ON "pages_blocks_app_promo" USING btree ("avatars_id");
  CREATE INDEX "pages_blocks_spotlight_order_idx" ON "pages_blocks_spotlight" USING btree ("_order");
  CREATE INDEX "pages_blocks_spotlight_parent_id_idx" ON "pages_blocks_spotlight" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spotlight_path_idx" ON "pages_blocks_spotlight" USING btree ("_path");
  CREATE INDEX "pages_blocks_spotlight_image_idx" ON "pages_blocks_spotlight" USING btree ("image_id");
  CREATE INDEX "pages_blocks_faq_tabs_groups_order_idx" ON "pages_blocks_faq_tabs_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_tabs_groups_parent_id_idx" ON "pages_blocks_faq_tabs_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_tabs_order_idx" ON "pages_blocks_faq_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_tabs_parent_id_idx" ON "pages_blocks_faq_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_tabs_path_idx" ON "pages_blocks_faq_tabs" USING btree ("_path");
  CREATE INDEX "pages_blocks_final_cta_order_idx" ON "pages_blocks_final_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_final_cta_parent_id_idx" ON "pages_blocks_final_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_final_cta_path_idx" ON "pages_blocks_final_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_app_promo_chips_order_idx" ON "_pages_v_blocks_app_promo_chips" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_app_promo_chips_parent_id_idx" ON "_pages_v_blocks_app_promo_chips" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_app_promo_features_order_idx" ON "_pages_v_blocks_app_promo_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_app_promo_features_parent_id_idx" ON "_pages_v_blocks_app_promo_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_app_promo_order_idx" ON "_pages_v_blocks_app_promo" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_app_promo_parent_id_idx" ON "_pages_v_blocks_app_promo" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_app_promo_path_idx" ON "_pages_v_blocks_app_promo" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_app_promo_image_idx" ON "_pages_v_blocks_app_promo" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_app_promo_avatars_idx" ON "_pages_v_blocks_app_promo" USING btree ("avatars_id");
  CREATE INDEX "_pages_v_blocks_spotlight_order_idx" ON "_pages_v_blocks_spotlight" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spotlight_parent_id_idx" ON "_pages_v_blocks_spotlight" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spotlight_path_idx" ON "_pages_v_blocks_spotlight" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_spotlight_image_idx" ON "_pages_v_blocks_spotlight" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_faq_tabs_groups_order_idx" ON "_pages_v_blocks_faq_tabs_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_tabs_groups_parent_id_idx" ON "_pages_v_blocks_faq_tabs_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_tabs_order_idx" ON "_pages_v_blocks_faq_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_tabs_parent_id_idx" ON "_pages_v_blocks_faq_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_tabs_path_idx" ON "_pages_v_blocks_faq_tabs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_final_cta_order_idx" ON "_pages_v_blocks_final_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_final_cta_parent_id_idx" ON "_pages_v_blocks_final_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_final_cta_path_idx" ON "_pages_v_blocks_final_cta" USING btree ("_path");
  CREATE INDEX "footer_socials_order_idx" ON "footer_socials" USING btree ("_order");
  CREATE INDEX "footer_socials_parent_id_idx" ON "footer_socials" USING btree ("_parent_id");
  CREATE INDEX "footer_service_groups_items_lines_order_idx" ON "footer_service_groups_items_lines" USING btree ("_order");
  CREATE INDEX "footer_service_groups_items_lines_parent_id_idx" ON "footer_service_groups_items_lines" USING btree ("_parent_id");
  CREATE INDEX "footer_service_groups_items_order_idx" ON "footer_service_groups_items" USING btree ("_order");
  CREATE INDEX "footer_service_groups_items_parent_id_idx" ON "footer_service_groups_items" USING btree ("_parent_id");
  CREATE INDEX "footer_service_groups_order_idx" ON "footer_service_groups" USING btree ("_order");
  CREATE INDEX "footer_service_groups_parent_id_idx" ON "footer_service_groups" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_app_promo_chips" CASCADE;
  DROP TABLE "pages_blocks_app_promo_features" CASCADE;
  DROP TABLE "pages_blocks_app_promo" CASCADE;
  DROP TABLE "pages_blocks_spotlight" CASCADE;
  DROP TABLE "pages_blocks_faq_tabs_groups" CASCADE;
  DROP TABLE "pages_blocks_faq_tabs" CASCADE;
  DROP TABLE "pages_blocks_final_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_app_promo_chips" CASCADE;
  DROP TABLE "_pages_v_blocks_app_promo_features" CASCADE;
  DROP TABLE "_pages_v_blocks_app_promo" CASCADE;
  DROP TABLE "_pages_v_blocks_spotlight" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_tabs_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_final_cta" CASCADE;
  DROP TABLE "footer_socials" CASCADE;
  DROP TABLE "footer_service_groups_items_lines" CASCADE;
  DROP TABLE "footer_service_groups_items" CASCADE;
  DROP TABLE "footer_service_groups" CASCADE;
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_showcase_items_icon" USING "icon"::"public"."enum_pages_blocks_showcase_items_icon";
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_carousel_items_icon" USING "icon"::"public"."enum_pages_blocks_carousel_items_icon";
  ALTER TABLE "pages_blocks_archive" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_archive" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_pages_blocks_archive_variant";
  CREATE TYPE "public"."enum_pages_blocks_archive_variant" AS ENUM('grid', 'carousel');
  ALTER TABLE "pages_blocks_archive" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum_pages_blocks_archive_variant";
  ALTER TABLE "pages_blocks_archive" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_archive_variant" USING "variant"::"public"."enum_pages_blocks_archive_variant";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_showcase_items_icon" USING "icon"::"public"."enum__pages_v_blocks_showcase_items_icon";
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign');
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_carousel_items_icon" USING "icon"::"public"."enum__pages_v_blocks_carousel_items_icon";
  ALTER TABLE "_pages_v_blocks_archive" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_archive" ALTER COLUMN "variant" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__pages_v_blocks_archive_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_archive_variant" AS ENUM('grid', 'carousel');
  ALTER TABLE "_pages_v_blocks_archive" ALTER COLUMN "variant" SET DEFAULT 'grid'::"public"."enum__pages_v_blocks_archive_variant";
  ALTER TABLE "_pages_v_blocks_archive" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_archive_variant" USING "variant"::"public"."enum__pages_v_blocks_archive_variant";
  ALTER TABLE "footer_columns" DROP COLUMN "stack";
  ALTER TABLE "footer" DROP COLUMN "address";
  ALTER TABLE "footer" DROP COLUMN "credit";
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_icon";
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_tone";
  DROP TYPE "public"."enum_pages_blocks_app_promo_features_icon";
  DROP TYPE "public"."enum_pages_blocks_app_promo_link_type";
  DROP TYPE "public"."enum_pages_blocks_spotlight_link_type";
  DROP TYPE "public"."enum_pages_blocks_faq_tabs_more_link_type";
  DROP TYPE "public"."enum_pages_blocks_final_cta_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon";
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_tone";
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_features_icon";
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_spotlight_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_faq_tabs_more_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_final_cta_link_type";
  DROP TYPE "public"."enum_footer_socials_network";`)
}
