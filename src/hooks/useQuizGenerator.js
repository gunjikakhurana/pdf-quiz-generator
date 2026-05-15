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
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [{
              role: 'user',
              content: `Generate 5 multiple choice questions from the text below.
Each question must have exactly 4 options labeled A, B, C, D.
Mark the correct answer.
Return ONLY a JSON array, no extra text:
[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"answer":"A"}]

Text: ${text.slice(0, 3000)}`
            }]
          })
        }
      );

      data = await response.json();
     const raw = data.choices[0].message.content;
const clean = raw.replace(/```json|```/g, '').trim();
const jsonMatch = clean.match(/\[[\s\S]*\]/);
const parsed = JSON.parse(jsonMatch[0]);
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