import { Pool, QueryResultRow } from "pg";
import { env } from "../config/env";

const pool = new Pool({
  user: env.postgres.user,
  host: env.postgres.host,
  database: env.postgres.database,
  port: env.postgres.port,
  password: env.postgres.password,
});

console.log("pool", pool);

export const db = {
  async query<T extends QueryResultRow>(
    text: string,
    params?: any[],
  ): Promise<T[]> {
    const result = await pool.query<T>(text, params);
    return result.rows;
  },
};

export default pool;
