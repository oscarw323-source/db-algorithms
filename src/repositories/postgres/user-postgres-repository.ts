import pool from "../../db/postgres";
import { UserType, DbId, UserRow } from "../../types";
import { IUserRepository } from "../interfaces/IUserRepository";

export const userRepository: IUserRepository = {
  async createUser(newUser: UserType<DbId>): Promise<UserType<DbId>> {
    await pool.query(
      `INSERT INTO users (user_name, email, age, city, created_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        newUser.userName,
        newUser.email,
        newUser.age,
        newUser.city,
        newUser.createdAt,
      ],
    );
    return newUser;
  },

  async findUserById(id: DbId): Promise<UserType<DbId> | null> {
    const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
    if (result.rows.length === 0) return null;
    return mapToUser(result.rows[0]);
  },

  async findByEmail(email: string): Promise<UserType<DbId> | null> {
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
      email,
    ]);
    if (result.rows.length === 0) return null;
    return mapToUser(result.rows[0]);
  },

  async findByUserName(userName: string): Promise<UserType<DbId> | null> {
    const result = await pool.query(
      `SELECT * FROM users WHERE user_name = $1`,
      [userName],
    );
    if (result.rows.length === 0) return null;
    return mapToUser(result.rows[0]);
  },

  async getAllUsers(): Promise<UserType<DbId>[]> {
    const result = await pool.query(
      `SELECT * FROM users ORDER BY created_at DESC`,
    );
    return result.rows.map(mapToUser);
  },

  async deleteAll(): Promise<void> {
    await pool.query(`DELETE FROM users`);
  },
};

const mapToUser = (row: UserRow): UserType<DbId> => ({
  _id: row.id,
  userName: row.user_name,
  email: row.email,
  age: row.age,
  city: row.city,
  createdAt: row.created_at,
});
