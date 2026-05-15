// A score card component that shows the final quiz result
// Show total questions and correct answers
// Show a retry button that resets the quiz
// Accept score, total, and onRetry as props
import React from 'react';
function ScoreCard({ score, total, onRetry }) {
    return (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <h2>Your Score: {score} / {total}</h2>
            <button onClick={onRetry} style={{ padding: '10px 20px', fontSize: '16px' }}>
                Retry Quiz
            </button>
        </div>
    );
}
export default ScoreCard;
