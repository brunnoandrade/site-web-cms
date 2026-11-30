import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "faq_search" boolean;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "faq_search" boolean;
  ALTER TABLE "help_topics" ADD COLUMN "icon_id" integer;
  ALTER TABLE "_help_topics_v" ADD COLUMN "version_icon_id" integer;
  ALTER TABLE "help_topics" ADD CONSTRAINT "help_topics_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_help_topics_v" ADD CONSTRAINT "_help_topics_v_version_icon_id_media_id_fk" FOREIGN KEY ("version_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "help_topics_icon_idx" ON "help_topics" USING btree ("icon_id");
  CREATE INDEX "_help_topics_v_version_version_icon_idx" ON "_help_topics_v" USING btree ("version_icon_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "help_topics" DROP CONSTRAINT "help_topics_icon_id_media_id_fk";
  
  ALTER TABLE "_help_topics_v" DROP CONSTRAINT "_help_topics_v_version_icon_id_media_id_fk";
  
  DROP INDEX "help_topics_icon_idx";
  DROP INDEX "_help_topics_v_version_version_icon_idx";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "faq_search";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "faq_search";
  ALTER TABLE "help_topics" DROP COLUMN "icon_id";
  ALTER TABLE "_help_topics_v" DROP COLUMN "version_icon_id";`)
}
