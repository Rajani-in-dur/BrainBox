const db = require('../config/db');

exports.saveProgress = async (req, res) => {
  try {
    const { video_id, last_watched, completed } = req.body;
    const user_id = req.userId;
    
    await db.query(
      `INSERT INTO video_progress (user_id, video_id, last_watched, completed) 
       VALUES (?, ?, ?, ?) 
       ON DUPLICATE KEY UPDATE last_watched = ?, completed = ?, updated_at = NOW()`,
      [user_id, video_id, last_watched, completed || false, last_watched, completed || false]
    );
    
    res.json({ message: 'Progress saved' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProgress = async (req, res) => {
  try {
    const [progress] = await db.query(
      'SELECT * FROM video_progress WHERE user_id = ? AND video_id = ?',
      [req.userId, req.params.videoId]
    );
    
    res.json(progress.length > 0 ? progress[0] : { last_watched: 0, completed: false });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCourseProgress = async (req, res) => {
  try {
    const user_id = req.userId;
    const subject_id = req.params.subjectId;
    
    const [videos] = await db.query(
      `SELECT v.id FROM videos v 
       JOIN sections s ON v.section_id = s.id 
       WHERE s.subject_id = ?`,
      [subject_id]
    );
    
    const [completed] = await db.query(
      `SELECT COUNT(*) as count FROM video_progress vp
       JOIN videos v ON vp.video_id = v.id
       JOIN sections s ON v.section_id = s.id
       WHERE vp.user_id = ? AND s.subject_id = ? AND vp.completed = true`,
      [user_id, subject_id]
    );
    
    const totalVideos = videos.length;
    const completedVideos = completed[0].count;
    const percentage = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;
    
    res.json({ percentage, completed: completedVideos, total: totalVideos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
