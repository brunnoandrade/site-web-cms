import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_benefits_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum_pages_blocks_benefits_items_tone" AS ENUM('white', 'grey', 'blue', 'navy', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_benefits_layout" AS ENUM('row', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_benefits_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_intro_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_steps_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_photo_banner_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum_pages_blocks_photo_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_media_tabs_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_media_tabs_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_support_channels_lines_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_support_channels_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum_pages_blocks_support_channels_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_support_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_header_tone" AS ENUM('blue', 'grey');
  CREATE TYPE "public"."enum__pages_v_blocks_benefits_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum__pages_v_blocks_benefits_items_tone" AS ENUM('white', 'grey', 'blue', 'navy', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_benefits_layout" AS ENUM('row', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_benefits_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_intro_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_photo_banner_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum__pages_v_blocks_photo_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_media_tabs_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_media_tabs_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_support_channels_lines_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_support_channels_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'calendar', 'user', 'file-text', 'log-out', 'bookmark-check', 'headset', 'hand');
  CREATE TYPE "public"."enum__pages_v_blocks_support_channels_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_support_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_header_tone" AS ENUM('blue', 'grey');
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_quick_links_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_showcase_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_video_steps_steps_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_carousel_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_chips_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_app_promo_features_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_spotlight_button_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_cards_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_showcase_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_carousel_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'calendar' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'user' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'file-text' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'log-out' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'bookmark-check' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'headset' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_help_topics_icon_name" ADD VALUE 'hand' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'calendar' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'user' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'file-text' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'log-out' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'bookmark-check' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'headset' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum__help_topics_v_version_icon_name" ADD VALUE 'hand' BEFORE 'receipt-text';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_header_nav_items_mega_categories_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_header_promo_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" ADD VALUE 'hand';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'calendar';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'user';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'log-out';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'bookmark-check';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum__header_v_version_promo_icon" ADD VALUE 'hand';
  CREATE TABLE "pages_blocks_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_benefits_items_icon",
  	"tone" "enum_pages_blocks_benefits_items_tone" DEFAULT 'white',
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_pages_blocks_benefits_layout" DEFAULT 'row',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_benefits_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"note" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"summary" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_intro_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_steps_panel_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_steps_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_steps_panel_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_photo_banner_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_photo_banner_items_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_photo_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_photo_banner_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab_label" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"note" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_media_tabs_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_media_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_side" "enum_pages_blocks_media_tabs_image_side" DEFAULT 'left',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_support_channels_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"detail" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_support_channels_lines_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_support_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_support_channels_icon",
  	"title" varchar,
  	"hours" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_support_channels_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"highlight_title" varchar,
  	"highlight_text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_support_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_benefits_items_icon",
  	"tone" "enum__pages_v_blocks_benefits_items_tone" DEFAULT 'white',
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__pages_v_blocks_benefits_layout" DEFAULT 'row',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_benefits_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"note" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"summary" varchar,
  	"text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_intro_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps_panel_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_steps_panel_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_photo_banner_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_photo_banner_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_photo_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_photo_banner_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab_label" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"note" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_media_tabs_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_side" "enum__pages_v_blocks_media_tabs_image_side" DEFAULT 'left',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_support_channels_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"detail" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_support_channels_lines_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_support_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_support_channels_icon",
  	"title" varchar,
  	"hours" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_support_channels_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"highlight_title" varchar,
  	"highlight_text" varchar,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_support_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_faq_tabs" ADD COLUMN "expand_all" boolean;
  ALTER TABLE "pages" ADD COLUMN "hero_header_tone" "enum_pages_hero_header_tone" DEFAULT 'blue';
  ALTER TABLE "pages" ADD COLUMN "hero_photo_cover" boolean;
  ALTER TABLE "_pages_v_blocks_faq_tabs" ADD COLUMN "expand_all" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_header_tone" "enum__pages_v_version_hero_header_tone" DEFAULT 'blue';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_photo_cover" boolean;
  ALTER TABLE "pages_blocks_benefits_items" ADD CONSTRAINT "pages_blocks_benefits_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefits_items" ADD CONSTRAINT "pages_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefits" ADD CONSTRAINT "pages_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_panel_steps" ADD CONSTRAINT "pages_blocks_steps_panel_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_panel_steps" ADD CONSTRAINT "pages_blocks_steps_panel_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps_panel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_panel" ADD CONSTRAINT "pages_blocks_steps_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_banner_items" ADD CONSTRAINT "pages_blocks_photo_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_banner" ADD CONSTRAINT "pages_blocks_photo_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_banner" ADD CONSTRAINT "pages_blocks_photo_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_tabs_items" ADD CONSTRAINT "pages_blocks_media_tabs_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_tabs_items" ADD CONSTRAINT "pages_blocks_media_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_media_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_tabs" ADD CONSTRAINT "pages_blocks_media_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_support_channels_lines" ADD CONSTRAINT "pages_blocks_support_channels_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_support_channels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_support_channels" ADD CONSTRAINT "pages_blocks_support_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_support" ADD CONSTRAINT "pages_blocks_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_benefits_items" ADD CONSTRAINT "_pages_v_blocks_benefits_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_benefits_items" ADD CONSTRAINT "_pages_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_benefits" ADD CONSTRAINT "_pages_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_panel_steps" ADD CONSTRAINT "_pages_v_blocks_steps_panel_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_panel_steps" ADD CONSTRAINT "_pages_v_blocks_steps_panel_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_steps_panel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_panel" ADD CONSTRAINT "_pages_v_blocks_steps_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_photo_banner_items" ADD CONSTRAINT "_pages_v_blocks_photo_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_photo_banner" ADD CONSTRAINT "_pages_v_blocks_photo_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_photo_banner" ADD CONSTRAINT "_pages_v_blocks_photo_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_tabs_items" ADD CONSTRAINT "_pages_v_blocks_media_tabs_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_tabs_items" ADD CONSTRAINT "_pages_v_blocks_media_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_tabs" ADD CONSTRAINT "_pages_v_blocks_media_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_support_channels_lines" ADD CONSTRAINT "_pages_v_blocks_support_channels_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_support_channels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_support_channels" ADD CONSTRAINT "_pages_v_blocks_support_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_support" ADD CONSTRAINT "_pages_v_blocks_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_benefits_items_order_idx" ON "pages_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefits_items_parent_id_idx" ON "pages_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefits_items_image_idx" ON "pages_blocks_benefits_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_benefits_order_idx" ON "pages_blocks_benefits" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefits_parent_id_idx" ON "pages_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefits_path_idx" ON "pages_blocks_benefits" USING btree ("_path");
  CREATE INDEX "pages_blocks_intro_order_idx" ON "pages_blocks_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_parent_id_idx" ON "pages_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_path_idx" ON "pages_blocks_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_intro_image_idx" ON "pages_blocks_intro" USING btree ("image_id");
  CREATE INDEX "pages_blocks_steps_panel_steps_order_idx" ON "pages_blocks_steps_panel_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_panel_steps_parent_id_idx" ON "pages_blocks_steps_panel_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_panel_steps_image_idx" ON "pages_blocks_steps_panel_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_steps_panel_order_idx" ON "pages_blocks_steps_panel" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_panel_parent_id_idx" ON "pages_blocks_steps_panel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_panel_path_idx" ON "pages_blocks_steps_panel" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_banner_items_order_idx" ON "pages_blocks_photo_banner_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_banner_items_parent_id_idx" ON "pages_blocks_photo_banner_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_order_idx" ON "pages_blocks_photo_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_banner_parent_id_idx" ON "pages_blocks_photo_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_path_idx" ON "pages_blocks_photo_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_banner_image_idx" ON "pages_blocks_photo_banner" USING btree ("image_id");
  CREATE INDEX "pages_blocks_media_tabs_items_order_idx" ON "pages_blocks_media_tabs_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_tabs_items_parent_id_idx" ON "pages_blocks_media_tabs_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_tabs_items_image_idx" ON "pages_blocks_media_tabs_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_media_tabs_order_idx" ON "pages_blocks_media_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_tabs_parent_id_idx" ON "pages_blocks_media_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_tabs_path_idx" ON "pages_blocks_media_tabs" USING btree ("_path");
  CREATE INDEX "pages_blocks_support_channels_lines_order_idx" ON "pages_blocks_support_channels_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_support_channels_lines_parent_id_idx" ON "pages_blocks_support_channels_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_support_channels_order_idx" ON "pages_blocks_support_channels" USING btree ("_order");
  CREATE INDEX "pages_blocks_support_channels_parent_id_idx" ON "pages_blocks_support_channels" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_support_order_idx" ON "pages_blocks_support" USING btree ("_order");
  CREATE INDEX "pages_blocks_support_parent_id_idx" ON "pages_blocks_support" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_support_path_idx" ON "pages_blocks_support" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_benefits_items_order_idx" ON "_pages_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_benefits_items_parent_id_idx" ON "_pages_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_benefits_items_image_idx" ON "_pages_v_blocks_benefits_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_benefits_order_idx" ON "_pages_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_benefits_parent_id_idx" ON "_pages_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_benefits_path_idx" ON "_pages_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_order_idx" ON "_pages_v_blocks_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_intro_parent_id_idx" ON "_pages_v_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_path_idx" ON "_pages_v_blocks_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_image_idx" ON "_pages_v_blocks_intro" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_steps_panel_steps_order_idx" ON "_pages_v_blocks_steps_panel_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_panel_steps_parent_id_idx" ON "_pages_v_blocks_steps_panel_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_panel_steps_image_idx" ON "_pages_v_blocks_steps_panel_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_steps_panel_order_idx" ON "_pages_v_blocks_steps_panel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_panel_parent_id_idx" ON "_pages_v_blocks_steps_panel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_panel_path_idx" ON "_pages_v_blocks_steps_panel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_photo_banner_items_order_idx" ON "_pages_v_blocks_photo_banner_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_photo_banner_items_parent_id_idx" ON "_pages_v_blocks_photo_banner_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_order_idx" ON "_pages_v_blocks_photo_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_photo_banner_parent_id_idx" ON "_pages_v_blocks_photo_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_path_idx" ON "_pages_v_blocks_photo_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_photo_banner_image_idx" ON "_pages_v_blocks_photo_banner" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_media_tabs_items_order_idx" ON "_pages_v_blocks_media_tabs_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_tabs_items_parent_id_idx" ON "_pages_v_blocks_media_tabs_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_tabs_items_image_idx" ON "_pages_v_blocks_media_tabs_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_media_tabs_order_idx" ON "_pages_v_blocks_media_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_tabs_parent_id_idx" ON "_pages_v_blocks_media_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_tabs_path_idx" ON "_pages_v_blocks_media_tabs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_support_channels_lines_order_idx" ON "_pages_v_blocks_support_channels_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_support_channels_lines_parent_id_idx" ON "_pages_v_blocks_support_channels_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_support_channels_order_idx" ON "_pages_v_blocks_support_channels" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_support_channels_parent_id_idx" ON "_pages_v_blocks_support_channels" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_support_order_idx" ON "_pages_v_blocks_support" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_support_parent_id_idx" ON "_pages_v_blocks_support" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_support_path_idx" ON "_pages_v_blocks_support" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_benefits_items" CASCADE;
  DROP TABLE "pages_blocks_benefits" CASCADE;
  DROP TABLE "pages_blocks_intro" CASCADE;
  DROP TABLE "pages_blocks_steps_panel_steps" CASCADE;
  DROP TABLE "pages_blocks_steps_panel" CASCADE;
  DROP TABLE "pages_blocks_photo_banner_items" CASCADE;
  DROP TABLE "pages_blocks_photo_banner" CASCADE;
  DROP TABLE "pages_blocks_media_tabs_items" CASCADE;
  DROP TABLE "pages_blocks_media_tabs" CASCADE;
  DROP TABLE "pages_blocks_support_channels_lines" CASCADE;
  DROP TABLE "pages_blocks_support_channels" CASCADE;
  DROP TABLE "pages_blocks_support" CASCADE;
  DROP TABLE "_pages_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_pages_v_blocks_benefits" CASCADE;
  DROP TABLE "_pages_v_blocks_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_steps_panel_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_steps_panel" CASCADE;
  DROP TABLE "_pages_v_blocks_photo_banner_items" CASCADE;
  DROP TABLE "_pages_v_blocks_photo_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_media_tabs_items" CASCADE;
  DROP TABLE "_pages_v_blocks_media_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_support_channels_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_support_channels" CASCADE;
  DROP TABLE "_pages_v_blocks_support" CASCADE;
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_quick_links_items_icon" USING "icon"::"public"."enum_pages_blocks_quick_links_items_icon";
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_showcase_items_icon" USING "icon"::"public"."enum_pages_blocks_showcase_items_icon";
  ALTER TABLE "pages_blocks_video_steps_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_video_steps_steps_icon";
  CREATE TYPE "public"."enum_pages_blocks_video_steps_steps_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_video_steps_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_video_steps_steps_icon" USING "icon"::"public"."enum_pages_blocks_video_steps_steps_icon";
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_carousel_items_icon" USING "icon"::"public"."enum_pages_blocks_carousel_items_icon";
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_chips_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_chips_icon";
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum_pages_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_app_promo_features_icon" USING "icon"::"public"."enum_pages_blocks_app_promo_features_icon";
  ALTER TABLE "pages_blocks_spotlight" ALTER COLUMN "button_icon" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_spotlight" ALTER COLUMN "button_icon" SET DEFAULT 'smartphone'::text;
  DROP TYPE "public"."enum_pages_blocks_spotlight_button_icon";
  CREATE TYPE "public"."enum_pages_blocks_spotlight_button_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_spotlight" ALTER COLUMN "button_icon" SET DEFAULT 'smartphone'::"public"."enum_pages_blocks_spotlight_button_icon";
  ALTER TABLE "pages_blocks_spotlight" ALTER COLUMN "button_icon" SET DATA TYPE "public"."enum_pages_blocks_spotlight_button_icon" USING "button_icon"::"public"."enum_pages_blocks_spotlight_button_icon";
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "pages_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_cards_items_icon" USING "icon"::"public"."enum_pages_blocks_cards_items_icon";
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_quick_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_quick_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_quick_links_items_icon";
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_showcase_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_showcase_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_showcase_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_showcase_items_icon" USING "icon"::"public"."enum__pages_v_blocks_showcase_items_icon";
  ALTER TABLE "_pages_v_blocks_video_steps_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_video_steps_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_video_steps_steps_icon" USING "icon"::"public"."enum__pages_v_blocks_video_steps_steps_icon";
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_carousel_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_carousel_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_carousel_items_icon" USING "icon"::"public"."enum__pages_v_blocks_carousel_items_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_app_promo_chips" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_chips_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_chips_icon";
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_app_promo_features_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_app_promo_features" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_app_promo_features_icon" USING "icon"::"public"."enum__pages_v_blocks_app_promo_features_icon";
  ALTER TABLE "_pages_v_blocks_spotlight" ALTER COLUMN "button_icon" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_spotlight" ALTER COLUMN "button_icon" SET DEFAULT 'smartphone'::text;
  DROP TYPE "public"."enum__pages_v_blocks_spotlight_button_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_spotlight" ALTER COLUMN "button_icon" SET DEFAULT 'smartphone'::"public"."enum__pages_v_blocks_spotlight_button_icon";
  ALTER TABLE "_pages_v_blocks_spotlight" ALTER COLUMN "button_icon" SET DATA TYPE "public"."enum__pages_v_blocks_spotlight_button_icon" USING "button_icon"::"public"."enum__pages_v_blocks_spotlight_button_icon";
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_pages_v_blocks_cards_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_cards_items_icon" USING "icon"::"public"."enum__pages_v_blocks_cards_items_icon";
  ALTER TABLE "help_topics" ALTER COLUMN "icon_name" SET DATA TYPE text;
  DROP TYPE "public"."enum_help_topics_icon_name";
  CREATE TYPE "public"."enum_help_topics_icon_name" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'receipt-text', 'monitor-smartphone', 'gauge', 'shopping-bag', 'truck', 'smartphone-charging', 'scan-barcode', 'nfc', 'wallet-cards', 'hand-coins', 'trending-up', 'handshake', 'shield-alert', 'badge-percent', 'coins', 'calendar-check', 'refresh-cw', 'gem', 'repeat');
  ALTER TABLE "help_topics" ALTER COLUMN "icon_name" SET DATA TYPE "public"."enum_help_topics_icon_name" USING "icon_name"::"public"."enum_help_topics_icon_name";
  ALTER TABLE "_help_topics_v" ALTER COLUMN "version_icon_name" SET DATA TYPE text;
  DROP TYPE "public"."enum__help_topics_v_version_icon_name";
  CREATE TYPE "public"."enum__help_topics_v_version_icon_name" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check', 'receipt-text', 'monitor-smartphone', 'gauge', 'shopping-bag', 'truck', 'smartphone-charging', 'scan-barcode', 'nfc', 'wallet-cards', 'hand-coins', 'trending-up', 'handshake', 'shield-alert', 'badge-percent', 'coins', 'calendar-check', 'refresh-cw', 'gem', 'repeat');
  ALTER TABLE "_help_topics_v" ALTER COLUMN "version_icon_name" SET DATA TYPE "public"."enum__help_topics_v_version_icon_name" USING "version_icon_name"::"public"."enum__help_topics_v_version_icon_name";
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_nav_items_mega_categories_items_icon";
  CREATE TYPE "public"."enum_header_nav_items_mega_categories_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "header_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_header_nav_items_mega_categories_items_icon" USING "icon"::"public"."enum_header_nav_items_mega_categories_items_icon";
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_header_promo_icon";
  CREATE TYPE "public"."enum_header_promo_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "header" ALTER COLUMN "promo_icon" SET DATA TYPE "public"."enum_header_promo_icon" USING "promo_icon"::"public"."enum_header_promo_icon";
  ALTER TABLE "_header_v_version_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon";
  CREATE TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_header_v_version_nav_items_mega_categories_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__header_v_version_nav_items_mega_categories_items_icon" USING "icon"::"public"."enum__header_v_version_nav_items_mega_categories_items_icon";
  ALTER TABLE "_header_v" ALTER COLUMN "version_promo_icon" SET DATA TYPE text;
  DROP TYPE "public"."enum__header_v_version_promo_icon";
  CREATE TYPE "public"."enum__header_v_version_promo_icon" AS ENUM('credit-card', 'qr-code', 'wallet', 'piggy-bank', 'banknote', 'receipt', 'smartphone', 'shield-check', 'car', 'percent', 'gift', 'arrow-left-right', 'clock', 'landmark', 'wrench', 'dollar-sign', 'check', 'bar-chart', 'briefcase', 'users', 'id-card', 'heart', 'lock', 'laptop', 'accessibility', 'triangle-alert', 'diamond', 'tooth', 'bell', 'circle-check');
  ALTER TABLE "_header_v" ALTER COLUMN "version_promo_icon" SET DATA TYPE "public"."enum__header_v_version_promo_icon" USING "version_promo_icon"::"public"."enum__header_v_version_promo_icon";
  ALTER TABLE "pages_blocks_faq_tabs" DROP COLUMN "expand_all";
  ALTER TABLE "pages" DROP COLUMN "hero_header_tone";
  ALTER TABLE "pages" DROP COLUMN "hero_photo_cover";
  ALTER TABLE "_pages_v_blocks_faq_tabs" DROP COLUMN "expand_all";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_header_tone";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_photo_cover";
  DROP TYPE "public"."enum_pages_blocks_benefits_items_icon";
  DROP TYPE "public"."enum_pages_blocks_benefits_items_tone";
  DROP TYPE "public"."enum_pages_blocks_benefits_layout";
  DROP TYPE "public"."enum_pages_blocks_benefits_link_type";
  DROP TYPE "public"."enum_pages_blocks_intro_link_type";
  DROP TYPE "public"."enum_pages_blocks_steps_panel_link_type";
  DROP TYPE "public"."enum_pages_blocks_photo_banner_items_icon";
  DROP TYPE "public"."enum_pages_blocks_photo_banner_link_type";
  DROP TYPE "public"."enum_pages_blocks_media_tabs_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_media_tabs_image_side";
  DROP TYPE "public"."enum_pages_blocks_support_channels_lines_link_type";
  DROP TYPE "public"."enum_pages_blocks_support_channels_icon";
  DROP TYPE "public"."enum_pages_blocks_support_channels_link_type";
  DROP TYPE "public"."enum_pages_blocks_support_link_type";
  DROP TYPE "public"."enum_pages_hero_header_tone";
  DROP TYPE "public"."enum__pages_v_blocks_benefits_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_benefits_items_tone";
  DROP TYPE "public"."enum__pages_v_blocks_benefits_layout";
  DROP TYPE "public"."enum__pages_v_blocks_benefits_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_intro_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_steps_panel_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_photo_banner_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_photo_banner_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_media_tabs_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_media_tabs_image_side";
  DROP TYPE "public"."enum__pages_v_blocks_support_channels_lines_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_support_channels_icon";
  DROP TYPE "public"."enum__pages_v_blocks_support_channels_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_support_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_header_tone";`)
}
