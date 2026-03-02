const db = require('../config/db');

exports.getAllSubjects = async (req, res) => {
  try {
    const [subjects] = await db.query('SELECT * FROM subjects');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSubjectById = async (req, res) => {
  try {
    const [subjects] = await db.query('SELECT * FROM subjects WHERE id = ?', [req.params.id]);
    const [sections] = await db.query('SELECT * FROM sections WHERE subject_id = ?', [req.params.id]);
    
    if (subjects.length === 0) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    
    res.json({ ...subjects[0], sections });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
