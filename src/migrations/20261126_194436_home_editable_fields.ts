import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_spotlight_button_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  CREATE TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "search_placeholder" varchar;
  ALTER TABLE "pages_blocks_spotlight" ADD COLUMN "keep_circle" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_spotlight" ADD COLUMN "button_icon" "enum_pages_blocks_spotlight_button_icon" DEFAULT 'smartphone';
  ALTER TABLE "pages_blocks_final_cta" ADD COLUMN "watermark_id" integer;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "search_placeholder" varchar;
  ALTER TABLE "_pages_v_blocks_spotlight" ADD COLUMN "keep_circle" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_spotlight" ADD COLUMN "button_icon" "enum__pages_v_blocks_spotlight_button_icon" DEFAULT 'smartphone';
  ALTER TABLE "_pages_v_blocks_final_cta" ADD COLUMN "watermark_id" integer;
  ALTER TABLE "header" ADD COLUMN "logo_dark_id" integer;
  ALTER TABLE "header" ADD COLUMN "categories_label" varchar;
  ALTER TABLE "footer" ADD COLUMN "socials_title" varchar;
  ALTER TABLE "tenants" ADD COLUMN "tracking_consent_message" varchar;
  ALTER TABLE "tenants" ADD COLUMN "tracking_consent_accept_label" varchar;
  ALTER TABLE "tenants" ADD COLUMN "tracking_consent_refuse_label" varchar;
  ALTER TABLE "tenants" ADD COLUMN "tracking_privacy_label" varchar;
  ALTER TABLE "pages_blocks_final_cta" ADD CONSTRAINT "pages_blocks_final_cta_watermark_id_media_id_fk" FOREIGN KEY ("watermark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_final_cta" ADD CONSTRAINT "_pages_v_blocks_final_cta_watermark_id_media_id_fk" FOREIGN KEY ("watermark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_dark_id_media_id_fk" FOREIGN KEY ("logo_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_final_cta_watermark_idx" ON "pages_blocks_final_cta" USING btree ("watermark_id");
  CREATE INDEX "_pages_v_blocks_final_cta_watermark_idx" ON "_pages_v_blocks_final_cta" USING btree ("watermark_id");
  CREATE INDEX "header_logo_dark_idx" ON "header" USING btree ("logo_dark_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_final_cta" DROP CONSTRAINT "pages_blocks_final_cta_watermark_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_final_cta" DROP CONSTRAINT "_pages_v_blocks_final_cta_watermark_id_media_id_fk";
  
  ALTER TABLE "header" DROP CONSTRAINT "header_logo_dark_id_media_id_fk";
  
  DROP INDEX "pages_blocks_final_cta_watermark_idx";
  DROP INDEX "_pages_v_blocks_final_cta_watermark_idx";
  DROP INDEX "header_logo_dark_idx";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "search_placeholder";
  ALTER TABLE "pages_blocks_spotlight" DROP COLUMN "keep_circle";
  ALTER TABLE "pages_blocks_spotlight" DROP COLUMN "button_icon";
  ALTER TABLE "pages_blocks_final_cta" DROP COLUMN "watermark_id";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "search_placeholder";
  ALTER TABLE "_pages_v_blocks_spotlight" DROP COLUMN "keep_circle";
  ALTER TABLE "_pages_v_blocks_spotlight" DROP COLUMN "button_icon";
  ALTER TABLE "_pages_v_blocks_final_cta" DROP COLUMN "watermark_id";
  ALTER TABLE "header" DROP COLUMN "logo_dark_id";
  ALTER TABLE "header" DROP COLUMN "categories_label";
  ALTER TABLE "footer" DROP COLUMN "socials_title";
  ALTER TABLE "tenants" DROP COLUMN "tracking_consent_message";
  ALTER TABLE "tenants" DROP COLUMN "tracking_consent_accept_label";
  ALTER TABLE "tenants" DROP COLUMN "tracking_consent_refuse_label";
  ALTER TABLE "tenants" DROP COLUMN "tracking_privacy_label";
  DROP TYPE "public"."enum_pages_blocks_spotlight_button_icon";
  DROP TYPE "public"."enum__pages_v_blocks_spotlight_button_icon";`)
}
