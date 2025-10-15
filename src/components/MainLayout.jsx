// src/components/MainLayout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <>
      <nav className="p-4 bg-transparent absolute w-full z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-wider text-white">
             <svg className="w-8 h-8 text-[#22d3ee]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
             <span>STARVISION</span>
          </Link>
          <div className="flex gap-6">
            <Link to="/showers" className="text-gray-300 hover:text-white transition-colors">Meteor Showers</Link> {/* <-- Add new link */}
            <Link to="/skygazer" className="text-gray-300 hover:text-white transition-colors">AI Sky Analyzer</Link>
            <Link to="/events" className="text-gray-300 hover:text-white transition-colors">Cosmic Events</Link>
            <Link to="/constellations" className="text-gray-300 hover:text-white transition-colors">Constellation Search</Link>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
}