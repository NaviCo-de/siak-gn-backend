import { uuid, numeric, varchar, pgTable } from "drizzle-orm/pg-core"
import { mataKuliahTable } from "./mata_kuliah"

export const komponenPenilaianTable = pgTable("komponen_penilaian", {
    id: uuid("id").primaryKey(),
    mataKuliahId: uuid("mata_kuliah_id")
                .references(() => mataKuliahTable.id)
                .notNull(),
    namaKomponen: varchar("nama_komponen").notNull(),
    bobot: numeric("bobot", { precision: 5, scale: 2 }).notNull()
})