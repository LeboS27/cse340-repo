import pg from 'pg';

const { Pool } = pg;

let pool;

const getPool = () => {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DB_URL,
      ssl: { rejectUnauthorized: false }
    });
  }
  return pool;
};

export default {
  query: (text, params) => getPool().query(text, params)
};
