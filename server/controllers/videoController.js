const db = require('../config/db');

exports.getVideosBySectionId = async (req, res) => {
  try {
    const [videos] = await db.query(
      'SELECT * FROM videos WHERE section_id = ? ORDER BY order_index',
      [req.params.sectionId]
    );
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getVideoById = async (req, res) => {
  try {
    const [videos] = await db.query('SELECT * FROM videos WHERE id = ?', [req.params.id]);
    
    if (videos.length === 0) {
      return res.status(404).json({ error: 'Video not found' });
    }
    
    res.json(videos[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
