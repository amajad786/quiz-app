import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

 useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = sessionStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/quiz/questions', {
          headers: {
            Authorization: token,
          },
        });
        setQuestions(res.data);
      } catch (err) {
        alert('Failed to fetch questions', err);
      }
    };
    fetchQuestions();
  }, []);

  const handleOptionSelect = (qId, option) => {
    setAnswers({ ...answers, [qId]: option });
  };


  const handleSubmit = async () => {
    const payload = {
      answers: Object.entries(answers).map(([id, option]) => ({ id: Number(id), option })),
    };
    try {
      const token = sessionStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/quiz/submit', payload, {
        headers: {
          Authorization: token,
        },
      });
      sessionStorage.setItem('score', res.data.score);
      navigate('/result');
    } catch (err) {
      alert('Failed to submit quiz', err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between ">
       <h1 className="text-3xl font-bold mb-6">Quiz</h1>
      </div>
      {questions.map((q, index) => (
        <div key={q.id} className="mb-6 border p-4 rounded">
          <p className="font-semibold mb-2">{index + 1}. {q.question}</p>
          {["A", "B", "C", "D"].map(opt => (
            <label key={opt} className="block mb-1">
              <input type="radio" name={`q-${q.id}`} value={opt} className="mr-2"
                checked={answers[q.id] === opt}
                onChange={() => handleOptionSelect(q.id, opt)} />
              {q[`option_${opt.toLowerCase()}`]}
            </label>
          ))}
        </div>
      ))}
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit Quiz
      </button>
    </div>
  );
}

export default Quiz;