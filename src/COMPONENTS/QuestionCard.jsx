import { useState } from 'react';

function QuestionCard({ question, options, answer, onAnswer }) {
  const [selected, setSelected] = useState(null);

  const handleOptionClick = (opt) => {
    if (selected) return;
    setSelected(opt);
    onAnswer(opt.startsWith(answer));
  };

  const getColor = (opt) => {
    if (!selected) return 'bg-white hover:bg-blue-50 border-gray-200';
    if (opt === selected) {
      return opt.startsWith(answer)
        ? 'bg-green-100 border-green-400 text-green-800'
        : 'bg-red-100 border-red-400 text-red-800';
    }
    return 'bg-white border-gray-200';
  };

  return (
    <div className="mb-6 p-5 border border-gray-200 rounded-xl shadow-sm">
      <p className="font-semibold text-gray-800 mb-4">{question}</p>
      <div className="flex flex-col gap-2">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleOptionClick(opt)}
            className={`text-left px-4 py-2 border rounded-lg transition font-medium ${getColor(opt)}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;