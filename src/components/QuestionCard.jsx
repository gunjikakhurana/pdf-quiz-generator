import { useState } from 'react';

function QuestionCard({ question, options, answer, explanation, onAnswer, index }) {
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleOptionClick = (opt) => {
    if (selected) return;
    setSelected(opt);
    setShowExplanation(true);
    onAnswer(opt.startsWith(answer));
  };

  const getStyle = (opt) => {
    const base = {
      width: '100%',
      textAlign: 'left',
      padding: '14px 18px',
      borderRadius: '10px',
      border: '1px solid #e8e4de',
      background: '#faf9f7',
      fontSize: '14px',
      fontFamily: 'DM Sans, sans-serif',
      fontWeight: 400,
      color: '#1c1c1c',
      cursor: selected ? 'default' : 'pointer',
      transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
      marginBottom: '8px',
      display: 'block',
      lineHeight: 1.5
    };

    if (!selected) return base;

    if (opt === selected) {
      return {
        ...base,
        background: opt.startsWith(answer) ? '#f0f7f0' : '#fdf2f2',
        border: `1px solid ${opt.startsWith(answer) ? '#b8d4b8' : '#f0c0c0'}`,
        color: opt.startsWith(answer) ? '#2d5a2d' : '#8b3a3a',
        fontWeight: 500
      };
    }

    if (opt.startsWith(answer) && selected !== opt) {
      return {
        ...base,
        background: '#f0f7f0',
        border: '1px solid #b8d4b8',
        color: '#2d5a2d'
      };
    }

    return { ...base, opacity: 0.5 };
  };

  const isCorrect = selected && selected[0] === answer;

  return (
    <div style={{ marginBottom: '8px' }}>
      <div style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '16px',
        alignItems: 'flex-start'
      }}>
        <span style={{
          minWidth: '24px',
          height: '24px',
          background: '#f0ece6',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '11px',
          fontWeight: 600,
          color: '#8a7968',
          fontFamily: 'DM Sans, sans-serif',
          marginTop: '2px'
        }}>
          {index + 1}
        </span>
        <span style={{
          fontSize: '15px',
          fontWeight: 500,
          color: '#1c1c1c',
          lineHeight: 1.55,
          fontFamily: 'DM Sans, sans-serif'
        }}>
          {question}
        </span>
      </div>

      <div style={{ paddingLeft: '36px' }}>
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleOptionClick(opt)}
            style={getStyle(opt)}
            onMouseEnter={e => {
              if (!selected) {
                e.currentTarget.style.background = '#f5f2ee';
                e.currentTarget.style.borderColor = '#ccc5bb';
              }
            }}
            onMouseLeave={e => {
              if (!selected) {
                e.currentTarget.style.background = '#faf9f7';
                e.currentTarget.style.borderColor = '#e8e4de';
              }
            }}
          >
            {opt}
          </button>
        ))}

        {showExplanation && (
          <div style={{
            marginTop: '12px',
            padding: '14px 16px',
            borderRadius: '10px',
            background: isCorrect ? '#f0f7f0' : '#fffbe6',
            border: `1px solid ${isCorrect ? '#b8d4b8' : '#f0e68c'}`,
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start'
          }}>
            <span style={{ fontSize: '15px' }}>
              {isCorrect ? '✓' : '💡'}
            </span>
            <span style={{
              fontSize: '13px',
              color: '#1c1c1c',
              fontFamily: 'DM Sans, sans-serif',
              lineHeight: 1.5,
              fontWeight: 400
            }}>
              {explanation || `The correct answer is ${answer}.`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuestionCard;
