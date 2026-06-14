const pool = require('../../db/pool');

async function getAllStylists() {
  const result = await pool.query(
    'SELECT id, name, available FROM stylists ORDER BY name'
  );
  return result.rows;
}

module.exports = { getAllStylists };