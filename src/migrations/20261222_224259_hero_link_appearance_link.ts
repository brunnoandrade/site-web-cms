import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_disclaimer_link_appearance" AS ENUM('link', 'default', 'outline');
  CREATE TYPE "public"."enum__pages_v_version_hero_disclaimer_link_appearance" AS ENUM('link', 'default', 'outline');
  ALTER TYPE "public"."enum_pages_hero_links_link_appearance" ADD VALUE 'link';
  ALTER TYPE "public"."enum__pages_v_version_hero_links_link_appearance" ADD VALUE 'link';
  ALTER TABLE "pages" ALTER COLUMN "hero_disclaimer_link_type" SET DEFAULT 'custom';
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_disclaimer_link_type" SET DEFAULT 'custom';
  ALTER TABLE "pages" ADD COLUMN "hero_disclaimer_link_appearance" "enum_pages_hero_disclaimer_link_appearance" DEFAULT 'link';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_disclaimer_link_appearance" "enum__pages_v_version_hero_disclaimer_link_appearance" DEFAULT 'link';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum_pages_hero_links_link_appearance";
  CREATE TYPE "public"."enum_pages_hero_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum_pages_hero_links_link_appearance";
  ALTER TABLE "pages_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum_pages_hero_links_link_appearance" USING "link_appearance"::"public"."enum_pages_hero_links_link_appearance";
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE text;
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_appearance";
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DEFAULT 'default'::"public"."enum__pages_v_version_hero_links_link_appearance";
  ALTER TABLE "_pages_v_version_hero_links" ALTER COLUMN "link_appearance" SET DATA TYPE "public"."enum__pages_v_version_hero_links_link_appearance" USING "link_appearance"::"public"."enum__pages_v_version_hero_links_link_appearance";
  ALTER TABLE "pages" ALTER COLUMN "hero_disclaimer_link_type" SET DEFAULT 'reference';
  ALTER TABLE "_pages_v" ALTER COLUMN "version_hero_disclaimer_link_type" SET DEFAULT 'reference';
  ALTER TABLE "pages" DROP COLUMN "hero_disclaimer_link_appearance";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_disclaimer_link_appearance";
  DROP TYPE "public"."enum_pages_hero_disclaimer_link_appearance";
  DROP TYPE "public"."enum__pages_v_version_hero_disclaimer_link_appearance";`)
}
