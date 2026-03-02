USE lms_db;

-- Add new subjects
INSERT INTO subjects (title, description) VALUES
('Generative AI', 'Master Generative AI and machine learning'),
('DBMS', 'Complete Database Management Systems course');

-- Add sections
INSERT INTO sections (subject_id, title) VALUES
(5, 'Generative AI Course Section'),
(6, 'DBMS Course Section');

-- Add Generative AI Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(5, 'Generative AI - Part 1', 'https://www.youtube.com/live/wH0_g_MjetM', 1),
(5, 'Generative AI - Part 2', 'https://www.youtube.com/live/wH0_g_MjetM', 2),
(5, 'Generative AI - Part 3', 'https://www.youtube.com/live/wH0_g_MjetM', 3),
(5, 'Generative AI - Part 4', 'https://www.youtube.com/live/wH0_g_MjetM', 4),
(5, 'Generative AI - Part 5', 'https://www.youtube.com/live/wH0_g_MjetM', 5),
(5, 'Generative AI - Part 6', 'https://www.youtube.com/live/wH0_g_MjetM', 6),
(5, 'Generative AI - Part 7', 'https://www.youtube.com/live/wH0_g_MjetM', 7),
(5, 'Generative AI - Part 8', 'https://www.youtube.com/live/wH0_g_MjetM', 8),
(5, 'Generative AI - Part 9', 'https://www.youtube.com/live/wH0_g_MjetM', 9),
(5, 'Generative AI - Part 10', 'https://www.youtube.com/live/wH0_g_MjetM', 10);

-- Add DBMS Videos
INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES
(6, 'DBMS - Part 1', 'https://youtu.be/YRnjGeQbsHQ', 1),
(6, 'DBMS - Part 2', 'https://youtu.be/YRnjGeQbsHQ', 2),
(6, 'DBMS - Part 3', 'https://youtu.be/YRnjGeQbsHQ', 3),
(6, 'DBMS - Part 4', 'https://youtu.be/YRnjGeQbsHQ', 4),
(6, 'DBMS - Part 5', 'https://youtu.be/YRnjGeQbsHQ', 5),
(6, 'DBMS - Part 6', 'https://youtu.be/YRnjGeQbsHQ', 6),
(6, 'DBMS - Part 7', 'https://youtu.be/YRnjGeQbsHQ', 7),
(6, 'DBMS - Part 8', 'https://youtu.be/YRnjGeQbsHQ', 8),
(6, 'DBMS - Part 9', 'https://youtu.be/YRnjGeQbsHQ', 9),
(6, 'DBMS - Part 10', 'https://youtu.be/YRnjGeQbsHQ', 10);
