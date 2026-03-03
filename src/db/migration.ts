import pool from "./postgres";

export const runMigrations = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      user_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      age INTEGER,
      city VARCHAR(255),
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email
    ON users(email);
  `);

  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_user_name
    ON users(user_name);
  `);

  console.log("✅ Migrations completed");
};
