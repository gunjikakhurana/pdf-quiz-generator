import { useState } from 'react';
import FileUpload from './components/FileUpload';
import usePdfExtractor from './hooks/usePdfExtractor';
import useQuizGenerator from './hooks/useQuizGenerator';

function App() {
  const [file, setFile] = useState(null);
  const { text, loading: extracting } = usePdfExtractor(file);
  const { quiz, loading: generating, error, generateQuiz } = useQuizGenerator();

  return (
    <div>
      <h1>PDF Quiz Generator</h1>
      <FileUpload onFileSelect={setFile} />
      {extracting && <p>Extracting text from PDF...</p>}
      {text && !extracting && (
        <button onClick={() => generateQuiz(text)}>
          Generate Quiz
        </button>
      )}
      {generating && <p>Generating quiz questions...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {quiz.length > 0 && (
        <div>
          {quiz.map((q, i) => (
            <div key={i}>
              <p><strong>{i + 1}. {q.question}</strong></p>
              {q.options.map((opt, j) => (
                <p key={j}>{opt}</p>
              ))}
              <p style={{ color: 'green' }}>Answer: {q.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;