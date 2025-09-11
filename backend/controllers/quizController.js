const db = require('../config/db');

exports.getQuestions = (req, res) => {
  db.query('SELECT id, question, option_a, option_b, option_c, option_d FROM questions', (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching questions' });
    res.json(results);
  });
};

exports.submitAnswers = (req, res) => {
  const { answers } = req.body;

  let score = 0;
  const questionIds = answers.map(ans => ans.id);

  db.query('SELECT id, correct_option FROM questions WHERE id IN (?)', [questionIds], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Error checking answers' });

    rows.forEach((question) => {
      const submitted = answers.find(ans => ans.id === question.id);
      if (submitted.option === question.correct_option) score++;
    });

    res.json({ score });
  });
};
