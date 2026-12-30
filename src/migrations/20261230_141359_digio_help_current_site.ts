import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "help_base_url" varchar;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "help_base_url" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "help_base_url";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "help_base_url";`)
}
