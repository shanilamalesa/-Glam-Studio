//it talks directly to the database

const pool = require('../../db/pool');

async function getAllServices() {
  const result = await pool.query(
    'SELECT id, name, price, duration_minutes FROM services ORDER BY name'
  );
  return result.rows;
}

module.exports = { getAllServices };