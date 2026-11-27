import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_tabs" ADD COLUMN "aria_label" varchar DEFAULT 'Produtos';
  ALTER TABLE "pages_blocks_carousel" ADD COLUMN "aria_label" varchar DEFAULT 'Soluções';
  ALTER TABLE "pages_blocks_carousel" ADD COLUMN "prev_label" varchar DEFAULT 'Anterior';
  ALTER TABLE "pages_blocks_carousel" ADD COLUMN "next_label" varchar DEFAULT 'Próximo';
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "aria_label" varchar DEFAULT 'Produtos';
  ALTER TABLE "_pages_v_blocks_carousel" ADD COLUMN "aria_label" varchar DEFAULT 'Soluções';
  ALTER TABLE "_pages_v_blocks_carousel" ADD COLUMN "prev_label" varchar DEFAULT 'Anterior';
  ALTER TABLE "_pages_v_blocks_carousel" ADD COLUMN "next_label" varchar DEFAULT 'Próximo';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_tabs" DROP COLUMN "aria_label";
  ALTER TABLE "pages_blocks_carousel" DROP COLUMN "aria_label";
  ALTER TABLE "pages_blocks_carousel" DROP COLUMN "prev_label";
  ALTER TABLE "pages_blocks_carousel" DROP COLUMN "next_label";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "aria_label";
  ALTER TABLE "_pages_v_blocks_carousel" DROP COLUMN "aria_label";
  ALTER TABLE "_pages_v_blocks_carousel" DROP COLUMN "prev_label";
  ALTER TABLE "_pages_v_blocks_carousel" DROP COLUMN "next_label";`)
}
