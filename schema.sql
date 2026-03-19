-- Database Schema for CareMotion (Parkinson's Monitoring PWA)
-- Using MySQL

CREATE DATABASE IF NOT EXISTS caremotion;
USE caremotion;

-- 1. Users table (Authentication and Roles)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role ENUM('patient', 'doctor', 'caregiver') NOT NULL,
    profile_picture VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Patients table (Linked to users)
CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    doctor_id INT DEFAULT NULL,
    birth_date DATE,
    diagnosis_date DATE,
    current_status ENUM('green', 'yellow', 'red') DEFAULT 'green',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 3. Medications Master table
CREATE TABLE IF NOT EXISTS medications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT
);

-- 4. Patient Medication Schedule
CREATE TABLE IF NOT EXISTS patient_medications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    medication_id INT NOT NULL,
    dosage VARCHAR(100),
    scheduled_time TIME NOT NULL, -- e.g. '08:00:00'
    frequency_days VARCHAR(50) DEFAULT 'daily', -- could be comma separated days or 'daily'
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (medication_id) REFERENCES medications(id) ON DELETE CASCADE
);

-- 5. Medication History (Confirmation of intakes)
CREATE TABLE IF NOT EXISTS medication_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    patient_medication_id INT NOT NULL,
    scheduled_at DATETIME NOT NULL,
    taken_at DATETIME DEFAULT NULL,
    status ENUM('pending', 'taken', 'missed', 'late') DEFAULT 'pending',
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (patient_medication_id) REFERENCES patient_medications(id) ON DELETE CASCADE
);

-- 6. Symptom Logs
CREATE TABLE IF NOT EXISTS symptom_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    tremor TINYINT CHECK (tremor BETWEEN 0 AND 5),
    rigidity TINYINT CHECK (rigidity BETWEEN 0 AND 5),
    bradykinesia TINYINT CHECK (bradykinesia BETWEEN 0 AND 5),
    mood TINYINT CHECK (mood BETWEEN 0 AND 5),
    sleep_quality TINYINT CHECK (sleep_quality BETWEEN 0 AND 5),
    on_off_state ENUM('ON', 'OFF') NOT NULL,
    notes TEXT,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- 7. Alerts table
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    alert_type ENUM('missed_medication', 'high_symptoms', 'manual_emergency') NOT NULL,
    description TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- 8. Seed some initial data for testing
INSERT INTO users (email, password_hash, full_name, role) VALUES 
('doctor@caremotion.com', '$2b$10$YourHashedPasswordHere', 'Dr. Smith', 'doctor'),
('patient@caremotion.com', '$2b$10$YourHashedPasswordHere', 'John Doe', 'patient');

INSERT INTO patients (user_id, doctor_id, birth_date, diagnosis_date) VALUES 
(2, 1, '1955-05-15', '2020-10-10');

INSERT INTO medications (name, description) VALUES 
('Levodopa', 'Primary Parkinson medication'),
('Carbidopa', 'Decarboxylase inhibitor');

INSERT INTO patient_medications (patient_id, medication_id, dosage, scheduled_time) VALUES 
(1, 1, '100mg', '08:00:00'),
(1, 1, '100mg', '14:00:00'),
(1, 2, '25mg', '08:00:00');
