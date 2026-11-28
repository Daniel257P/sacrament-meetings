import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

/** Looks up a user by email (case-insensitive). Returns null when there is no match. */
export async function getUserByEmail(email: string): Promise<User | null> {
  const rows = await sql`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE lower(email) = lower(${email})
    LIMIT 1
  `;
  return (rows[0] as User | undefined) ?? null;
}
