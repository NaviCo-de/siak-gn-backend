import { uuid, numeric, pgTable } from "drizzle-orm/pg-core"
import { usersTable } from "./users"
import { komponenPenilaianTable } from "./komponen_penilaian"

export const nilaiMahasiswaTable = pgTable("Nilai_Mahasiswa", {
    id: uuid("id").primaryKey(),
    mahasiswaId: uuid("mahasiswa_id")
                .references(() => usersTable.id)
                .notNull(),
    komponenId: uuid("komponen_id")
                .references(() => komponenPenilaianTable.id)
                .notNull(),
    nilaiAngka: numeric("nilai_angka", { precision: 5, scale: 2 }).notNull()
})