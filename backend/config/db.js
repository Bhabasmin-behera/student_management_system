const { Pool, Client } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.on("connect", () => {
    console.log("PostgreSQL connected successfuly");
    console.log("connected successfully")

});

const originalQuery = pool.query;

pool.query = async (...args) => {
    console.log("SQL:", args[0]);     // Query text
    console.log("Params:", args[1]);  // Values
    return originalQuery.apply(pool, args);
};

console.log("db connected successfully");
module.exports = pool;