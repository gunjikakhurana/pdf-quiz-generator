import FileUpload from './components/FileUpload';

function App() {
  const handleFileSelect = (file) => {
    console.log('File selected:', file.name);
  };

  return (
    <div>
      <h1>PDF Quiz Generator</h1>
      <FileUpload onFileSelect={handleFileSelect} />
    </div>
  );
}

export default App;