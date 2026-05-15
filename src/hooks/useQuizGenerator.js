import { useState } from 'react';

function useQuizGenerator() {
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateQuiz = async (text) => {
    if (!text) return;
    setLoading(true);
    setError('');
    setQuiz([]);

    let data;
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Generate 5 multiple choice questions from the text below.
Each question must have exactly 4 options labeled A, B, C, D.
Mark the correct answer.
Return ONLY a JSON array, no extra text:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"answer":"A"}]

Text: ${text.slice(0, 3000)}`
              }]
            }]
          })
        }
      );

      data = await response.json();
      const raw = data.candidates[0].content.parts[0].text;
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setQuiz(parsed);
    } catch (err) {
      setError('Error: ' + err.message + ' ' + JSON.stringify(data));
    } finally {
      setLoading(false);
    }
  };

  return { quiz, loading, error, generateQuiz };
}

export default useQuizGenerator;