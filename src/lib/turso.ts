import { createClient } from "@libsql/client/web";

if (
  !process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN ||
  !process.env.TURSO_DATABASE_URL_LOCAL
) {
  throw new Error(
    "TURSO_DATABASE_URL and TURSO_AUTH_TOKEN must be set in the environment variables.",
  );
}

export const turso = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

export async function initializeDatabase() {
  await turso.execute(`
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}
