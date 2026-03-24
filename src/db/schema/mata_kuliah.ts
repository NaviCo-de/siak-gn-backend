import { integer, uuid, varchar, pgTable, boolean} from "drizzle-orm/pg-core"
import { usersTable } from "./users"

export const mataKuliahTable = pgTable("Mata_Kuliah", {
    id: uuid("id").primaryKey().defaultRandom(),
    dosenId: uuid("dosen_id")
            .references(() => usersTable.id)
            .notNull(),
    kodeKelas: varchar("kode_kelas").notNull().unique(),
    namaKelas: varchar("nama_kelas").notNull(),
    sks: integer("sks").notNull(),
    kuota: integer("kuota").notNull(),
    isPublished: boolean("is_published").default(false).notNull(),
})