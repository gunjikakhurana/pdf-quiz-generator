import { useState } from 'react';

function QuestionCard({ question, options, answer, onAnswer }) {
  const [selected, setSelected] = useState(null);

  const handleOptionClick = (opt) => {
    if (selected) return;
    setSelected(opt);
    onAnswer(opt.startsWith(answer));
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <p><strong>{question}</strong></p>
      {options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleOptionClick(opt)}
          style={{
            display: 'block',
            margin: '5px 0',
            backgroundColor: selected === opt
              ? (opt.startsWith(answer) ? 'lightgreen' : 'salmon')
              : ''
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default QuestionCard;