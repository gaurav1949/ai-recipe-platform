import pg from "pg"
import dotenv from "dotenv"
dotenv.config();
export const pool=new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "ai_recipes",
  password: "postgres",
  port: 5432,
})