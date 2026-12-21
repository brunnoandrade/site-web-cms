import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds the `ga` (Gestão de Acessos) role to the per-property roles of a user. Hand-written:
 * ADD VALUE keeps every existing user's roles (no drop and recreate of the enum).
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TYPE "public"."enum_users_tenants_roles" ADD VALUE IF NOT EXISTS 'ga';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Postgres cannot drop a single enum value: remove `ga` from every user, then recreate the type.
  await db.execute(sql`
  DELETE FROM "users_tenants_roles" WHERE "value" = 'ga';
  ALTER TABLE "users_tenants_roles" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_tenants_roles";
  CREATE TYPE "public"."enum_users_tenants_roles" AS ENUM('admin', 'editor', 'seo');
  ALTER TABLE "users_tenants_roles" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_tenants_roles" USING "value"::"public"."enum_users_tenants_roles";`)
}
