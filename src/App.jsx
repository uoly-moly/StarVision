// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import ConstellationSearch from './components/ConstellationSearch';
import CosmicEvents from './components/CosmicEvents';
import Skygazer from './components/Skygazer';
import MeteorShowers from './components/MeteorShowers'; // <-- Import the new page

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Skygazer />} />
        <Route path="constellations" element={<ConstellationSearch />} />
        <Route path="events" element={<CosmicEvents />} />
        <Route path="skygazer" element={<Skygazer />} />
        <Route path="showers" element={<MeteorShowers />} /> {/* <-- Add the new route */}
      </Route>
    </Routes>
  );
}