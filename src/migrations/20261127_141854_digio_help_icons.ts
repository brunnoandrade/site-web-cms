import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_help_topics_icon_name" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'receipt-text', 'monitor-smartphone', 'gauge', 'shopping-bag', 'truck', 'smartphone-charging', 'scan-barcode', 'nfc', 'wallet-cards', 'hand-coins', 'trending-up', 'handshake', 'shield-alert', 'badge-percent', 'coins', 'calendar-check', 'refresh-cw', 'gem', 'repeat');
  CREATE TYPE "public"."enum__help_topics_v_version_icon_name" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'receipt-text', 'monitor-smartphone', 'gauge', 'shopping-bag', 'truck', 'smartphone-charging', 'scan-barcode', 'nfc', 'wallet-cards', 'hand-coins', 'trending-up', 'handshake', 'shield-alert', 'badge-percent', 'coins', 'calendar-check', 'refresh-cw', 'gem', 'repeat');
  ALTER TABLE "help_topics" ADD COLUMN "icon_name" "enum_help_topics_icon_name";
  ALTER TABLE "_help_topics_v" ADD COLUMN "version_icon_name" "enum__help_topics_v_version_icon_name";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "help_topics" DROP COLUMN "icon_name";
  ALTER TABLE "_help_topics_v" DROP COLUMN "version_icon_name";
  DROP TYPE "public"."enum_help_topics_icon_name";
  DROP TYPE "public"."enum__help_topics_v_version_icon_name";`)
}
