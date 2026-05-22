import { useState } from 'react';
import FileUpload from './components/FileUpload';
import QuizDisplay from './components/QuizDisplay';
import ScoreCard from './components/ScoreCard';
import useQuizGenerator from './hooks/useQuizGenerator';

const DIFFICULTIES = [
  { label: 'Easy', value: 'easy', desc: 'Basic recall questions', color: '#4a7c4a' },
  { label: 'Medium', value: 'medium', desc: 'Conceptual understanding', color: '#8a6a2a' },
  { label: 'Hard', value: 'hard', desc: 'Deep analysis required', color: '#8a3a3a' },
];

function App() {
  const [file, setFile] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const { quiz, loading, error, generateQuiz, clearError } = useQuizGenerator();

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setScore(0);
    setAnswered(0);
    setStreak(0);
    setMaxStreak(0);
    clearError();
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(s => s + 1);
      setStreak(s => {
        const newStreak = s + 1;
        setMaxStreak(m => Math.max(m, newStreak));
        return newStreak;
      });
    } else {
      setStreak(0);
    }
    setAnswered(a => a + 1);
  };

  const handleRetry = () => {
    setScore(0);
    setAnswered(0);
    setStreak(0);
    setMaxStreak(0);
    setFile(null);
    clearError();
  };

  const quizDone = quiz.length > 0 && answered === quiz.length;
  const selectedDiff = DIFFICULTIES.find(d => d.value === difficulty);

  return (
    <div className="min-h-screen" style={{ background: '#f5f4f2' }}>

      {/* Floating header */}
      <header style={{
        position: 'fixed',
        top: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: '100px',
        padding: '12px 28px',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 2px 20px rgba(0,0,0,0.06)'
      }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#1c1c1c'
        }} />
        <span style={{
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 500,
          fontSize: '14px',
          color: '#1c1c1c'
        }}>
          PDF Quiz Generator
        </span>
      </header>

      <main style={{
        maxWidth: '680px',
        margin: '0 auto',
        padding: '140px 24px 80px'
      }}>

        {/* Hero */}
        {!quiz.length && !quizDone && (
          <div style={{ marginBottom: '56px' }}>
            <h1 style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
              lineHeight: 1.15,
              color: '#1c1c1c',
              marginBottom: '16px',
              fontWeight: 400
            }}>
              Turn any PDF into<br />
              <span style={{ color: '#8a7968' }}>a smart quiz.</span>
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#6b6459',
              lineHeight: 1.6,
              fontWeight: 300,
              fontFamily: 'DM Sans, sans-serif'
            }}>
              Upload your notes, textbooks, or documents. AI generates questions instantly.
            </p>
          </div>
        )}

        {/* Streak banner */}
        {quiz.length > 0 && !quizDone && streak >= 2 && (
          <div style={{
            background: '#fff8f0',
            border: '1px solid #f0d8b8',
            borderRadius: '12px',
            padding: '12px 20px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            animation: 'fadeIn 0.3s ease'
          }}>
            <span style={{ fontSize: '20px' }}>🔥</span>
            <p style={{
              fontSize: '14px',
              fontWeight: 500,
              color: '#8a5a2a',
              fontFamily: 'DM Sans, sans-serif'
            }}>
              {streak} in a row! Keep going.
            </p>
          </div>
        )}

        {/* Card */}
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)'
        }}>

          {/* File upload */}
          {!file && <FileUpload onFileSelect={handleFileSelect} />}

          {/* Difficulty + Generate */}
          {file && quiz.length === 0 && !loading && (
            <div>
              {/* Difficulty selector */}
              <p style={{
                fontSize: '12px',
                fontWeight: 600,
                color: '#b0a898',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '14px',
                fontFamily: 'DM Sans, sans-serif'
              }}>
                Difficulty
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                marginBottom: '28px'
              }}>
                {DIFFICULTIES.map(d => (
                  <button
                    key={d.value}
                    onClick={() => setDifficulty(d.value)}
                    style={{
                      padding: '14px 10px',
                      borderRadius: '12px',
                      border: difficulty === d.value
                        ? `1.5px solid ${d.color}`
                        : '1.5px solid #e8e4de',
                      background: difficulty === d.value ? '#faf9f7' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                      fontFamily: 'DM Sans, sans-serif'
                    }}
                  >
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: difficulty === d.value ? d.color : '#8a7968',
                      marginBottom: '4px'
                    }}>
                      {d.label}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: '#b0a898',
                      fontWeight: 300
                    }}>
                      {d.desc}
                    </div>
                  </button>
                ))}
              </div>

              {/* Generate button */}
              <button
                onClick={() => generateQuiz(file, difficulty)}
                style={{
                  width: '100%',
                  background: '#1c1c1c',
                  color: '#f5f4f2',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  fontSize: '15px',
                  fontWeight: 500,
                  fontFamily: 'DM Sans, sans-serif',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#333';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#1c1c1c';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Generate {selectedDiff.label} Quiz
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{
                width: '32px',
                height: '32px',
                border: '2px solid #e8e4de',
                borderTop: '2px solid #1c1c1c',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
                margin: '0 auto 16px'
              }} />
              <p style={{ color: '#8a7968', fontSize: '14px', fontWeight: 300, fontFamily: 'DM Sans, sans-serif' }}>
                Generating your {difficulty} quiz...
              </p>
              <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
              `}</style>
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={{
              background: '#fdf2f2',
              border: '1px solid #f0d4d4',
              borderRadius: '10px',
              padding: '14px 16px',
              color: '#8b3a3a',
              fontSize: '13px',
              fontFamily: 'DM Sans, sans-serif'
            }}>
              {error}
            </div>
          )}

          {/* Quiz */}
          {quiz.length > 0 && !quizDone && (
            <QuizDisplay quiz={quiz} onAnswer={handleAnswer} />
          )}

          {/* Score */}
          {quizDone && (
            <ScoreCard
              score={score}
              total={quiz.length}
              maxStreak={maxStreak}
              onRetry={handleRetry}
            />
          )}
        </div>

        <p style={{
          textAlign: 'center',
          marginTop: '40px',
          fontSize: '12px',
          color: '#b0a898',
          fontWeight: 300,
          fontFamily: 'DM Sans, sans-serif'
        }}>
          Powered by Groq AI · Built with React & C#
        </p>
      </main>
    </div>
  );
}

export default App;