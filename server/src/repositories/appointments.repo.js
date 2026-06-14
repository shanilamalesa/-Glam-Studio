const pool = require('../../db/pool');

async function createAppointment({ phone, serviceId, stylistId, date, time }) {
  const result = await pool.query(
    `INSERT INTO appointments (phone, service_id, stylist_id, appointment_date, appointment_time)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [phone, serviceId, stylistId, date, time]
  );
  return result.rows[0];
}

async function getAllAppointments() {
  const result = await pool.query(
    `SELECT a.id, a.phone, a.appointment_date, a.appointment_time, a.status,
            s.name AS service, st.name AS stylist
     FROM appointments a
     JOIN services s ON a.service_id = s.id
     JOIN stylists st ON a.stylist_id = st.id
     ORDER BY a.created_at DESC`
  );
  return result.rows;
}

async function updateAppointmentStatus(id, status) {
  const result = await pool.query(
    'UPDATE appointments SET status = $1 WHERE id = $2 RETURNING *',
    [status, id]
  );
  return result.rows[0];
}

module.exports = { createAppointment, getAllAppointments, updateAppointmentStatus };