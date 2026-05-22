function ScoreCard({ score, total, maxStreak, onRetry }) {
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return 'Perfect score.';
    if (percentage >= 80) return 'Excellent work.';
    if (percentage >= 60) return 'Good effort.';
    if (percentage >= 40) return 'Keep practicing.';
    return 'Try again.';
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px 0' }}>

      {/* Score circle */}
      <div style={{
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: '#f5f2ee',
        border: '1.5px solid #e8e4de',
        margin: '0 auto 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <span style={{
          fontFamily: 'DM Serif Display, serif',
          fontSize: '32px',
          color: '#1c1c1c',
          lineHeight: 1
        }}>
          {percentage}
        </span>
        <span style={{
          fontSize: '11px',
          color: '#b0a898',
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 300,
          marginTop: '2px'
        }}>
          %
        </span>
      </div>

      {/* Message */}
      <h2 style={{
        fontFamily: 'DM Serif Display, serif',
        fontSize: '28px',
        color: '#1c1c1c',
        marginBottom: '8px',
        fontWeight: 400
      }}>
        {getMessage()}
      </h2>
      <p style={{
        fontSize: '14px',
        color: '#8a7968',
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: 300,
        marginBottom: '32px'
      }}>
        You got {score} out of {total} questions right
      </p>

      {/* Stats row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
        marginBottom: '36px'
      }}>
        <div style={{
          background: '#faf9f7',
          border: '1px solid #e8e4de',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <p style={{
            fontSize: '24px',
            fontFamily: 'DM Serif Display, serif',
            color: '#1c1c1c',
            marginBottom: '4px'
          }}>
            {score}/{total}
          </p>
          <p style={{
            fontSize: '11px',
            color: '#b0a898',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 300,
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>
            Correct
          </p>
        </div>
        <div style={{
          background: '#fff8f0',
          border: '1px solid #f0d8b8',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <p style={{
            fontSize: '24px',
            fontFamily: 'DM Serif Display, serif',
            color: '#8a5a2a',
            marginBottom: '4px'
          }}>
            {maxStreak} 🔥
          </p>
          <p style={{
            fontSize: '11px',
            color: '#b0a898',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 300,
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>
            Best streak
          </p>
        </div>
      </div>

      {/* Divider */}
      <div style={{
        width: '40px',
        height: '1px',
        background: '#e8e4de',
        margin: '0 auto 36px'
      }} />

      {/* Retry button */}
      <button
        onClick={onRetry}
        style={{
          background: 'transparent',
          border: '1.5px solid #1c1c1c',
          borderRadius: '100px',
          padding: '12px 32px',
          fontSize: '14px',
          fontWeight: 500,
          fontFamily: 'DM Sans, sans-serif',
          color: '#1c1c1c',
          cursor: 'pointer',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          letterSpacing: '0.01em'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#1c1c1c';
          e.currentTarget.style.color = '#f5f4f2';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = '#1c1c1c';
        }}
      >
        Try another PDF
      </button>
    </div>
  );
}

export default ScoreCard;