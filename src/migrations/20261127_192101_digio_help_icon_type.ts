import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_help_topics_icon_type" AS ENUM('icon', 'image');
  CREATE TYPE "public"."enum__help_topics_v_version_icon_type" AS ENUM('icon', 'image');
  ALTER TABLE "help_topics" ADD COLUMN "icon_type" "enum_help_topics_icon_type" DEFAULT 'icon';
  ALTER TABLE "_help_topics_v" ADD COLUMN "version_icon_type" "enum__help_topics_v_version_icon_type" DEFAULT 'icon';
  -- Topics that only had an image keep showing it.
  UPDATE "help_topics" SET "icon_type" = 'image' WHERE "icon_name" IS NULL AND "icon_id" IS NOT NULL;
  UPDATE "_help_topics_v" SET "version_icon_type" = 'image' WHERE "version_icon_name" IS NULL AND "version_icon_id" IS NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "help_topics" DROP COLUMN "icon_type";
  ALTER TABLE "_help_topics_v" DROP COLUMN "version_icon_type";
  DROP TYPE "public"."enum_help_topics_icon_type";
  DROP TYPE "public"."enum__help_topics_v_version_icon_type";`)
}
