import { useState } from 'react';

function useQuizGenerator() {
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const clearError = () => setError('');

  const generateQuiz = async (file, difficulty = 'medium') => {
    if (!file) return;
    setLoading(true);
    setError('');
    setQuiz([]);

    try {
      const formData = new FormData();
      formData.append('pdf', file);
      formData.append('difficulty', difficulty);

      const response = await fetch('http://pdf-quiz-backend-production.up.railway.app/api/quiz/generate', {
        method: 'POST',
        body: formData
      });

      const raw = await response.text();
      const clean = raw.replace(/```json|```/g, '').trim();
      const jsonMatch = clean.match(/\[[\s\S]*\]/);
      const parsed = JSON.parse(jsonMatch[0]);
      console.log('parsed quiz:', parsed);
      setQuiz(parsed);
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return { quiz, loading, error, generateQuiz, clearError };
}

export default useQuizGenerator;