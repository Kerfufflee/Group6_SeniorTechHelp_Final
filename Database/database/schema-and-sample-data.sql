-- Senior Tech Help
-- SQLite database schema and fictional sample data for a future server-backed version.
-- This file is documentation for the class project. The current website does not
-- connect to a database, send requests, or store appointments.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS staff_members (
  staff_id INTEGER PRIMARY KEY,
  display_name TEXT NOT NULL,
  support_area TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);

CREATE TABLE IF NOT EXISTS appointments (
  appointment_id INTEGER PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email_address TEXT,
  meeting_type TEXT NOT NULL CHECK (meeting_type IN ('in_person', 'phone', 'video')),
  preferred_date TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  help_request TEXT NOT NULL,
  appointment_status TEXT NOT NULL DEFAULT 'requested'
    CHECK (appointment_status IN ('requested', 'confirmed', 'completed', 'cancelled')),
  assigned_staff_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT video_meetings_need_email CHECK (
    meeting_type <> 'video' OR email_address IS NOT NULL
  ),
  FOREIGN KEY (assigned_staff_id) REFERENCES staff_members(staff_id)
);

CREATE INDEX IF NOT EXISTS idx_appointments_status_date
  ON appointments (appointment_status, preferred_date);

-- Fictional sample staff. Do not use real names, phone numbers, or emails.
INSERT INTO staff_members (staff_id, display_name, support_area, is_active) VALUES
  (1, 'Jordan Lee', 'Phone and tablet basics', 1),
  (2, 'Morgan Rivera', 'Email and video calls', 1),
  (3, 'Casey Nguyen', 'Computer and internet basics', 1);

-- Fictional sample appointments. These are not real customer records.
INSERT INTO appointments (
  appointment_id, customer_name, phone_number, email_address, meeting_type,
  preferred_date, preferred_time, help_request, appointment_status, assigned_staff_id
) VALUES
  (1, 'Pat Example', '555-0101', NULL, 'phone',
   '2026-12-15', '10:00', 'Help making a video call on a tablet.', 'requested', 2),
  (2, 'Sam Sample', '555-0102', 'sam@example.invalid', 'video',
   '2026-12-16', '14:00', 'Help reading and sending email.', 'confirmed', 2),
  (3, 'Alex Demo', '555-0103', NULL, 'in_person',
   '2026-12-17', '11:00', 'Help with basic computer settings.', 'requested', 3);

-- Example query for a future appointment dashboard.
SELECT
  appointments.appointment_id,
  appointments.customer_name,
  appointments.meeting_type,
  appointments.preferred_date,
  appointments.preferred_time,
  appointments.appointment_status,
  staff_members.display_name AS assigned_staff
FROM appointments
LEFT JOIN staff_members ON staff_members.staff_id = appointments.assigned_staff_id
ORDER BY appointments.preferred_date, appointments.preferred_time;
