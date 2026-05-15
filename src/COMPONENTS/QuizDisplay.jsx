// A component that displays all quiz questions using QuestionCard
// Accept a quiz array as prop
// Show all questions one by one
import React from 'react';
import QuestionCard from './QuestionCard';
function QuizDisplay({ quiz }) {
    return (
        <div>
            {quiz.map((q, i) => (
                <QuestionCard
                    key={i}
                    question={q.question}
                    options={q.options}
                    answer={q.answer}
                />
            ))}
        </div>
    );
}
export default QuizDisplay;
