import { timestamp, uuid, pgTable} from "drizzle-orm/pg-core"
import { usersTable } from "./users"
import { mataKuliahTable } from "./mata_kuliah"

export const irsTable = pgTable("Irs", {
    id: uuid("id").primaryKey(),
    mahasiswaId: uuid("mahasiswa_id")
                .references(() => usersTable.id)
                .notNull(),
    mataKuliahId: uuid("mata_kuliah_id")
                .references(() => mataKuliahTable.id)
                .notNull(),
    waktuDiambil: timestamp("waktu_diambil", { mode: "date" }).defaultNow().notNull(),
})