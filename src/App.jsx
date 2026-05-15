import { useState } from 'react';
import FileUpload from './components/FileUpload';
import QuizDisplay from './components/QuizDisplay';
import ScoreCard from './components/ScoreCard';
import usePdfExtractor from './hooks/usePdfExtractor';
import useQuizGenerator from './hooks/useQuizGenerator';

function App() {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const { text, loading: extracting } = usePdfExtractor(file);
  const { quiz, loading: generating, error, generateQuiz } = useQuizGenerator();

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(s => s + 1);
    setAnswered(a => a + 1);
  };

  const handleRetry = () => {
    setScore(0);
    setAnswered(0);
    setFile(null);
  };

  const quizDone = quiz.length > 0 && answered === quiz.length;

  return (
    <div>
      <h1>PDF Quiz Generator</h1>
      {!file && <FileUpload onFileSelect={setFile} />}
      {extracting && <p>Extracting text from PDF...</p>}
      {text && !extracting && quiz.length === 0 && (
        <button onClick={() => generateQuiz(text)}>
          Generate Quiz
        </button>
      )}
      {generating && <p>Generating quiz questions...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {quiz.length > 0 && !quizDone && (
        <QuizDisplay quiz={quiz} onAnswer={handleAnswer} />
      )}
      {quizDone && (
        <ScoreCard score={score} total={quiz.length} onRetry={handleRetry} />
      )}
    </div>
  );
}

export default App;