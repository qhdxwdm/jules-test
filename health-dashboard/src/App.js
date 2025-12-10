import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import BloodGlucose from './pages/BloodGlucose';
import Dietary from './pages/Dietary';
import Consultations from './pages/Consultations';
import Chat from './pages/Chat';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/blood-glucose" element={<BloodGlucose />} />
      <Route path="/dietary" element={<Dietary />} />
      <Route path="/consultations" element={<Consultations />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
