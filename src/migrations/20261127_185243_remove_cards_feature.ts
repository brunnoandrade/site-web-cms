import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Cards that still use the removed style move to the product one, or the type change fails.
  await db.execute(sql`
    UPDATE "pages_blocks_cards" SET "variant" = 'product' WHERE "variant"::text = 'feature';
    UPDATE "_pages_v_blocks_cards" SET "variant" = 'product' WHERE "variant"::text = 'feature';`)

  await db.execute(sql`
   ALTER TABLE "pages_blocks_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_cards" ALTER COLUMN "variant" SET DEFAULT 'product'::text;
  DROP TYPE "public"."enum_pages_blocks_cards_variant";
  CREATE TYPE "public"."enum_pages_blocks_cards_variant" AS ENUM('product', 'icon', 'benefits', 'shortcut');
  ALTER TABLE "pages_blocks_cards" ALTER COLUMN "variant" SET DEFAULT 'product'::"public"."enum_pages_blocks_cards_variant";
  ALTER TABLE "pages_blocks_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_cards_variant" USING "variant"::"public"."enum_pages_blocks_cards_variant";
  ALTER TABLE "_pages_v_blocks_cards" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_cards" ALTER COLUMN "variant" SET DEFAULT 'product'::text;
  DROP TYPE "public"."enum__pages_v_blocks_cards_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_cards_variant" AS ENUM('product', 'icon', 'benefits', 'shortcut');
  ALTER TABLE "_pages_v_blocks_cards" ALTER COLUMN "variant" SET DEFAULT 'product'::"public"."enum__pages_v_blocks_cards_variant";
  ALTER TABLE "_pages_v_blocks_cards" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_cards_variant" USING "variant"::"public"."enum__pages_v_blocks_cards_variant";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_cards_variant" ADD VALUE 'feature' BEFORE 'product';
  ALTER TYPE "public"."enum__pages_v_blocks_cards_variant" ADD VALUE 'feature' BEFORE 'product';`)
}
