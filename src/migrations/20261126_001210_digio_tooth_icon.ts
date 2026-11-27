import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'tooth';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'tooth';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_showcase_items_icon" USING "icon"::"public"."enum_pages_blocks_showcase_items_icon";
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_carousel_items_icon" USING "icon"::"public"."enum_pages_blocks_carousel_items_icon";
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_chips_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_chips_icon";
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_features_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_features_icon";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_showcase_items_icon" USING "icon"::"public"."enum__pages_v_blocks_showcase_items_icon";
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_carousel_items_icon" USING "icon"::"public"."enum__pages_v_blocks_carousel_items_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_chips_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_features_icon";
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_nav_items_mega_categories_items_icon";
  CREATE TYPE "public"."enum_header_nav_items_mega_categories_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_header_nav_items_mega_categories_items_icon" USING "icon"::"public"."enum_header_nav_items_mega_categories_items_icon";
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_promo_icon";
  CREATE TYPE "public"."enum_header_promo_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond');
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE "public"."enum_header_promo_icon" USING "promo_icon"::"public"."enum_header_promo_icon";`)
}
