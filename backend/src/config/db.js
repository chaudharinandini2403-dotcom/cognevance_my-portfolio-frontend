import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const rawDbName = process.env.DB_NAME || process.env.MYSQLDATABASE || 'portfolio_db';
// Strictly validate database identifier to prevent SQL injection in DDL statements
const dbName = /^[a-zA-Z0-9_]+$/.test(rawDbName) ? rawDbName : 'portfolio_db';

const dbConfig = {
  host: process.env.DB_HOST || process.env.MYSQLHOST || 'localhost',
  user: process.env.DB_USER || process.env.MYSQLUSER || 'root',
  password: process.env.DB_PASSWORD || process.env.MYSQLPASSWORD || '',
  database: dbName,
  port: Number(process.env.DB_PORT || process.env.MYSQLPORT) || 3306,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
};

/**
 * MySQL Connection Pool Configuration
 * Configured using environment variables with safe defaults and robust pooling.
 */
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

const CREATE_MESSAGES_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS \`contact_messages\` (
    \`id\` INT AUTO_INCREMENT PRIMARY KEY,
    \`full_name\` VARCHAR(150) NOT NULL,
    \`email\` VARCHAR(255) NOT NULL,
    \`subject\` VARCHAR(255) NOT NULL,
    \`message\` TEXT NOT NULL,
    \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX \`idx_created_at\` (\`created_at\`),
    INDEX \`idx_email\` (\`email\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

/**
 * Diagnostic helper to test the database connection
 * Returns a standardized connection status object without leaking credentials.
 */
export const checkDbConnection = async () => {
  try {
    const connection = await pool.getConnection();
    try {
      await connection.ping();
      return {
        connected: true,
        message: 'Database connection established successfully'
      };
    } finally {
      connection.release();
    }
  } catch (error) {
    return {
      connected: false,
      message: 'Database connection unavailable. Verify MySQL service and environment variables',
      code: error.code || 'UNKNOWN_ERROR',
      ...(process.env.NODE_ENV !== 'production' ? { error: error.message } : {})
    };
  }
};

/**
 * Auto-initializes database and tables if connection is available.
 * Connects directly to the target database first (compatible with Railway/managed MySQL
 * where the database already exists and users may lack CREATE DATABASE privileges),
 * falling back to creating the database locally if ER_BAD_DB_ERROR occurs.
 */
export const initDatabase = async () => {
  try {
    await pool.query(CREATE_MESSAGES_TABLE_SQL);
    console.log(`✅ [Database] Schema verified: '${dbName}.contact_messages' is ready.`);
    return true;
  } catch (error) {
    if (error.code === 'ER_BAD_DB_ERROR') {
      let connection;
      try {
        connection = await mysql.createConnection({
          host: dbConfig.host,
          user: dbConfig.user,
          password: dbConfig.password,
          port: dbConfig.port,
          ssl: dbConfig.ssl
        });
        await connection.query(
          `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
        );
        await connection.query(`USE \`${dbName}\``);
        await connection.query(CREATE_MESSAGES_TABLE_SQL);
        console.log(`✅ [Database] Schema initialized: '${dbName}.contact_messages' is ready.`);
        return true;
      } catch (initErr) {
        console.warn(`⚠️ [Database] Automatic schema initialization skipped (${initErr.code || initErr.message}). Running with fallback handling.`);
        return false;
      } finally {
        if (connection) {
          await connection.end().catch(() => {});
        }
      }
    }

    console.warn(`⚠️ [Database] Automatic schema initialization skipped (${error.code || error.message}). Running with fallback handling.`);
    return false;
  }
};

export default pool;
