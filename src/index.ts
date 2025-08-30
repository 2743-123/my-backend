import express, { Request, Response } from "express";
import { Sequelize } from "sequelize";

const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL connect
const sequelize = new Sequelize("mydb", "postgres", "As2743@123", {
  host: "localhost",
  dialect: "postgres",
});

app.get("/", (req: Request, res: Response) => {
  res.send("Backend is running with TypeScript + PostgreSQL 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Test DB connection
sequelize.authenticate()
  .then(() => console.log("✅ Database connected..."))
  .catch(err => console.error("❌ DB connection error: ", err));