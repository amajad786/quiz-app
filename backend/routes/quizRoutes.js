const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getQuestions, submitAnswers } = require('../controllers/quizController');

router.get('/questions', authMiddleware, getQuestions);
router.post('/submit', authMiddleware, submitAnswers);

module.exports = router;
