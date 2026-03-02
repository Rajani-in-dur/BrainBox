const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const authMiddleware = require('../middleware/auth');

router.get('/section/:sectionId', authMiddleware, videoController.getVideosBySectionId);
router.get('/:id', authMiddleware, videoController.getVideoById);

module.exports = router;
