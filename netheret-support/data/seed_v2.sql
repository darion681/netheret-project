-- Sample users (replace placeholder hashes with real bcrypt hashes in production)
INSERT INTO users (id, email, password_hash, role) VALUES
(1, 'helpdesk@netheret.com', '$2b$10$placeholder_hash_helpdesk', 'tier1'),
(2, 'admin@netheret.com', '$2b$10$placeholder_hash_admin', 'admin'),
(3, 'engineer@netheret.com', '$2b$10$placeholder_hash_engineer', 'tier2'),
(4, 'seniorengineer@netheret.com', '$2b$10$placeholder_hash_senior', 'tier3'),
(5, 'customer@email.com', '$2b$10$placeholder_hash_customer', 'customer');

-- Sample tickets
INSERT INTO tickets (id, customer_id, assigned_engineer_id, title, description, priority, status, diagnostic_code) VALUES
(1, 5, 3, 'Faulty network switch in comms cupboard', 'Office switches are dropping packets intermittently and need replacing on site.', 'high', 'in_progress', 'ERR_NET_02'),
(2, 5, 1, 'Printer shows offline', 'Reception printer stopped responding after Windows update.', 'medium', 'open', 'ERR_PRN_04');

-- Knowledge base articles
INSERT INTO knowledge_articles (title, category, diagnostic_code, body) VALUES
('Printer shows offline', 'Hardware', 'ERR_PRN_04', '1. Check the printer is on and connected. 2. Restart the print spooler. 3. Re-add the printer if it is still offline.'),
('User cannot log in', 'Accounts', 'ERR_ACC_01', '1. Check Caps Lock. 2. Reset the password. 3. Check the account is not locked.'),
('Wi-Fi connected but no internet', 'Network', 'ERR_NET_01', '1. Restart the router. 2. Check other devices. 3. Run ipconfig /renew.');

-- Sample on-site engineer job linked to ticket 1 and engineer 3 (tier2)
INSERT INTO jobs (ticket_id, engineer_id, scheduled_start, site_postcode, job_brief, status) VALUES
(1, 3, '2026-11-20 09:00:00', 'BR8 7RE', 'Replace faulty network switch in comms cupboard', 'scheduled');