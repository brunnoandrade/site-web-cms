import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "hero_simulator_margin_percent" numeric;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_monthly_rate_percent" numeric;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_term_months" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_margin_percent" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_monthly_rate_percent" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_term_months" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP COLUMN "hero_simulator_margin_percent";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_monthly_rate_percent";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_term_months";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_margin_percent";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_monthly_rate_percent";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_term_months";`)
}
