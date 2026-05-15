// A question card component that shows a single MCQ question
// Show the question text and 4 option buttons
// Highlight green if correct, red if wrong when clicked
// Accept question, options, and answer as props
import React, { useState } from 'react';

function QuestionCard({ question, options, answer }) {
    const [selected, setSelected] = useState(null);
    const handleOptionClick = (option) => {
        setSelected(option);
    }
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
                        backgroundColor: selected === opt ? (opt.startsWith(answer) ? 'lightgreen' : 'salmon') : ''
                    }}
                >
                    {opt}
                </button>
            ))}
        </div>
    );
}
export default QuestionCard;
