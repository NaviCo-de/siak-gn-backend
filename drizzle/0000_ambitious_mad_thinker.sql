CREATE TYPE "public"."role" AS ENUM('MAHASISWA', 'DOSEN');--> statement-breakpoint
CREATE TABLE "Users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nama" varchar NOT NULL,
	"email" varchar NOT NULL,
	"password" varchar NOT NULL,
	"role" "role" NOT NULL,
	CONSTRAINT "Users_email_unique" UNIQUE("email")
);
