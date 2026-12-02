import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_blog_migrations_mode" AS ENUM('simulate', 'migrate');
  CREATE TYPE "public"."enum_blog_migrations_status" AS ENUM('running', 'succeeded', 'completed-with-problems', 'failed', 'interrupted');
  CREATE TABLE "blog_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"mode" "enum_blog_migrations_mode" NOT NULL,
  	"force" boolean DEFAULT false,
  	"status" "enum_blog_migrations_status" DEFAULT 'running' NOT NULL,
  	"started_by_id" integer,
  	"finished_at" timestamp(3) with time zone,
  	"log" varchar,
  	"report" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "blog_migrations_id" integer;
  ALTER TABLE "blog_migrations" ADD CONSTRAINT "blog_migrations_started_by_id_users_id_fk" FOREIGN KEY ("started_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "blog_migrations_started_by_idx" ON "blog_migrations" USING btree ("started_by_id");
  CREATE INDEX "blog_migrations_updated_at_idx" ON "blog_migrations" USING btree ("updated_at");
  CREATE INDEX "blog_migrations_created_at_idx" ON "blog_migrations" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_migrations_fk" FOREIGN KEY ("blog_migrations_id") REFERENCES "public"."blog_migrations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_blog_migrations_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_migrations_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "blog_migrations" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "blog_migrations" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_blog_migrations_fk";
  
  DROP INDEX "payload_locked_documents_rels_blog_migrations_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "blog_migrations_id";
  DROP TYPE "public"."enum_blog_migrations_mode";
  DROP TYPE "public"."enum_blog_migrations_status";`)
}
