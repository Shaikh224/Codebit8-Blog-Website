import React, { useState } from 'react';
import { simplifyText } from './nlp';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleConvertClick = () => {
    setLoading(true);
    setTimeout(() => {
      const simplifiedText = simplifyText(inputText);
      setOutputText(simplifiedText);
      setLoading(false);
    }, 500); // Simulate processing delay
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <div className="w-full max-w-xl p-4 bg-white shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">AI to Human Text Converter</h1>
        <textarea
          value={inputText}
          onChange={handleInputChange}
          placeholder="Enter AI-generated text here..."
          rows="10"
          className="w-full p-2 border border-gray-300 rounded mb-4"
        />
        <button
          onClick={handleConvertClick}
          disabled={loading}
          className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-blue-300"
        >
          {loading ? 'Converting...' : 'Convert to Human Text'}
        </button>
        {outputText && (
          <div className="mt-4 p-4 border border-gray-300 rounded bg-gray-50">
            <h2 className="text-xl font-semibold mb-2">Human-readable text:</h2>
            <p>{outputText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
