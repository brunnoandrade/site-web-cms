import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_callout_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum_pages_blocks_callout_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faq_tabs_appearance" AS ENUM('pills', 'folder');
  CREATE TYPE "public"."enum__pages_v_blocks_callout_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum__pages_v_blocks_callout_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_tabs_appearance" AS ENUM('pills', 'folder');
  ALTER TYPE "public"."enum_footer_socials_network" ADD VALUE 'blog';
  ALTER TYPE "public"."enum__footer_v_version_socials_network" ADD VALUE 'blog';
  CREATE TABLE "pages_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_callout_icon" DEFAULT 'headset',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_callout_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"text" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_callout_icon" DEFAULT 'headset',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_callout_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"text" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_video_steps" ADD COLUMN "mobile_image_id" integer;
  ALTER TABLE "pages_blocks_video_steps" ADD COLUMN "mobile_text" varchar;
  ALTER TABLE "pages_blocks_video_steps" ADD COLUMN "mobile_label" varchar;
  ALTER TABLE "pages_blocks_carousel" ADD COLUMN "show_description" boolean;
  ALTER TABLE "pages_blocks_support" ADD COLUMN "highlight_url" varchar;
  ALTER TABLE "pages_blocks_faq_tabs" ADD COLUMN "appearance" "enum_pages_blocks_faq_tabs_appearance" DEFAULT 'pills';
  ALTER TABLE "_pages_v_blocks_video_steps" ADD COLUMN "mobile_image_id" integer;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD COLUMN "mobile_text" varchar;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD COLUMN "mobile_label" varchar;
  ALTER TABLE "_pages_v_blocks_carousel" ADD COLUMN "show_description" boolean;
  ALTER TABLE "_pages_v_blocks_support" ADD COLUMN "highlight_url" varchar;
  ALTER TABLE "_pages_v_blocks_faq_tabs" ADD COLUMN "appearance" "enum__pages_v_blocks_faq_tabs_appearance" DEFAULT 'pills';
  ALTER TABLE "footer" ADD COLUMN "app_title" varchar;
  ALTER TABLE "footer" ADD COLUMN "google_play_url" varchar;
  ALTER TABLE "footer" ADD COLUMN "app_store_url" varchar;
  ALTER TABLE "footer" ADD COLUMN "whatsapp_url" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_app_title" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_google_play_url" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_app_store_url" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_whatsapp_url" varchar;
  ALTER TABLE "pages_blocks_callout" ADD CONSTRAINT "pages_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_callout" ADD CONSTRAINT "_pages_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_callout_order_idx" ON "pages_blocks_callout" USING btree ("_order");
  CREATE INDEX "pages_blocks_callout_parent_id_idx" ON "pages_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_callout_path_idx" ON "pages_blocks_callout" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_callout_order_idx" ON "_pages_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_callout_parent_id_idx" ON "_pages_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_callout_path_idx" ON "_pages_v_blocks_callout" USING btree ("_path");
  ALTER TABLE "pages_blocks_video_steps" ADD CONSTRAINT "pages_blocks_video_steps_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_steps" ADD CONSTRAINT "_pages_v_blocks_video_steps_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_video_steps_mobile_image_idx" ON "pages_blocks_video_steps" USING btree ("mobile_image_id");
  CREATE INDEX "_pages_v_blocks_video_steps_mobile_image_idx" ON "_pages_v_blocks_video_steps" USING btree ("mobile_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_callout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_callout" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_callout" CASCADE;
  DROP TABLE "_pages_v_blocks_callout" CASCADE;
  ALTER TABLE "pages_blocks_video_steps" DROP CONSTRAINT "pages_blocks_video_steps_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_video_steps" DROP CONSTRAINT "_pages_v_blocks_video_steps_mobile_image_id_media_id_fk";
  
  -- The old list has no "blog": those rows have to go before the type can shrink.
  DELETE FROM "footer_socials" WHERE "network" = 'blog';
  DELETE FROM "_footer_v_version_socials" WHERE "network" = 'blog';
  ALTER TABLE "footer_socials" ALTER COLUMN "network" SET DATA TYPE text;
  DROP TYPE "public"."enum_footer_socials_network";
  CREATE TYPE "public"."enum_footer_socials_network" AS ENUM('instagram', 'tiktok', 'x', 'facebook', 'linkedin', 'youtube', 'spotify');
  ALTER TABLE "footer_socials" ALTER COLUMN "network" SET DATA TYPE "public"."enum_footer_socials_network" USING "network"::"public"."enum_footer_socials_network";
  ALTER TABLE "_footer_v_version_socials" ALTER COLUMN "network" SET DATA TYPE text;
  DROP TYPE "public"."enum__footer_v_version_socials_network";
  CREATE TYPE "public"."enum__footer_v_version_socials_network" AS ENUM('instagram', 'tiktok', 'x', 'facebook', 'linkedin', 'youtube', 'spotify');
  ALTER TABLE "_footer_v_version_socials" ALTER COLUMN "network" SET DATA TYPE "public"."enum__footer_v_version_socials_network" USING "network"::"public"."enum__footer_v_version_socials_network";
  DROP INDEX "pages_blocks_video_steps_mobile_image_idx";
  DROP INDEX "_pages_v_blocks_video_steps_mobile_image_idx";
  ALTER TABLE "pages_blocks_video_steps" DROP COLUMN "mobile_image_id";
  ALTER TABLE "pages_blocks_video_steps" DROP COLUMN "mobile_text";
  ALTER TABLE "pages_blocks_video_steps" DROP COLUMN "mobile_label";
  ALTER TABLE "pages_blocks_carousel" DROP COLUMN "show_description";
  ALTER TABLE "pages_blocks_support" DROP COLUMN "highlight_url";
  ALTER TABLE "pages_blocks_faq_tabs" DROP COLUMN "appearance";
  ALTER TABLE "_pages_v_blocks_video_steps" DROP COLUMN "mobile_image_id";
  ALTER TABLE "_pages_v_blocks_video_steps" DROP COLUMN "mobile_text";
  ALTER TABLE "_pages_v_blocks_video_steps" DROP COLUMN "mobile_label";
  ALTER TABLE "_pages_v_blocks_carousel" DROP COLUMN "show_description";
  ALTER TABLE "_pages_v_blocks_support" DROP COLUMN "highlight_url";
  ALTER TABLE "_pages_v_blocks_faq_tabs" DROP COLUMN "appearance";
  ALTER TABLE "footer" DROP COLUMN "app_title";
  ALTER TABLE "footer" DROP COLUMN "google_play_url";
  ALTER TABLE "footer" DROP COLUMN "app_store_url";
  ALTER TABLE "footer" DROP COLUMN "whatsapp_url";
  ALTER TABLE "_footer_v" DROP COLUMN "version_app_title";
  ALTER TABLE "_footer_v" DROP COLUMN "version_google_play_url";
  ALTER TABLE "_footer_v" DROP COLUMN "version_app_store_url";
  ALTER TABLE "_footer_v" DROP COLUMN "version_whatsapp_url";
  DROP TYPE "public"."enum_pages_blocks_callout_icon";
  DROP TYPE "public"."enum_pages_blocks_callout_link_type";
  DROP TYPE "public"."enum_pages_blocks_faq_tabs_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_callout_icon";
  DROP TYPE "public"."enum__pages_v_blocks_callout_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_faq_tabs_appearance";`)
}
