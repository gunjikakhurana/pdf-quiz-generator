import { useState } from 'react';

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
    <div className="flex flex-col items-center gap-4">
      <label className="w-full border-2 border-dashed border-blue-400 rounded-xl p-8 text-center cursor-pointer hover:bg-blue-50 transition">
        <p className="text-blue-600 font-semibold text-lg">Click to upload a PDF</p>
        <p className="text-gray-400 text-sm mt-1">Only PDF files are accepted</p>
        <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
      </label>
      {filename && <p className="text-green-600 font-medium">Selected: {filename}</p>}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}

export default FileUpload;