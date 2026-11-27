import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_header_nav_items_mega_categories_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  CREATE TYPE "public"."enum_header_nav_items_mega_categories_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_mega_footer_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_promo_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  CREATE TYPE "public"."enum_header_promo_link_type" AS ENUM('reference', 'custom');
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'diamond';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'briefcase';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'users';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'id-card';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'lock';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'accessibility';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'triangle-alert';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'diamond';
  CREATE TABLE "header_nav_items_mega_categories_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_header_nav_items_mega_categories_items_icon",
  	"description" varchar,
  	"link_type" "enum_header_nav_items_mega_categories_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "header_nav_items_mega_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  ALTER TABLE "header_nav_items" ADD COLUMN "mega_enable_footer_link" boolean;
  ALTER TABLE "header_nav_items" ADD COLUMN "mega_footer_link_type" "enum_header_nav_items_mega_footer_link_type" DEFAULT 'reference';
  ALTER TABLE "header_nav_items" ADD COLUMN "mega_footer_link_new_tab" boolean;
  ALTER TABLE "header_nav_items" ADD COLUMN "mega_footer_link_url" varchar;
  ALTER TABLE "header_nav_items" ADD COLUMN "mega_footer_link_label" varchar;
  ALTER TABLE "header" ADD COLUMN "promo_enable" boolean;
  ALTER TABLE "header" ADD COLUMN "promo_image_id" integer;
  ALTER TABLE "header" ADD COLUMN "promo_icon" "enum_header_promo_icon";
  ALTER TABLE "header" ADD COLUMN "promo_title" varchar;
  ALTER TABLE "header" ADD COLUMN "promo_link_type" "enum_header_promo_link_type" DEFAULT 'reference';
  ALTER TABLE "header" ADD COLUMN "promo_link_new_tab" boolean;
  ALTER TABLE "header" ADD COLUMN "promo_link_url" varchar;
  ALTER TABLE "header" ADD COLUMN "promo_link_label" varchar;
  ALTER TABLE "header_nav_items_mega_categories_items" ADD CONSTRAINT "header_nav_items_mega_categories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_mega_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_mega_categories" ADD CONSTRAINT "header_nav_items_mega_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "header_nav_items_mega_categories_items_order_idx" ON "header_nav_items_mega_categories_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_mega_categories_items_parent_id_idx" ON "header_nav_items_mega_categories_items" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_mega_categories_order_idx" ON "header_nav_items_mega_categories" USING btree ("_order");
  CREATE INDEX "header_nav_items_mega_categories_parent_id_idx" ON "header_nav_items_mega_categories" USING btree ("_parent_id");
  ALTER TABLE "header" ADD CONSTRAINT "header_promo_image_id_media_id_fk" FOREIGN KEY ("promo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "header_promo_promo_image_idx" ON "header" USING btree ("promo_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header_nav_items_mega_categories_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_items_mega_categories" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "header_nav_items_mega_categories_items" CASCADE;
  DROP TABLE "header_nav_items_mega_categories" CASCADE;
  ALTER TABLE "header" DROP CONSTRAINT "header_promo_image_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_showcase_items_icon" USING "icon"::"public"."enum_pages_blocks_showcase_items_icon";
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_carousel_items_icon" USING "icon"::"public"."enum_pages_blocks_carousel_items_icon";
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_chips_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_chips_icon";
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_features_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_features_icon";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_showcase_items_icon" USING "icon"::"public"."enum__pages_v_blocks_showcase_items_icon";
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_carousel_items_icon" USING "icon"::"public"."enum__pages_v_blocks_carousel_items_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_chips_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart');
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_features_icon";
  DROP INDEX "header_promo_promo_image_idx";
  ALTER TABLE "header_nav_items" DROP COLUMN "mega_enable_footer_link";
  ALTER TABLE "header_nav_items" DROP COLUMN "mega_footer_link_type";
  ALTER TABLE "header_nav_items" DROP COLUMN "mega_footer_link_new_tab";
  ALTER TABLE "header_nav_items" DROP COLUMN "mega_footer_link_url";
  ALTER TABLE "header_nav_items" DROP COLUMN "mega_footer_link_label";
  ALTER TABLE "header" DROP COLUMN "promo_enable";
  ALTER TABLE "header" DROP COLUMN "promo_image_id";
  ALTER TABLE "header" DROP COLUMN "promo_icon";
  ALTER TABLE "header" DROP COLUMN "promo_title";
  ALTER TABLE "header" DROP COLUMN "promo_link_type";
  ALTER TABLE "header" DROP COLUMN "promo_link_new_tab";
  ALTER TABLE "header" DROP COLUMN "promo_link_url";
  ALTER TABLE "header" DROP COLUMN "promo_link_label";
  DROP TYPE "public"."enum_header_nav_items_mega_categories_items_icon";
  DROP TYPE "public"."enum_header_nav_items_mega_categories_items_link_type";
  DROP TYPE "public"."enum_header_nav_items_mega_footer_link_type";
  DROP TYPE "public"."enum_header_promo_icon";
  DROP TYPE "public"."enum_header_promo_link_type";`)
}
