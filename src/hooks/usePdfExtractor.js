// Custom hook to extract text from a PDF file using PDF.js
// Accept a PDF file as input
// Return the extracted text, loading state, and error state
import { useState, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();
function usePdfExtractor(file) {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => {
        if (file) {
            setLoading(true);
            const reader = new FileReader();
            reader.onload = async (e) => {
                const typedArray = new Uint8Array(e.target.result);
                try {
                    const pdf = await pdfjsLib.getDocument(typedArray).promise;
                    let extractedText = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const content = await page.getTextContent();
                        const pageText = content.items.map(item => item.str).join(' ');
                        extractedText += pageText + '\n';
                    }
                    setText(extractedText);
                } catch (err) {
                    setError('Error extracting text from PDF: ' + err.message);
                } finally {
                    setLoading(false);
                }
            };
            reader.onerror = (e) => {
                setError('Error reading file: ' + e.target.error.message);
                setLoading(false);
            };
            reader.readAsArrayBuffer(file);
        }
    }, [file]);
    return { text, loading, error };
}
export default usePdfExtractor;
