import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("CRITICAL ERROR: DATABASE_URL tidak ditemukan di file .env!");
}

const client = postgres(connectionString);
export const db = drizzle(client);