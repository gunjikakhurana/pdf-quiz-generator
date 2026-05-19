import { useState } from 'react';
import FileUpload from './components/FileUpload';
import QuizDisplay from './components/QuizDisplay';
import ScoreCard from './components/ScoreCard';
import useQuizGenerator from './hooks/useQuizGenerator';

function App() {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const { quiz, loading, error, generateQuiz, clearError } = useQuizGenerator();

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setScore(0);
    setAnswered(0);
    clearError();
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(s => s + 1);
    setAnswered(a => a + 1);
  };

  const handleRetry = () => {
    setScore(0);
    setAnswered(0);
    setFile(null);
    clearError();
  };

  const quizDone = quiz.length > 0 && answered === quiz.length;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">PDF Quiz Generator</h1>
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl">
        {!file && <FileUpload onFileSelect={handleFileSelect} />}
        {file && quiz.length === 0 && !loading && (
          <button
            onClick={() => generateQuiz(file)}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Generate Quiz
          </button>
        )}
        {loading && <p className="text-gray-500 text-center">Generating quiz questions...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}
        {quiz.length > 0 && !quizDone && (
          <QuizDisplay quiz={quiz} onAnswer={handleAnswer} />
        )}
        {quizDone && (
          <ScoreCard score={score} total={quiz.length} onRetry={handleRetry} />
        )}
      </div>
    </div>
  );
}

export default App;