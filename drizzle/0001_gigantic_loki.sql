CREATE TYPE "public"."hari" AS ENUM('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu');--> statement-breakpoint
CREATE TABLE "Irs" (
	"id" uuid PRIMARY KEY NOT NULL,
	"mahasiswa_id" uuid NOT NULL,
	"mata_kuliah_id" uuid NOT NULL,
	"waktu_diambil" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Jadwal_Kelas" (
	"id" uuid PRIMARY KEY NOT NULL,
	"mata_kuliah_id" uuid NOT NULL,
	"hari" "hari" NOT NULL,
	"jam_mulai" time NOT NULL,
	"jam_selesai" time NOT NULL
);
--> statement-breakpoint
CREATE TABLE "komponen_penilaian" (
	"id" uuid PRIMARY KEY NOT NULL,
	"mata_kuliah_id" uuid NOT NULL,
	"nama_komponen" varchar NOT NULL,
	"bobot" numeric(5, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Mata_Kuliah" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dosen_id" uuid NOT NULL,
	"kode_kelas" varchar NOT NULL,
	"nama_kelas" varchar NOT NULL,
	"sks" integer NOT NULL,
	"kuota" integer NOT NULL,
	"is_published" boolean DEFAULT false NOT NULL,
	CONSTRAINT "Mata_Kuliah_kode_kelas_unique" UNIQUE("kode_kelas")
);
--> statement-breakpoint
CREATE TABLE "Nilai_Mahasiswa" (
	"id" uuid PRIMARY KEY NOT NULL,
	"mahasiswa_id" uuid NOT NULL,
	"komponen_id" uuid NOT NULL,
	"nilai_angka" numeric(5, 2) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "Users" ALTER COLUMN "role" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."role";--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('Mahasiswa', 'Dosen');--> statement-breakpoint
ALTER TABLE "Users" ALTER COLUMN "role" SET DATA TYPE "public"."role" USING "role"::"public"."role";--> statement-breakpoint
ALTER TABLE "Irs" ADD CONSTRAINT "Irs_mahasiswa_id_Users_id_fk" FOREIGN KEY ("mahasiswa_id") REFERENCES "public"."Users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Irs" ADD CONSTRAINT "Irs_mata_kuliah_id_Mata_Kuliah_id_fk" FOREIGN KEY ("mata_kuliah_id") REFERENCES "public"."Mata_Kuliah"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Jadwal_Kelas" ADD CONSTRAINT "Jadwal_Kelas_mata_kuliah_id_Mata_Kuliah_id_fk" FOREIGN KEY ("mata_kuliah_id") REFERENCES "public"."Mata_Kuliah"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "komponen_penilaian" ADD CONSTRAINT "komponen_penilaian_mata_kuliah_id_Mata_Kuliah_id_fk" FOREIGN KEY ("mata_kuliah_id") REFERENCES "public"."Mata_Kuliah"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Mata_Kuliah" ADD CONSTRAINT "Mata_Kuliah_dosen_id_Users_id_fk" FOREIGN KEY ("dosen_id") REFERENCES "public"."Users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Nilai_Mahasiswa" ADD CONSTRAINT "Nilai_Mahasiswa_mahasiswa_id_Users_id_fk" FOREIGN KEY ("mahasiswa_id") REFERENCES "public"."Users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Nilai_Mahasiswa" ADD CONSTRAINT "Nilai_Mahasiswa_komponen_id_komponen_penilaian_id_fk" FOREIGN KEY ("komponen_id") REFERENCES "public"."komponen_penilaian"("id") ON DELETE no action ON UPDATE no action;