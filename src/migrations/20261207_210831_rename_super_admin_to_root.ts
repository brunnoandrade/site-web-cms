import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Renames the global role `super-admin` to `root`. Hand-written: the generated migration dropped
 * and recreated the enum, which fails on databases that already have users with the old value.
 * RENAME VALUE keeps every existing user's role.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TYPE "public"."enum_users_roles" RENAME VALUE 'super-admin' TO 'root';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TYPE "public"."enum_users_roles" RENAME VALUE 'root' TO 'super-admin';`)
}
