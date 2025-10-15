// src/components/CosmicEvents.jsx
import React, { useState } from 'react';
import useStarfield from '../hooks/useStarfield';
import useAI from '../hooks/useAI';

export default function CosmicEvents() {
  useStarfield();
  const [country, setCountry] = useState('');
  const [formError, setFormError] = useState('');
  const { loading, error: apiError, data: htmlResult, callAI } = useAI();

  function handleFetch() {
    if (!country.trim()) {
      setFormError('Please enter a country name.');
      return;
    }
    setFormError('');
    // UPDATED PROMPT: Asks for simple, unstyled HTML.
    const prompt = `Find a list of major upcoming astronomical events visible from ${country} for the next 6 months. Format the response as simple, unstyled HTML using only <p>, <strong>, <ul>, and <li> tags. Do not use any container divs or add any background colors.`;
    callAI(prompt);
  }

  return (
    <div className="min-h-screen relative">
      <canvas id="starfield" className="fixed inset-0 -z-10" />
      <div id="mouse-gradient" className="fixed inset-0 -z-20 pointer-events-none" />
      <main className="px-4 py-16 pt-24">
        <section className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Upcoming <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-300">Cosmic Events</span></h1>
          <p className="text-lg text-gray-400 mb-10">Enter your country to discover upcoming meteor showers, eclipses, and more.</p>

          <div className="relative max-w-2xl mx-auto">
            <input
              value={country}
              onChange={e => setCountry(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleFetch(); }}
              placeholder="e.g., India, United States, Brazil..."
              className="w-full bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 rounded-full py-4 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button onClick={handleFetch} aria-label="Fetch Events" className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-500 hover:bg-cyan-400 transition-colors rounded-full p-3 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>
        </section>

        <section className="max-w-4xl mx-auto mt-16 text-left">
          {loading && (
            <div className="flex justify-center items-center gap-4 text-xl">
              <div className="loader w-10 h-10 border-4 border-l-cyan-500 rounded-full animate-spin" />
              <span>Searching for cosmic events...</span>
            </div>
          )}
          {(apiError || formError) && <div className="text-red-400 p-4 bg-red-900/20 rounded-2xl">{apiError || formError}</div>}
          {/* ADDED CLASSNAME HERE */}
          {htmlResult && <div className="ai-generated-content bg-gray-900/30 p-8 rounded-2xl shadow-2xl border border-gray-700/50" dangerouslySetInnerHTML={{ __html: htmlResult }} />}
        </section>
      </main>
    </div>
  );
}