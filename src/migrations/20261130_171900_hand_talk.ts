import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_tenants_hand_talk_avatar" AS ENUM('MAYA', 'HUGO');
  ALTER TABLE "tenants" ADD COLUMN "hand_talk_token" varchar;
  ALTER TABLE "tenants" ADD COLUMN "hand_talk_avatar" "enum_tenants_hand_talk_avatar" DEFAULT 'MAYA';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "tenants" DROP COLUMN "hand_talk_token";
  ALTER TABLE "tenants" DROP COLUMN "hand_talk_avatar";
  DROP TYPE "public"."enum_tenants_hand_talk_avatar";`)
}
