-- StudentSolve Relational Database Schema Reference (MySQL 8.0+ / Standard SQL)
-- Note: The live web application runs on Firebase Firestore (see firebase-blueprint.json & firestore.rules).
-- This SQL schema mirrors all StudentSolve entities for relational archival or PHP/MySQL deployment reference.

CREATE DATABASE IF NOT EXISTS studentsolve CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE studentsolve;

CREATE TABLE users (
  id VARCHAR(128) PRIMARY KEY,
  display_name VARCHAR(100) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  photo_url VARCHAR(500),
  branch VARCHAR(60) NOT NULL DEFAULT 'Computer Science (CSE)',
  semester VARCHAR(30) NOT NULL DEFAULT 'Semester 1',
  role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
  status ENUM('Active', 'Inactive', 'Blocked') NOT NULL DEFAULT 'Active',
  saved_cgpa DECIMAL(4,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE study_materials (
  id VARCHAR(128) PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  subtitle VARCHAR(160) NOT NULL,
  branch VARCHAR(60) NOT NULL,
  semester VARCHAR(30) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  material_type ENUM('PDF', 'Notes', 'PYQ', 'Summary', 'Syllabus') NOT NULL DEFAULT 'PDF',
  file_size VARCHAR(24) NOT NULL,
  content MEDIUMTEXT NOT NULL,
  views INT UNSIGNED NOT NULL DEFAULT 0,
  downloads INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
  created_by VARCHAR(128) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_materials_filter (branch, semester, subject, status)
);

CREATE TABLE questions (
  id VARCHAR(128) PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  type ENUM('MCQ', 'Important', 'PYQ', 'Theory') NOT NULL,
  branch VARCHAR(60) NOT NULL,
  semester VARCHAR(30) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  chapter VARCHAR(100) NOT NULL,
  difficulty ENUM('Easy', 'Medium', 'Hard') NOT NULL DEFAULT 'Easy',
  options_json JSON,
  correct_option_index TINYINT DEFAULT -1,
  solution TEXT NOT NULL,
  marks TINYINT UNSIGNED NOT NULL DEFAULT 1,
  year VARCHAR(20),
  uses INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
  created_by VARCHAR(128) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_questions_filter (type, branch, semester, subject)
);

CREATE TABLE projects (
  id VARCHAR(128) PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(60) NOT NULL,
  branch VARCHAR(60) NOT NULL,
  semester VARCHAR(30) NOT NULL,
  project_type VARCHAR(40) NOT NULL,
  description VARCHAR(400) NOT NULL,
  abstract TEXT NOT NULL,
  tech_stack_json JSON NOT NULL,
  source_code MEDIUMTEXT NOT NULL,
  code_language VARCHAR(30) NOT NULL,
  report_summary TEXT NOT NULL,
  views INT UNSIGNED NOT NULL DEFAULT 0,
  downloads INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
  created_by VARCHAR(128) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE study_plans (
  id VARCHAR(128) PRIMARY KEY,
  user_id VARCHAR(128) NOT NULL,
  subject VARCHAR(80) NOT NULL,
  task_title VARCHAR(200) NOT NULL,
  duration_hours DECIMAL(4,1) NOT NULL DEFAULT 1.0,
  semester VARCHAR(30) NOT NULL,
  due_date DATE NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  goal_tag VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE exam_plans (
  id VARCHAR(128) PRIMARY KEY,
  user_id VARCHAR(128) NOT NULL,
  exam_type VARCHAR(60) NOT NULL,
  semester VARCHAR(30) NOT NULL,
  subjects_json JSON NOT NULL,
  exam_date DATE NOT NULL,
  daily_hours TINYINT UNSIGNED NOT NULL DEFAULT 4,
  duration_days SMALLINT UNSIGNED NOT NULL DEFAULT 30,
  completed_steps_json JSON NOT NULL,
  practice_tests_done SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE announcements (
  id VARCHAR(128) PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  content TEXT NOT NULL,
  category ENUM('General', 'Exam & Result', 'Academic', 'Events', 'Important', 'Others') NOT NULL DEFAULT 'General',
  priority ENUM('High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
  status ENUM('Published', 'Scheduled', 'Draft') NOT NULL DEFAULT 'Published',
  pinned BOOLEAN NOT NULL DEFAULT FALSE,
  published_date VARCHAR(30) NOT NULL,
  views INT UNSIGNED NOT NULL DEFAULT 0,
  created_by VARCHAR(128) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE site_pages (
  id VARCHAR(128) PRIMARY KEY,
  title VARCHAR(140) NOT NULL,
  page_type ENUM('Static Page', 'Legal Page', 'Guide Page', 'Other Page') NOT NULL DEFAULT 'Static Page',
  slug VARCHAR(100) NOT NULL UNIQUE,
  content MEDIUMTEXT NOT NULL,
  status ENUM('Published', 'Draft') NOT NULL DEFAULT 'Published',
  views INT UNSIGNED NOT NULL DEFAULT 0,
  created_by VARCHAR(128) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE feedback (
  id VARCHAR(128) PRIMARY KEY,
  user_id VARCHAR(128) NOT NULL,
  user_name VARCHAR(100) NOT NULL,
  category ENUM('General', 'Feature Request', 'Report Issue', 'Suggestion', 'Query / Help', 'Appreciation') NOT NULL,
  message TEXT NOT NULL,
  rating TINYINT UNSIGNED NOT NULL DEFAULT 5,
  status ENUM('Pending', 'In Review', 'Resolved') NOT NULL DEFAULT 'Pending',
  admin_reply TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE tool_configs (
  id VARCHAR(128) PRIMARY KEY,
  tool_key VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(80) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description VARCHAR(240) NOT NULL,
  status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
  total_uses INT UNSIGNED NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE site_settings (
  id VARCHAR(64) PRIMARY KEY,
  website_name VARCHAR(80) NOT NULL DEFAULT 'StudentSolve',
  tagline VARCHAR(160) NOT NULL DEFAULT 'B.Tech Learning Platform',
  description VARCHAR(500) NOT NULL,
  allow_registration BOOLEAN NOT NULL DEFAULT TRUE,
  email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
  comment_approval BOOLEAN NOT NULL DEFAULT FALSE,
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  primary_color VARCHAR(20) NOT NULL DEFAULT '#2563EB',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
