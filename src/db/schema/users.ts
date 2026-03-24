import { pgTable, varchar, uuid, pgEnum } from "drizzle-orm/pg-core"

export const roleEnum = pgEnum("role", ["MAHASISWA", "DOSEN"])

export const usersTable = pgTable("Users", {
    id: uuid("id").primaryKey().defaultRandom(),
    nama: varchar("nama").notNull(),
    email: varchar("email").notNull().unique(),
    password: varchar("password").notNull(),
    role: roleEnum("role").notNull()
})