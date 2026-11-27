import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "last_changed_by_id" integer;
  ALTER TABLE "pages" ADD COLUMN "last_changed_by_name" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_last_changed_by_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_last_changed_by_name" varchar;
  ALTER TABLE "posts" ADD COLUMN "last_changed_by_id" integer;
  ALTER TABLE "posts" ADD COLUMN "last_changed_by_name" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_last_changed_by_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_last_changed_by_name" varchar;
  ALTER TABLE "help_topics" ADD COLUMN "last_changed_by_id" integer;
  ALTER TABLE "help_topics" ADD COLUMN "last_changed_by_name" varchar;
  ALTER TABLE "_help_topics_v" ADD COLUMN "version_last_changed_by_id" integer;
  ALTER TABLE "_help_topics_v" ADD COLUMN "version_last_changed_by_name" varchar;
  ALTER TABLE "header" ADD COLUMN "last_changed_by_id" integer;
  ALTER TABLE "header" ADD COLUMN "last_changed_by_name" varchar;
  ALTER TABLE "_header_v" ADD COLUMN "version_last_changed_by_id" integer;
  ALTER TABLE "_header_v" ADD COLUMN "version_last_changed_by_name" varchar;
  ALTER TABLE "footer" ADD COLUMN "last_changed_by_id" integer;
  ALTER TABLE "footer" ADD COLUMN "last_changed_by_name" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_last_changed_by_id" integer;
  ALTER TABLE "_footer_v" ADD COLUMN "version_last_changed_by_name" varchar;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_last_changed_by_id_users_id_fk" FOREIGN KEY ("last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_last_changed_by_id_users_id_fk" FOREIGN KEY ("version_last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_last_changed_by_id_users_id_fk" FOREIGN KEY ("last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_last_changed_by_id_users_id_fk" FOREIGN KEY ("version_last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "help_topics" ADD CONSTRAINT "help_topics_last_changed_by_id_users_id_fk" FOREIGN KEY ("last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_help_topics_v" ADD CONSTRAINT "_help_topics_v_version_last_changed_by_id_users_id_fk" FOREIGN KEY ("version_last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_last_changed_by_id_users_id_fk" FOREIGN KEY ("last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_header_v" ADD CONSTRAINT "_header_v_version_last_changed_by_id_users_id_fk" FOREIGN KEY ("version_last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_last_changed_by_id_users_id_fk" FOREIGN KEY ("last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_footer_v" ADD CONSTRAINT "_footer_v_version_last_changed_by_id_users_id_fk" FOREIGN KEY ("version_last_changed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_last_changed_by_idx" ON "pages" USING btree ("last_changed_by_id");
  CREATE INDEX "_pages_v_version_version_last_changed_by_idx" ON "_pages_v" USING btree ("version_last_changed_by_id");
  CREATE INDEX "posts_last_changed_by_idx" ON "posts" USING btree ("last_changed_by_id");
  CREATE INDEX "_posts_v_version_version_last_changed_by_idx" ON "_posts_v" USING btree ("version_last_changed_by_id");
  CREATE INDEX "help_topics_last_changed_by_idx" ON "help_topics" USING btree ("last_changed_by_id");
  CREATE INDEX "_help_topics_v_version_version_last_changed_by_idx" ON "_help_topics_v" USING btree ("version_last_changed_by_id");
  CREATE INDEX "header_last_changed_by_idx" ON "header" USING btree ("last_changed_by_id");
  CREATE INDEX "_header_v_version_version_last_changed_by_idx" ON "_header_v" USING btree ("version_last_changed_by_id");
  CREATE INDEX "footer_last_changed_by_idx" ON "footer" USING btree ("last_changed_by_id");
  CREATE INDEX "_footer_v_version_version_last_changed_by_idx" ON "_footer_v" USING btree ("version_last_changed_by_id");`)

  // Menus and footers that existed before drafts get their first version (the preview reads
  // versions, so a document without one would not show there). Runs here, not in the drafts
  // migration, because the Local API needs the author columns created above. If a later change adds
  // fields to header or footer, move this block to that migration.
  for (const collection of ['header', 'footer'] as const) {
    const { rows } = await db.execute(
      sql.raw(
        `SELECT "id" FROM "${collection}" WHERE "id" NOT IN
           (SELECT "parent_id" FROM "_${collection}_v" WHERE "parent_id" IS NOT NULL);`,
      ),
    )
    for (const { id } of rows as { id: number }[]) {
      await payload.update({
        collection,
        id,
        data: { _status: 'published' },
        depth: 0,
        context: { disableRevalidate: true },
        req,
      })
    }
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP CONSTRAINT "pages_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "help_topics" DROP CONSTRAINT "help_topics_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "_help_topics_v" DROP CONSTRAINT "_help_topics_v_version_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "header" DROP CONSTRAINT "header_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "_header_v" DROP CONSTRAINT "_header_v_version_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "footer" DROP CONSTRAINT "footer_last_changed_by_id_users_id_fk";
  
  ALTER TABLE "_footer_v" DROP CONSTRAINT "_footer_v_version_last_changed_by_id_users_id_fk";
  
  DROP INDEX "pages_last_changed_by_idx";
  DROP INDEX "_pages_v_version_version_last_changed_by_idx";
  DROP INDEX "posts_last_changed_by_idx";
  DROP INDEX "_posts_v_version_version_last_changed_by_idx";
  DROP INDEX "help_topics_last_changed_by_idx";
  DROP INDEX "_help_topics_v_version_version_last_changed_by_idx";
  DROP INDEX "header_last_changed_by_idx";
  DROP INDEX "_header_v_version_version_last_changed_by_idx";
  DROP INDEX "footer_last_changed_by_idx";
  DROP INDEX "_footer_v_version_version_last_changed_by_idx";
  ALTER TABLE "pages" DROP COLUMN "last_changed_by_id";
  ALTER TABLE "pages" DROP COLUMN "last_changed_by_name";
  ALTER TABLE "_pages_v" DROP COLUMN "version_last_changed_by_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_last_changed_by_name";
  ALTER TABLE "posts" DROP COLUMN "last_changed_by_id";
  ALTER TABLE "posts" DROP COLUMN "last_changed_by_name";
  ALTER TABLE "_posts_v" DROP COLUMN "version_last_changed_by_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_last_changed_by_name";
  ALTER TABLE "help_topics" DROP COLUMN "last_changed_by_id";
  ALTER TABLE "help_topics" DROP COLUMN "last_changed_by_name";
  ALTER TABLE "_help_topics_v" DROP COLUMN "version_last_changed_by_id";
  ALTER TABLE "_help_topics_v" DROP COLUMN "version_last_changed_by_name";
  ALTER TABLE "header" DROP COLUMN "last_changed_by_id";
  ALTER TABLE "header" DROP COLUMN "last_changed_by_name";
  ALTER TABLE "_header_v" DROP COLUMN "version_last_changed_by_id";
  ALTER TABLE "_header_v" DROP COLUMN "version_last_changed_by_name";
  ALTER TABLE "footer" DROP COLUMN "last_changed_by_id";
  ALTER TABLE "footer" DROP COLUMN "last_changed_by_name";
  ALTER TABLE "_footer_v" DROP COLUMN "version_last_changed_by_id";
  ALTER TABLE "_footer_v" DROP COLUMN "version_last_changed_by_name";`)
}
