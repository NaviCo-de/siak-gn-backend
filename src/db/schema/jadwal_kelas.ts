import { uuid, time, pgEnum, pgTable } from "drizzle-orm/pg-core"
import { mataKuliahTable } from "./mata_kuliah"

export const hariEnum = pgEnum("hari", ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"])

export const jadwalKelasTable = pgTable("Jadwal_Kelas", {
    id: uuid("id").primaryKey(),
    mataKuliahId: uuid("mata_kuliah_id")
                .references(() => mataKuliahTable.id)
                .notNull(),
    hari: hariEnum("hari").notNull(),
    jamMulai: time("jam_mulai").notNull(),
    jamSelesai: time("jam_selesai").notNull()
})