// src/components/MeteorShowers.jsx
import React from 'react';
import useStarfield from '../hooks/useStarfield';
import { meteorShowers } from '../data/meteorShowers';
import MeteorShowerChart from './MeteorShowerChart';

export default function MeteorShowers() {
  useStarfield();

  return (
    <div className="min-h-screen relative">
      <canvas id="starfield" className="fixed inset-0 -z-10" />
      <div id="mouse-gradient" className="fixed inset-0 -z-20 pointer-events-none" />
      <main className="px-4 py-16 pt-24">
        <section className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
            Annual <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-300">Meteor Shower Guide</span>
          </h1>
          <p className="text-lg text-gray-400 mb-12">Discover the best nights of the year to watch for shooting stars. The chart below compares the peak intensity of major showers.</p>
        </section>

        <section className="max-w-5xl mx-auto mb-16">
          <MeteorShowerChart showerData={meteorShowers} />
        </section>

        <section className="max-w-5xl mx-auto">
            <div className="row g-4">
                {meteorShowers.map((shower) => (
                    <div className="col-lg-6" key={shower.id}>
                        {/* Here we use Bootstrap's card component */}
                        <div className="card h-100 bg-gray-900/50 text-white border-gray-700/50">
                            <div className="card-body d-flex flex-column">
                                <h3 className="card-title text-2xl font-bold text-cyan-400">{shower.name}</h3>
                                <p className="card-text text-gray-400 flex-grow-1">{shower.description}</p>
                                {/* Bootstrap's list-group */}
                                <ul className="list-group list-group-flush mt-3">
                                    <li className="list-group-item bg-transparent text-gray-300 border-gray-700/50">
                                        <strong>Active:</strong> {shower.dateRange}
                                    </li>
                                    <li className="list-group-item bg-transparent text-gray-300 border-gray-700/50">
                                        <strong>Peak Date:</strong> {shower.peakDate}
                                    </li>
                                    <li className="list-group-item bg-transparent text-gray-300 border-gray-700/50">
                                        <strong>Radiant:</strong> {shower.radiant}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
      </main>
    </div>
  );
}