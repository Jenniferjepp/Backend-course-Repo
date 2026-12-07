import mysql from 'mysql2/promise'

// One pool for the whole program. The values come from .env (node --env-file).
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  // DECIMAL columns come back as numbers, not strings
  decimalNumbers: true,
})

export default pool
