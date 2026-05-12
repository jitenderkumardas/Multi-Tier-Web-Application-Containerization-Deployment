const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
  host: process.env.DB_HOST,
  user: "postgres",
  password: "postgres",
  database: "testdb",
  port: 5432,
});

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to Postgres");
  } catch (err) {
    console.log("DB not ready, retrying...");
    setTimeout(connectDB, 3000);
  }
}

connectDB();

app.get("/", async (req, res) => {
  res.send("Backend running 🚀");
});

app.get("/db", async (req, res) => {
  const result = await client.query("SELECT NOW()");
  res.json(result.rows);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});