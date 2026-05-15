// Create a file upload component that accepts only PDF files
// Show the filename after selection
// Show an error if a non-PDF file is uploaded
// Call onFileSelect prop when a valid PDF is selected
import React, { useState } from 'react';

function FileUpload({ onFileSelect }) {
  const [error, setError] = useState('');
  const [filename, setFilename] = useState('');
    const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type === 'application/pdf') {
        setError('');
        setFilename(file.name);
        onFileSelect(file);
        } else {
        setError('Please upload a valid PDF file.');
        setFilename('');
        }
    }
    };
    return (
    <div>
        <input type="file" accept="application/pdf" onChange={handleFileChange} />
        {filename && <p>Selected file: {filename}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
    );
}
export default FileUpload;