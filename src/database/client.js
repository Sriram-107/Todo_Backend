const dotenv = require("dotenv");
dotenv.config();
const sql = require("mssql");
// Database config (Tedious - works everywhere)
const sqlConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PWD,
  database: process.env.DB_NAME,
  server: "localhost\\SQLEXPRESS",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
};

// Global DB connection
let db = null;

// Database middleware
async function connectDB(req, res, next) {
  try {
    if (!db) {
      console.log("Connecting to database...");
      await sql.connect(sqlConfig);
      db = sql;
      console.log("✅ Database connected");

      // //   Test query
      // const test = await db.query(`SELECT * FROM MyGoals.MyGoals`);
      // console.log("Test databases:", test.recordset);
    }
    req.db = db; // Attach to request
    next();
  } catch (err) {
    console.error("DB connection failed:", err.message);
    res.status(500).json({ error: "Database unavailable" });
  }
}

module.exports = { connectDB, db };
