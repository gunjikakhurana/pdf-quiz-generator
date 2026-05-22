import { useState } from 'react';

function FileUpload({ onFileSelect }) {
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    handleFile(file);
  };

  const handleFile = (file) => {
    if (file) {
      if (file.type === 'application/pdf') {
        setError('');
        onFileSelect(file);
      } else {
        setError('Only PDF files are accepted.');
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div>
      <label
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          display: 'block',
          border: `1.5px dashed ${dragging ? '#8a7968' : '#d4cdc4'}`,
          borderRadius: '14px',
          padding: '48px 32px',
          textAlign: 'center',
          cursor: 'pointer',
          background: dragging ? '#faf9f7' : 'transparent',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div style={{
          width: '44px',
          height: '44px',
          background: '#f0ece6',
          borderRadius: '12px',
          margin: '0 auto 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px'
        }}>
          📄
        </div>
        <p style={{
          fontSize: '15px',
          fontWeight: 500,
          color: '#1c1c1c',
          marginBottom: '6px',
          fontFamily: 'DM Sans, sans-serif'
        }}>
          Drop your PDF here
        </p>
        <p style={{
          fontSize: '13px',
          color: '#b0a898',
          fontWeight: 300,
          fontFamily: 'DM Sans, sans-serif'
        }}>
          or click to browse — PDF only, max 5MB
        </p>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </label>
      {error && (
        <p style={{
          marginTop: '12px',
          fontSize: '13px',
          color: '#8b3a3a',
          fontFamily: 'DM Sans, sans-serif'
        }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FileUpload;