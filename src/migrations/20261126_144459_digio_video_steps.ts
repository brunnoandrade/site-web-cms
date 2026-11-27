import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_video_steps_steps_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  CREATE TYPE "public"."enum_pages_blocks_video_steps_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  CREATE TYPE "public"."enum__pages_v_blocks_video_steps_link_type" AS ENUM('reference', 'custom');
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'circle-check';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'bell';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'circle-check';
  CREATE TABLE "pages_blocks_video_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_video_steps_steps_icon",
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_video_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"image_id" integer,
  	"video_id" integer,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_video_steps_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_video_steps_steps_icon",
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"image_id" integer,
  	"video_id" integer,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_video_steps_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_video_steps_steps" ADD CONSTRAINT "pages_blocks_video_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_video_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_steps" ADD CONSTRAINT "pages_blocks_video_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_steps" ADD CONSTRAINT "pages_blocks_video_steps_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_steps" ADD CONSTRAINT "pages_blocks_video_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_steps_steps" ADD CONSTRAINT "_pages_v_blocks_video_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_video_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD CONSTRAINT "_pages_v_blocks_video_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD CONSTRAINT "_pages_v_blocks_video_steps_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD CONSTRAINT "_pages_v_blocks_video_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_video_steps_steps_order_idx" ON "pages_blocks_video_steps_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_steps_steps_parent_id_idx" ON "pages_blocks_video_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_steps_order_idx" ON "pages_blocks_video_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_steps_parent_id_idx" ON "pages_blocks_video_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_steps_path_idx" ON "pages_blocks_video_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_steps_image_idx" ON "pages_blocks_video_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_video_steps_video_idx" ON "pages_blocks_video_steps" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_video_steps_steps_order_idx" ON "_pages_v_blocks_video_steps_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_steps_steps_parent_id_idx" ON "_pages_v_blocks_video_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_steps_order_idx" ON "_pages_v_blocks_video_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_steps_parent_id_idx" ON "_pages_v_blocks_video_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_steps_path_idx" ON "_pages_v_blocks_video_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_steps_image_idx" ON "_pages_v_blocks_video_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_video_steps_video_idx" ON "_pages_v_blocks_video_steps" USING btree ("video_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_video_steps_steps" CASCADE;
  DROP TABLE "pages_blocks_video_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_video_steps_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_video_steps" CASCADE;
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_showcase_items_icon" USING "icon"::"public"."enum_pages_blocks_showcase_items_icon";
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_carousel_items_icon" USING "icon"::"public"."enum_pages_blocks_carousel_items_icon";
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_chips_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_chips_icon";
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_features_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_features_icon";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_showcase_items_icon" USING "icon"::"public"."enum__pages_v_blocks_showcase_items_icon";
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_carousel_items_icon" USING "icon"::"public"."enum__pages_v_blocks_carousel_items_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_chips_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_features_icon";
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_nav_items_mega_categories_items_icon";
  CREATE TYPE "public"."enum_header_nav_items_mega_categories_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_header_nav_items_mega_categories_items_icon" USING "icon"::"public"."enum_header_nav_items_mega_categories_items_icon";
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_promo_icon";
  CREATE TYPE "public"."enum_header_promo_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth');
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE "public"."enum_header_promo_icon" USING "promo_icon"::"public"."enum_header_promo_icon";
  DROP TYPE "public"."enum_pages_blocks_video_steps_steps_icon";
  DROP TYPE "public"."enum_pages_blocks_video_steps_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon";
  DROP TYPE "public"."enum__pages_v_blocks_video_steps_link_type";`)
}
