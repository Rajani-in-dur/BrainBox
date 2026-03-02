const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, subjectController.getAllSubjects);
router.get('/:id', authMiddleware, subjectController.getSubjectById);

module.exports = router;
