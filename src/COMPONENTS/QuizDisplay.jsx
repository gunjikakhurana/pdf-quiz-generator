import QuestionCard from './QuestionCard';

function QuizDisplay({ quiz, onAnswer }) {
  return (
    <div>
      {quiz.map((q, i) => (
        <QuestionCard
          key={i}
          question={q.question}
          options={q.options}
          answer={q.answer}
          onAnswer={onAnswer}
        />
      ))}
    </div>
  );
}

export default QuizDisplay;
