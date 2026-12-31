import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "whatsapp_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "whatsapp_mobile_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "whatsapp_qr_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_whatsapp_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_whatsapp_mobile_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_whatsapp_qr_id" integer;
  ALTER TABLE "footer" ADD COLUMN "whatsapp_mobile_url" varchar;
  ALTER TABLE "footer" ADD COLUMN "whatsapp_qr_id" integer;
  ALTER TABLE "_footer_v" ADD COLUMN "version_whatsapp_mobile_url" varchar;
  ALTER TABLE "_footer_v" ADD COLUMN "version_whatsapp_qr_id" integer;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_whatsapp_qr_id_media_id_fk" FOREIGN KEY ("whatsapp_qr_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_whatsapp_qr_id_media_id_fk" FOREIGN KEY ("version_whatsapp_qr_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_whatsapp_qr_id_media_id_fk" FOREIGN KEY ("whatsapp_qr_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_footer_v" ADD CONSTRAINT "_footer_v_version_whatsapp_qr_id_media_id_fk" FOREIGN KEY ("version_whatsapp_qr_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_whatsapp_whatsapp_qr_idx" ON "pages" USING btree ("whatsapp_qr_id");
  CREATE INDEX "_pages_v_version_whatsapp_version_whatsapp_qr_idx" ON "_pages_v" USING btree ("version_whatsapp_qr_id");
  CREATE INDEX "footer_whatsapp_qr_idx" ON "footer" USING btree ("whatsapp_qr_id");
  CREATE INDEX "_footer_v_version_version_whatsapp_qr_idx" ON "_footer_v" USING btree ("version_whatsapp_qr_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP CONSTRAINT "pages_whatsapp_qr_id_media_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_whatsapp_qr_id_media_id_fk";
  
  ALTER TABLE "footer" DROP CONSTRAINT "footer_whatsapp_qr_id_media_id_fk";
  
  ALTER TABLE "_footer_v" DROP CONSTRAINT "_footer_v_version_whatsapp_qr_id_media_id_fk";
  
  DROP INDEX "pages_whatsapp_whatsapp_qr_idx";
  DROP INDEX "_pages_v_version_whatsapp_version_whatsapp_qr_idx";
  DROP INDEX "footer_whatsapp_qr_idx";
  DROP INDEX "_footer_v_version_version_whatsapp_qr_idx";
  ALTER TABLE "pages" DROP COLUMN "whatsapp_url";
  ALTER TABLE "pages" DROP COLUMN "whatsapp_mobile_url";
  ALTER TABLE "pages" DROP COLUMN "whatsapp_qr_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_whatsapp_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_whatsapp_mobile_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_whatsapp_qr_id";
  ALTER TABLE "footer" DROP COLUMN "whatsapp_mobile_url";
  ALTER TABLE "footer" DROP COLUMN "whatsapp_qr_id";
  ALTER TABLE "_footer_v" DROP COLUMN "version_whatsapp_mobile_url";
  ALTER TABLE "_footer_v" DROP COLUMN "version_whatsapp_qr_id";`)
}
