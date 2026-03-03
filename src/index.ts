import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { runPostgres } from "./db/postgres";
import { runMongo } from "./db/mongo";
import { runMigrations } from "./db/migration";

const app = express();
const port = process.env.PORT || 5002;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "✅ db-algorithms server is running" });
});

const startApp = async () => {
  if (process.env.DB_TYPE === "postgres") {
    await runPostgres();
    await runMigrations();
  } else {
    await runMongo();
  }

  app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
};

startApp();
