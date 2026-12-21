import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'install-mobile';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'install-mobile';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";`)
}
