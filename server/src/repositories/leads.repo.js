const pool = require('../../db/pool');

async function createLead({ phone, category, message }) {
  const result = await pool.query(
    `INSERT INTO leads (phone, channel, category, message)
     VALUES ($1, 'ussd', $2, $3)
     RETURNING *`,
    [phone, category, message]
  );
  return result.rows[0];
}

async function getAllLeads() {
  const result = await pool.query(
    'SELECT * FROM leads ORDER BY created_at DESC'
  );
  return result.rows;
}

async function updateLeadStatus(id, status) {
  const result = await pool.query(
    'UPDATE leads SET status = $1 WHERE id = $2 RETURNING *',
    [status, id]
  );
  return result.rows[0];
}

module.exports = { createLead, getAllLeads, updateLeadStatus };