-- Create and use the schema
CREATE SCHEMA IF NOT EXISTS `client-lead-management-system`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `client-lead-management-system`;

-- ─────────────────────────────────────────
-- 1. USERS (CRM login accounts)
-- ─────────────────────────────────────────
CREATE TABLE users (
  id          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100)    NOT NULL,
  email       VARCHAR(150)    NOT NULL UNIQUE,
  password    VARCHAR(255)    NOT NULL,          -- bcrypt hash
  role        ENUM('admin','agent') NOT NULL DEFAULT 'agent',
  created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

-- ─────────────────────────────────────────
-- 2. LEADS
-- ─────────────────────────────────────────
CREATE TABLE leads (
  id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  name          VARCHAR(100)    NOT NULL,
  email         VARCHAR(150)    NOT NULL UNIQUE,
  phone         VARCHAR(30)             DEFAULT NULL,
  company       VARCHAR(150)            DEFAULT NULL,
  source        ENUM(
                  'Website',
                  'Referral',
                  'LinkedIn',
                  'Cold Outreach',
                  'Event',
                  'Other'
                ) NOT NULL DEFAULT 'Other',
  status        ENUM(
                  'New',
                  'Contacted',
                  'Converted'
                ) NOT NULL DEFAULT 'New',
  assigned_to   INT UNSIGNED            DEFAULT NULL,   -- FK → users.id
  created_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (assigned_to) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  INDEX idx_status   (status),
  INDEX idx_source   (source),
  INDEX idx_assigned (assigned_to)
);

-- ─────────────────────────────────────────
-- 3. NOTES  (per lead)
-- ─────────────────────────────────────────
CREATE TABLE notes (
  id          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  lead_id     INT UNSIGNED    NOT NULL,
  user_id     INT UNSIGNED            DEFAULT NULL,   -- who wrote it
  body        TEXT            NOT NULL,
  created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  INDEX idx_lead (lead_id)
);

-- ─────────────────────────────────────────
-- 4. STATUS HISTORY  (audit trail)
-- ─────────────────────────────────────────
CREATE TABLE lead_status_history (
  id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  lead_id       INT UNSIGNED    NOT NULL,
  changed_by    INT UNSIGNED            DEFAULT NULL,
  old_status    ENUM('New','Contacted','Converted')  DEFAULT NULL,
  new_status    ENUM('New','Contacted','Converted')  NOT NULL,
  changed_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (lead_id)    REFERENCES leads(id)  ON DELETE CASCADE,
  FOREIGN KEY (changed_by) REFERENCES users(id)  ON DELETE SET NULL,
  INDEX idx_lead (lead_id)
);

-- ─────────────────────────────────────────
-- SAMPLE DATA
-- ─────────────────────────────────────────
INSERT INTO users (name, email, password, role) VALUES
  ('Admin User',  'admin@minicrm.io',  '$2b$12$placeholder_hash_admin',  'admin'),
  ('Jane Agent',  'jane@minicrm.io',   '$2b$12$placeholder_hash_jane',   'agent');

INSERT INTO leads (name, email, phone, company, source, status, assigned_to) VALUES
  ('Amira Hassan',  'amira@example.com',     '+254700000001', NULL,           'Website',      'New',       1),
  ('James Oduya',   'james@startupco.io',    '+254700000002', 'Startup Co',   'Referral',     'Contacted', 2),
  ('Sofia Reyes',   'sofia.r@gmail.com',     NULL,            NULL,           'LinkedIn',     'Converted', 2),
  ('David Kimani',  'd.kimani@corp.ke',      '+254700000003', 'Corp Kenya',   'Cold Outreach','New',       1),
  ('Priya Nair',    'priya@designstudio.in', NULL,            'Design Studio','Event',        'Contacted', 2);

INSERT INTO notes (lead_id, user_id, body) VALUES
  (1, 1, 'Reached out via contact form'),
  (2, 2, 'Had intro call — very interested'),
  (2, 2, 'Sent pricing deck'),
  (3, 2, 'Signed 6-month contract'),
  (5, 2, 'Met at Nairobi Tech Summit');

INSERT INTO lead_status_history (lead_id, changed_by, old_status, new_status) VALUES
  (1, 1, NULL,        'New'),
  (2, 2, 'New',       'Contacted'),
  (3, 2, 'New',       'Contacted'),
  (3, 2, 'Contacted', 'Converted'),
  (5, 2, 'New',       'Contacted');