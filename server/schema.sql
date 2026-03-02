-- Create Database
CREATE DATABASE IF NOT EXISTS lms_db;
USE lms_db;

-- Users Table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Subjects Table
CREATE TABLE subjects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sections Table
CREATE TABLE sections (
  id INT PRIMARY KEY AUTO_INCREMENT,
  subject_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
);

-- Videos Table
CREATE TABLE videos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  section_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  youtube_url VARCHAR(255) NOT NULL,
  order_index INT NOT NULL,
  FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE CASCADE
);

-- Enrollments Table
CREATE TABLE enrollments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  subject_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
  UNIQUE KEY unique_enrollment (user_id, subject_id)
);

-- Video Progress Table
CREATE TABLE video_progress (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  video_id INT NOT NULL,
  last_watched FLOAT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (video_id) REFERENCES videos(id) ON DELETE CASCADE,
  UNIQUE KEY unique_progress (user_id, video_id)
);

-- Seed Data: Subjects
INSERT INTO subjects (title, description) VALUES
('Python Programming', 'Complete Python course from basics to advanced'),
('Java Programming', 'Master Java programming language'),
('SQL Database', 'Learn SQL and database management'),
('HTML Web Development', 'Build websites with HTML');

-- Seed Data: Sections
INSERT INTO sections (subject_id, title) VALUES
(1, 'Python Course Section'),
(2, 'Java Course Section'),
(3, 'SQL Course Section'),
(4, 'HTML Course Section');

-- Seed Data: Python Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(1, 'Python Tutorial - Part 1', 'https://youtu.be/7wnove7K-ZQ', 1),
(1, 'Python Tutorial - Part 2', 'https://youtu.be/7wnove7K-ZQ', 2),
(1, 'Python Tutorial - Part 3', 'https://youtu.be/7wnove7K-ZQ', 3),
(1, 'Python Tutorial - Part 4', 'https://youtu.be/7wnove7K-ZQ', 4),
(1, 'Python Tutorial - Part 5', 'https://youtu.be/7wnove7K-ZQ', 5),
(1, 'Python Tutorial - Part 6', 'https://youtu.be/7wnove7K-ZQ', 6),
(1, 'Python Tutorial - Part 7', 'https://youtu.be/7wnove7K-ZQ', 7),
(1, 'Python Tutorial - Part 8', 'https://youtu.be/7wnove7K-ZQ', 8),
(1, 'Python Tutorial - Part 9', 'https://youtu.be/7wnove7K-ZQ', 9),
(1, 'Python Tutorial - Part 10', 'https://youtu.be/7wnove7K-ZQ', 10);

-- Seed Data: Java Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(2, 'Java Tutorial - Part 1', 'https://youtu.be/ntLJmHOJ0ME', 1),
(2, 'Java Tutorial - Part 2', 'https://youtu.be/ntLJmHOJ0ME', 2),
(2, 'Java Tutorial - Part 3', 'https://youtu.be/ntLJmHOJ0ME', 3),
(2, 'Java Tutorial - Part 4', 'https://youtu.be/ntLJmHOJ0ME', 4),
(2, 'Java Tutorial - Part 5', 'https://youtu.be/ntLJmHOJ0ME', 5),
(2, 'Java Tutorial - Part 6', 'https://youtu.be/ntLJmHOJ0ME', 6),
(2, 'Java Tutorial - Part 7', 'https://youtu.be/ntLJmHOJ0ME', 7),
(2, 'Java Tutorial - Part 8', 'https://youtu.be/ntLJmHOJ0ME', 8),
(2, 'Java Tutorial - Part 9', 'https://youtu.be/ntLJmHOJ0ME', 9),
(2, 'Java Tutorial - Part 10', 'https://youtu.be/ntLJmHOJ0ME', 10);

-- Seed Data: SQL Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(3, 'SQL Tutorial - Part 1', 'https://youtu.be/yE6tIle64tU', 1),
(3, 'SQL Tutorial - Part 2', 'https://youtu.be/yE6tIle64tU', 2),
(3, 'SQL Tutorial - Part 3', 'https://youtu.be/yE6tIle64tU', 3),
(3, 'SQL Tutorial - Part 4', 'https://youtu.be/yE6tIle64tU', 4),
(3, 'SQL Tutorial - Part 5', 'https://youtu.be/yE6tIle64tU', 5),
(3, 'SQL Tutorial - Part 6', 'https://youtu.be/yE6tIle64tU', 6),
(3, 'SQL Tutorial - Part 7', 'https://youtu.be/yE6tIle64tU', 7),
(3, 'SQL Tutorial - Part 8', 'https://youtu.be/yE6tIle64tU', 8),
(3, 'SQL Tutorial - Part 9', 'https://youtu.be/yE6tIle64tU', 9),
(3, 'SQL Tutorial - Part 10', 'https://youtu.be/yE6tIle64tU', 10);

-- Seed Data: HTML Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(4, 'HTML Tutorial - Part 1', 'https://youtu.be/ESnrn1kAD4E', 1),
(4, 'HTML Tutorial - Part 2', 'https://youtu.be/ESnrn1kAD4E', 2),
(4, 'HTML Tutorial - Part 3', 'https://youtu.be/ESnrn1kAD4E', 3),
(4, 'HTML Tutorial - Part 4', 'https://youtu.be/ESnrn1kAD4E', 4),
(4, 'HTML Tutorial - Part 5', 'https://youtu.be/ESnrn1kAD4E', 5),
(4, 'HTML Tutorial - Part 6', 'https://youtu.be/ESnrn1kAD4E', 6),
(4, 'HTML Tutorial - Part 7', 'https://youtu.be/ESnrn1kAD4E', 7),
(4, 'HTML Tutorial - Part 8', 'https://youtu.be/ESnrn1kAD4E', 8),
(4, 'HTML Tutorial - Part 9', 'https://youtu.be/ESnrn1kAD4E', 9),
(4, 'HTML Tutorial - Part 10', 'https://youtu.be/ESnrn1kAD4E', 10);
