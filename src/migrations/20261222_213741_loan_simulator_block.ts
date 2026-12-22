import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * The loan simulator moves from a group inside the hero (`hero.simulator`) to its own page block
 * (`loanSimulator`, src/blocks/LoanSimulator). Generated, then edited so that no page loses it:
 *
 * - the block is created for every page (and every saved version) that had the simulator turned
 *   on, as the first block of the layout, right after the hero, with the same texts, numbers and
 *   button (an internal-page button keeps its link too);
 * - the other blocks of those pages are pushed one position down, and so are the paths of their
 *   relationships (`layout.<position>...`), which Payload reads by position;
 * - pages that had it turned off lose the old (unused) values, as the hero columns are dropped.
 *
 * `down` does the reverse. Written without backslashes on purpose: they do not survive the
 * template string.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_loan_simulator_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_loan_simulator_button_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_loan_simulator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"question" varchar,
  	"example" varchar,
  	"result_label" varchar,
  	"result_value" varchar,
  	"margin_percent" numeric,
  	"monthly_rate_percent" numeric,
  	"term_months" numeric,
  	"button_type" "enum_pages_blocks_loan_simulator_button_type" DEFAULT 'reference',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_loan_simulator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"question" varchar,
  	"example" varchar,
  	"result_label" varchar,
  	"result_value" varchar,
  	"margin_percent" numeric,
  	"monthly_rate_percent" numeric,
  	"term_months" numeric,
  	"button_type" "enum__pages_v_blocks_loan_simulator_button_type" DEFAULT 'reference',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_loan_simulator" ADD CONSTRAINT "pages_blocks_loan_simulator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_loan_simulator" ADD CONSTRAINT "_pages_v_blocks_loan_simulator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_loan_simulator_order_idx" ON "pages_blocks_loan_simulator" USING btree ("_order");
  CREATE INDEX "pages_blocks_loan_simulator_parent_id_idx" ON "pages_blocks_loan_simulator" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_loan_simulator_path_idx" ON "pages_blocks_loan_simulator" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_loan_simulator_order_idx" ON "_pages_v_blocks_loan_simulator" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_loan_simulator_parent_id_idx" ON "_pages_v_blocks_loan_simulator" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_loan_simulator_path_idx" ON "_pages_v_blocks_loan_simulator" USING btree ("_path");
  DO $$
  DECLARE tbl text;
  BEGIN
    CREATE TEMP TABLE sim_pages ON COMMIT DROP AS
      SELECT "id" FROM "pages"
      WHERE "hero_simulator_enabled" IS TRUE
        AND ("hero_simulator_title" IS NOT NULL OR "hero_simulator_question" IS NOT NULL);
    CREATE TEMP TABLE sim_versions ON COMMIT DROP AS
      SELECT "id" FROM "_pages_v"
      WHERE "version_hero_simulator_enabled" IS TRUE
        AND ("version_hero_simulator_title" IS NOT NULL OR "version_hero_simulator_question" IS NOT NULL);

    -- Make room at the top of the layout.
    FOR tbl IN SELECT table_name FROM information_schema.columns
      WHERE table_schema = 'public' AND column_name = '_path'
        AND table_name LIKE 'pages_blocks_%' AND table_name <> 'pages_blocks_loan_simulator'
    LOOP
      EXECUTE format('UPDATE %I SET "_order" = "_order" + 1 WHERE "_path" = %L AND "_parent_id" IN (SELECT "id" FROM sim_pages)', tbl, 'layout');
    END LOOP;
    FOR tbl IN SELECT table_name FROM information_schema.columns
      WHERE table_schema = 'public' AND column_name = '_path'
        AND table_name LIKE '_pages_v_blocks_%' AND table_name <> '_pages_v_blocks_loan_simulator'
    LOOP
      EXECUTE format('UPDATE %I SET "_order" = "_order" + 1 WHERE "_path" = %L AND "_parent_id" IN (SELECT "id" FROM sim_versions)', tbl, 'version.layout');
    END LOOP;

    UPDATE "pages_rels" SET "path" = 'layout.' || (substring("path" from '^layout[.]([0-9]+)[.]')::int + 1) || '.' || substring("path" from '^layout[.][0-9]+[.](.*)$')
      WHERE "path" ~ '^layout[.][0-9]+[.]' AND "parent_id" IN (SELECT "id" FROM sim_pages);
    UPDATE "_pages_v_rels" SET "path" = 'version.layout.' || (substring("path" from '^version[.]layout[.]([0-9]+)[.]')::int + 1) || '.' || substring("path" from '^version[.]layout[.][0-9]+[.](.*)$')
      WHERE "path" ~ '^version[.]layout[.][0-9]+[.]' AND "parent_id" IN (SELECT "id" FROM sim_versions);

    -- The block, first in the layout.
    INSERT INTO "pages_blocks_loan_simulator"
      ("_order", "_parent_id", "_path", "id", "title", "question", "example", "result_label", "result_value",
       "margin_percent", "monthly_rate_percent", "term_months", "button_type", "button_new_tab", "button_url", "button_label")
    SELECT 1, p."id", 'layout', substr(md5(random()::text || clock_timestamp()::text || p."id"::text), 1, 24),
      p."hero_simulator_title", p."hero_simulator_question", p."hero_simulator_example", p."hero_simulator_result_label",
      p."hero_simulator_result_value", p."hero_simulator_margin_percent", p."hero_simulator_monthly_rate_percent",
      p."hero_simulator_term_months", p."hero_simulator_button_type"::text::"enum_pages_blocks_loan_simulator_button_type",
      p."hero_simulator_button_new_tab", p."hero_simulator_button_url", p."hero_simulator_button_label"
    FROM "pages" p WHERE p."id" IN (SELECT "id" FROM sim_pages);
    INSERT INTO "_pages_v_blocks_loan_simulator"
      ("_order", "_parent_id", "_path", "title", "question", "example", "result_label", "result_value",
       "margin_percent", "monthly_rate_percent", "term_months", "button_type", "button_new_tab", "button_url", "button_label", "_uuid")
    SELECT 1, v."id", 'version.layout',
      v."version_hero_simulator_title", v."version_hero_simulator_question", v."version_hero_simulator_example", v."version_hero_simulator_result_label",
      v."version_hero_simulator_result_value", v."version_hero_simulator_margin_percent", v."version_hero_simulator_monthly_rate_percent",
      v."version_hero_simulator_term_months", v."version_hero_simulator_button_type"::text::"enum__pages_v_blocks_loan_simulator_button_type",
      v."version_hero_simulator_button_new_tab", v."version_hero_simulator_button_url", v."version_hero_simulator_button_label",
      md5(random()::text || clock_timestamp()::text || v."id"::text)
    FROM "_pages_v" v WHERE v."id" IN (SELECT "id" FROM sim_versions);

    -- A button that points to a page of the site keeps its relationship.
    UPDATE "pages_rels" SET "path" = 'layout.0.button.reference'
      WHERE "path" = 'hero.simulator.button.reference' AND "parent_id" IN (SELECT "id" FROM sim_pages);
    UPDATE "_pages_v_rels" SET "path" = 'version.layout.0.button.reference'
      WHERE "path" = 'version.hero.simulator.button.reference' AND "parent_id" IN (SELECT "id" FROM sim_versions);
  END $$;
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_enabled";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_title";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_question";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_example";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_result_label";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_result_value";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_margin_percent";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_monthly_rate_percent";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_term_months";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_type";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_new_tab";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_url";
  ALTER TABLE "pages" DROP COLUMN "hero_simulator_button_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_enabled";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_question";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_example";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_result_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_result_value";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_margin_percent";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_monthly_rate_percent";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_term_months";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_type";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_new_tab";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_simulator_button_label";
  DROP TYPE "public"."enum_pages_hero_simulator_button_type";
  DROP TYPE "public"."enum__pages_v_version_hero_simulator_button_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_simulator_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_simulator_button_type" AS ENUM('reference', 'custom');
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_enabled" boolean;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_question" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_example" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_result_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_result_value" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_margin_percent" numeric;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_monthly_rate_percent" numeric;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_term_months" numeric;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_type" "enum_pages_hero_simulator_button_type" DEFAULT 'reference';
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_new_tab" boolean;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "hero_simulator_button_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_enabled" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_question" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_example" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_result_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_result_value" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_margin_percent" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_monthly_rate_percent" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_term_months" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_type" "enum__pages_v_version_hero_simulator_button_type" DEFAULT 'reference';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_new_tab" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_simulator_button_label" varchar;
  DO $$
  DECLARE tbl text;
  BEGIN
    -- First simulator block of each page (and version) and its 1-based position in the layout.
    CREATE TEMP TABLE sim_pages ON COMMIT DROP AS
      SELECT DISTINCT ON ("_parent_id") "_parent_id" AS "id", "_order" AS "ord" FROM "pages_blocks_loan_simulator"
      WHERE "_path" = 'layout' ORDER BY "_parent_id", "_order";
    CREATE TEMP TABLE sim_versions ON COMMIT DROP AS
      SELECT DISTINCT ON ("_parent_id") "_parent_id" AS "id", "_order" AS "ord" FROM "_pages_v_blocks_loan_simulator"
      WHERE "_path" = 'version.layout' ORDER BY "_parent_id", "_order";

    -- It goes back to the hero.
    UPDATE "pages" p SET "hero_simulator_enabled" = true, "hero_simulator_title" = b."title", "hero_simulator_question" = b."question",
      "hero_simulator_example" = b."example", "hero_simulator_result_label" = b."result_label", "hero_simulator_result_value" = b."result_value",
      "hero_simulator_margin_percent" = b."margin_percent", "hero_simulator_monthly_rate_percent" = b."monthly_rate_percent",
      "hero_simulator_term_months" = b."term_months", "hero_simulator_button_type" = b."button_type"::text::"enum_pages_hero_simulator_button_type",
      "hero_simulator_button_new_tab" = b."button_new_tab", "hero_simulator_button_url" = b."button_url", "hero_simulator_button_label" = b."button_label"
    FROM sim_pages sp
    JOIN "pages_blocks_loan_simulator" b ON b."_parent_id" = sp."id" AND b."_path" = 'layout' AND b."_order" = sp."ord"
    WHERE p."id" = sp."id";
    UPDATE "_pages_v" v SET "version_hero_simulator_enabled" = true, "version_hero_simulator_title" = b."title", "version_hero_simulator_question" = b."question",
      "version_hero_simulator_example" = b."example", "version_hero_simulator_result_label" = b."result_label", "version_hero_simulator_result_value" = b."result_value",
      "version_hero_simulator_margin_percent" = b."margin_percent", "version_hero_simulator_monthly_rate_percent" = b."monthly_rate_percent",
      "version_hero_simulator_term_months" = b."term_months", "version_hero_simulator_button_type" = b."button_type"::text::"enum__pages_v_version_hero_simulator_button_type",
      "version_hero_simulator_button_new_tab" = b."button_new_tab", "version_hero_simulator_button_url" = b."button_url", "version_hero_simulator_button_label" = b."button_label"
    FROM sim_versions sp
    JOIN "_pages_v_blocks_loan_simulator" b ON b."_parent_id" = sp."id" AND b."_path" = 'version.layout' AND b."_order" = sp."ord"
    WHERE v."id" = sp."id";

    -- Its button's relationship, then the simulator blocks.
    UPDATE "pages_rels" r SET "path" = 'hero.simulator.button.reference' FROM sim_pages sp
      WHERE r."parent_id" = sp."id" AND r."path" = 'layout.' || (sp."ord" - 1) || '.button.reference';
    UPDATE "_pages_v_rels" r SET "path" = 'version.hero.simulator.button.reference' FROM sim_versions sp
      WHERE r."parent_id" = sp."id" AND r."path" = 'version.layout.' || (sp."ord" - 1) || '.button.reference';
    DELETE FROM "pages_blocks_loan_simulator" WHERE "_path" = 'layout';
    DELETE FROM "_pages_v_blocks_loan_simulator" WHERE "_path" = 'version.layout';

    -- Close the gap: the blocks after it move up, and so do the paths of their relationships.
    FOR tbl IN SELECT table_name FROM information_schema.columns
      WHERE table_schema = 'public' AND column_name = '_path'
        AND table_name LIKE 'pages_blocks_%' AND table_name <> 'pages_blocks_loan_simulator'
    LOOP
      EXECUTE format('UPDATE %I t SET "_order" = t."_order" - 1 FROM sim_pages sp WHERE t."_path" = %L AND t."_parent_id" = sp."id" AND t."_order" > sp."ord"', tbl, 'layout');
    END LOOP;
    FOR tbl IN SELECT table_name FROM information_schema.columns
      WHERE table_schema = 'public' AND column_name = '_path'
        AND table_name LIKE '_pages_v_blocks_%' AND table_name <> '_pages_v_blocks_loan_simulator'
    LOOP
      EXECUTE format('UPDATE %I t SET "_order" = t."_order" - 1 FROM sim_versions sp WHERE t."_path" = %L AND t."_parent_id" = sp."id" AND t."_order" > sp."ord"', tbl, 'version.layout');
    END LOOP;
    UPDATE "pages_rels" r SET "path" = 'layout.' || (substring(r."path" from '^layout[.]([0-9]+)[.]')::int - 1) || '.' || substring(r."path" from '^layout[.][0-9]+[.](.*)$')
      FROM sim_pages sp WHERE r."parent_id" = sp."id" AND r."path" ~ '^layout[.][0-9]+[.]' AND substring(r."path" from '^layout[.]([0-9]+)[.]')::int >= sp."ord";
    UPDATE "_pages_v_rels" r SET "path" = 'version.layout.' || (substring(r."path" from '^version[.]layout[.]([0-9]+)[.]')::int - 1) || '.' || substring(r."path" from '^version[.]layout[.][0-9]+[.](.*)$')
      FROM sim_versions sp WHERE r."parent_id" = sp."id" AND r."path" ~ '^version[.]layout[.][0-9]+[.]' AND substring(r."path" from '^version[.]layout[.]([0-9]+)[.]')::int >= sp."ord";
  END $$;
  DROP TABLE "pages_blocks_loan_simulator" CASCADE;
  DROP TABLE "_pages_v_blocks_loan_simulator" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_loan_simulator_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_loan_simulator_button_type";`)
}
