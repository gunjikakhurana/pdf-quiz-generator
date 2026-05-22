import { useState } from 'react';
import QuestionCard from './QuestionCard';

function QuizDisplay({ quiz, onAnswer }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const handleAnswer = (isCorrect) => {
    onAnswer(isCorrect);
    if (currentIndex < quiz.length - 1) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentIndex(i => i + 1);
        setAnimating(false);
      }, 1200);
    }
  };

  const progress = (currentIndex / quiz.length) * 100;
  const current = quiz[currentIndex];

  return (
    <div>
      {/* Progress bar */}
      <div style={{
        marginBottom: '28px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px'
        }}>
          <span style={{
            fontSize: '12px',
            color: '#b0a898',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500
          }}>
            Question {currentIndex + 1} of {quiz.length}
          </span>
          <span style={{
            fontSize: '12px',
            color: '#b0a898',
            fontFamily: 'DM Sans, sans-serif'
          }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div style={{
          height: '3px',
          background: '#f0ece6',
          borderRadius: '100px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: '#1c1c1c',
            borderRadius: '100px',
            transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
          }} />
        </div>
      </div>

      {/* Question */}
      <div style={{
        opacity: animating ? 0 : 1,
        transform: animating ? 'translateY(8px)' : 'translateY(0)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        <QuestionCard
          key={currentIndex}
          question={current.question}
          options={current.options}
          answer={current.answer}
          explanation={current.explanation}
          onAnswer={handleAnswer}
          index={currentIndex}
        />
      </div>
    </div>
  );
}

export default QuizDisplay;