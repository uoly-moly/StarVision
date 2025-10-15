// src/components/ConstellationSearch.jsx
import React, { useState, useEffect } from 'react';
import { constellations } from '../data/constellations';
import useStarfield from '../hooks/useStarfield';
import useAI from '../hooks/useAI';
import ConstellationChart from './ConstellationChart';

export default function ConstellationSearch() {
  useStarfield();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [result, setResult] = useState(null);
  const [searchError, setSearchError] = useState('');

  const { loading: loadingLive, error: liveError, data: liveData, callAI } = useAI();

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }
    const filtered = constellations.filter(c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(filtered);
  }, [query]);

  function fetchLivePosition(constellationName) {
    // This prompt is now more specific to prevent unwanted styling.
    const prompt = `Provide the current visibility details for the constellation ${constellationName} from Mumbai, India, for today's date. Include its approximate Right Ascension (RA) and Declination (DEC). Format the response as simple, unstyled HTML using only <p> and <strong> tags for structure and emphasis. Do not use any container divs or add any background colors.`;
    callAI(prompt);
  }

  function handleSelect(name) {
    const found = constellations.find(c => c.name === name);
    setResult(found);
    setSuggestions([]);
    setQuery(name);
    setSearchError('');
    fetchLivePosition(name);
  }

  function handleSearch() {
    const found = constellations.find(c => c.name.toLowerCase() === query.trim().toLowerCase());
    setSuggestions([]);
    if (found) {
      setResult(found);
      fetchLivePosition(found.name);
      setSearchError('');
    } else {
      setResult(null);
      setSearchError(`Could not find a constellation named "${query}".`);
    }
  }

  return (
    <div className="min-h-screen relative">
      <canvas id="starfield" className="fixed inset-0 -z-10" />
      <div id="mouse-gradient" className="fixed inset-0 -z-20 pointer-events-none" />
      
      <main className="px-4 py-16 pt-24">
        <section className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Explore the <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-300">Cosmos</span>
          </h1>
          <p className="text-lg text-gray-400 mb-8">Search any of the 88 modern constellations.</p>
          <div className="relative max-w-2xl mx-auto">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSearch(); }}
              placeholder="Search by name or subtitle (e.g., Orion, The Hunter)"
              className="w-full bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 rounded-full py-4 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            />
            <button onClick={handleSearch} aria-label="Search" className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-500 hover:bg-cyan-400 transition-colors rounded-full p-3 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-2xl z-10 shadow-2xl overflow-hidden">
                {suggestions.map(s => (
                  <div key={s.id} className="p-4 hover:bg-cyan-900/50 cursor-pointer" onClick={() => handleSelect(s.name)}>
                    <p className="font-bold text-white">{s.name}</p>
                    <p className="text-sm text-gray-400">{s.subtitle}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="max-w-3xl mx-auto mt-12">
          {searchError && <div className="text-red-400 p-4 bg-red-900/20 rounded-2xl">{searchError}</div>}
          {result && (
            <div className="bg-gray-900/30 p-8 rounded-2xl shadow-2xl border border-gray-700/50">
              <h2 className="text-4xl font-bold mb-2 text-white">{result.name}</h2>
              <p className="text-xl text-cyan-400">{result.subtitle}</p>
              <h3 className="text-2xl font-bold text-white mt-4">Description</h3>
              <p className="text-gray-400">{result.description}</p>
              <h3 className="text-2xl font-bold text-white mt-6">Mythology</h3>
              <p className="text-gray-400">{result.mythology}</p>

              <ConstellationChart constellationName={result.name} />

              <div className="bg-gray-900/50 p-6 rounded-xl mt-6">
                <div className="flex items-center gap-3">
                  {loadingLive && <div className="loader w-6 h-6 border-4 border-l-cyan-500 rounded-full animate-spin flex-shrink-0" />}
                  <div className="text-gray-300">
                    {liveError && <p className="text-red-400">Could not retrieve live data.</p>}
                    {liveData ? (
                      // This div now has the new class to apply the CSS override.
                      <div className="live-data-content" dangerouslySetInnerHTML={{ __html: liveData }} />
                    ) : (
                      !loadingLive && <p>Live visibility details will appear here.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}