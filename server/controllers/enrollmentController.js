const db = require('../config/db');

exports.enroll = async (req, res) => {
  try {
    const { subject_id } = req.body;
    const user_id = req.userId;
    
    const [existing] = await db.query(
      'SELECT * FROM enrollments WHERE user_id = ? AND subject_id = ?',
      [user_id, subject_id]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Already enrolled' });
    }
    
    await db.query(
      'INSERT INTO enrollments (user_id, subject_id) VALUES (?, ?)',
      [user_id, subject_id]
    );
    
    res.json({ message: 'Enrolled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEnrollments = async (req, res) => {
  try {
    const [enrollments] = await db.query(
      'SELECT s.* FROM subjects s JOIN enrollments e ON s.id = e.subject_id WHERE e.user_id = ?',
      [req.userId]
    );
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
