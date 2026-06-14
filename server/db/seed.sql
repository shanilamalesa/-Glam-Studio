-- Admin user (password: admin123)
INSERT INTO users (email, password_hash, role) VALUES
('owner@glamstudio.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Services
INSERT INTO services (name, price, duration_minutes) VALUES
('Braids', 1500, 120),
('Haircut', 500, 30),
('Treatment', 800, 60);

-- Stylists
INSERT INTO stylists (name, available) VALUES
('Amina', true),
('Grace', true),
('Fatuma', false);

-- Sample appointment
INSERT INTO appointments (phone, service_id, stylist_id, appointment_date, appointment_time, status)
VALUES (
  '+254700000001',
  (SELECT id FROM services WHERE name = 'Braids'),
  (SELECT id FROM stylists WHERE name = 'Amina'),
  'Monday',
  '9am',
  'pending'
);

-- Sample lead (complaint)
INSERT INTO leads (phone, channel, category, message, status) VALUES
('+254700000002', 'ussd', 'complaint', 'Stylist was late for my appointment', 'new');