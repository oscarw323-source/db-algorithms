import dotenv from "dotenv";
dotenv.config();

import pool from "./db/postgres";

const cities = [
  "Kyiv",
  "Lviv",
  "Odessa",
  "Kharkiv",
  "Dnipro",
  "Berlin",
  "London",
  "Paris",
  "New York",
  "Tokyo",
];

const generateUsers = (count: number) => {
  const users = [];
  for (let i = 1; i <= count; i++) {
    users.push({
      user_name: `user_${i}`,
      email: `user_${i}@test.com`,
      age: Math.floor(Math.random() * 50) + 18,
      city: cities[Math.floor(Math.random() * cities.length)],
    });
  }
  return users;
};

const seed = async () => {
  console.log("🌱 Seeding database...");

  await pool.query(`DELETE FROM users`);

  const users = generateUsers(10000);

  for (const user of users) {
    await pool.query(
      `INSERT INTO users (user_name, email, age, city) VALUES ($1, $2, $3, $4)`,
      [user.user_name, user.email, user.age, user.city],
    );
  }

  console.log(`✅ Inserted ${users.length} users`);
  await pool.end();
};

seed();
