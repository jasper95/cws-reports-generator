import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "./schema";

// Parse DATABASE_URL into connection options
function parseDatabaseUrl(url: string) {
  try {
    const urlObj = new URL(url);
    return {
      host: urlObj.hostname,
      port: parseInt(urlObj.port) || 3306,
      user: urlObj.username,
      password: urlObj.password,
      database: urlObj.pathname.slice(1), // Remove leading slash
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    };
  } catch (error) {
    console.error("Invalid DATABASE_URL format:", error);
    throw new Error(
      "Invalid DATABASE_URL format. Expected: mysql://user:password@host:port/database"
    );
  }
}

// Create a connection pool for better performance
const databaseUrl = process.env.DATABASE_URL!;
const pool = mysql.createPool(parseDatabaseUrl(databaseUrl));

// Create Drizzle instance
export const db = drizzle(pool, { schema, mode: "default" });

// Keep the original query function for backward compatibility
export async function query(sql: string, params?: any[]) {
  try {
    const [rows] = await pool.execute(sql, params);
    return { rows: rows as any[] };
  } catch (error) {
    console.error("Database query error:", error);
    throw error;
  }
}

export default pool;
