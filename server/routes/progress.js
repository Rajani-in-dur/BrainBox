const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');
const authMiddleware = require('../middleware/auth');

router.post('/save', authMiddleware, progressController.saveProgress);
router.get('/:videoId', authMiddleware, progressController.getProgress);
router.get('/course/:subjectId', authMiddleware, progressController.getCourseProgress);

module.exports = router;
