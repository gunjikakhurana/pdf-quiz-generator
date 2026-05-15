import { useState } from 'react';
import FileUpload from './components/FileUpload';
import usePdfExtractor from './hooks/usePdfExtractor';

function App() {
  const [file, setFile] = useState(null);
  const { text, loading, error } = usePdfExtractor(file);

  return (
    <div>
      <h1>PDF Quiz Generator</h1>
      <FileUpload onFileSelect={setFile} />
      {loading && <p>Extracting text...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {text && <p>Text extracted successfully! {text.length} characters found.</p>}
    </div>
  );
}

export default App;