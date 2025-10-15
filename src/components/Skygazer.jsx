// src/components/Skygazer.jsx
import React, { useState } from 'react';
import useStarfield from '../hooks/useStarfield';
import useAI from '../hooks/useAI';

export default function Skygazer() {
  useStarfield();
  const [imageSrc, setImageSrc] = useState(null);
  const [base64Data, setBase64Data] = useState(null);
  const [formError, setFormError] = useState('');
  const { loading, error: apiError, data: analysisHtml, callAI } = useAI();

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormError('');
    
    if (!file.type.startsWith('image/')) {
        setFormError('Please upload a valid image file (jpeg, png, etc.).');
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setImageSrc(result);
      const parts = result.split(',');
      setBase64Data(parts[1] || null);
    };
    reader.onerror = () => {
        setFormError('Failed to read the file.');
    }
    reader.readAsDataURL(file);
  }

  function analyzeNow() {
    if (!base64Data) {
      setFormError('Please select an image first.');
      return;
    }
    setFormError('');
    // UPDATED PROMPT: Asks for simple, unstyled HTML.
    const prompt = `Analyze this image of the night sky. Identify any visible constellations and prominent stars. For each, provide a short fact and its position in the image. Format the entire response as a single, clean, unstyled HTML block using only <p>, <strong>, <ul>, and <li> tags. Do not use any container divs or add any background colors.`;
    const imageData = {
        mime_type: "image/jpeg",
        data: base64Data
    };
    callAI(prompt, imageData);
  }

  return (
    <div className="min-h-screen relative">
      <canvas id="starfield" className="fixed inset-0 -z-10" />
      <div id="mouse-gradient" className="fixed inset-0 -z-20 pointer-events-none" />

      <main className="px-4 pt-24">
        <section className="text-center py-16">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Identify Constellations with <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-300">AI</span></h1>
          <p className="text-lg text-gray-400 mb-10">Upload a photo of the night sky and let our AI analyze it.</p>

          <div className="inline-block relative">
            <label className="cursor-pointer px-8 py-3 rounded-full font-bold bg-cyan-500 text-[#0a0e27] hover:bg-cyan-400 transition-all">
              Upload Your Sky Photo
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </label>
          </div>
        </section>

        {(formError && !imageSrc) && <div className="max-w-4xl mx-auto text-red-400 p-4 bg-red-900/20 rounded-2xl">{formError}</div>}
        
        {imageSrc && (
          <section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 pb-20">
            <div>
              <img src={imageSrc} alt="Night sky preview" className="rounded-2xl shadow-2xl object-cover w-full aspect-square" />
              <div className="mt-4 text-center">
                <button onClick={analyzeNow} disabled={loading} className="px-8 py-3 rounded-full font-bold bg-cyan-500 text-[#0a0e27] hover:bg-cyan-400 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                  {loading ? 'Analyzing...' : 'Analyze Now'}
                </button>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4 text-white">Analysis Results</h2>
              {loading && <div className="flex justify-center items-center gap-4 text-xl"><div className="loader w-10 h-10 border-4 border-l-cyan-500 rounded-full animate-spin"/></div>}
              {apiError && <p className="text-red-400 p-4 bg-red-900/20 rounded-xl">An error occurred during analysis. Please check the console for details.</p>}
              {analysisHtml ? (
                // ADDED CLASSNAME HERE
                <div className="ai-generated-content text-gray-300 space-y-4 leading-relaxed bg-gray-900/30 p-6 rounded-xl" dangerouslySetInnerHTML={{ __html: analysisHtml }} />
              ) : (
                !loading && <div className="text-gray-400">Your analysis will appear here.</div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}