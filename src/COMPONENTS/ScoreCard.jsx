function ScoreCard({ score, total, onRetry }) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <h2 className="text-2xl font-bold text-gray-800">Quiz Complete!</h2>
      <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center">
        <span className="text-3xl font-bold text-blue-700">{percentage}%</span>
      </div>
      <p className="text-gray-600 text-lg">
        You got <span className="font-bold text-blue-600">{score}</span> out of <span className="font-bold">{total}</span> correct
      </p>
      <button
        onClick={onRetry}
        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
      >
        Try Another PDF
      </button>
    </div>
  );
}

export default ScoreCard;
