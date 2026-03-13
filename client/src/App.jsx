import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ProfileSetup from './pages/ProfileSetup';
import DailyInput from './pages/DailyInput';
import InsightDashboard from './pages/InsightDashboard';
import GraphDashboard from './pages/GraphDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation />
        <main className="flex-1 container mx-auto p-4 max-w-5xl">
          <Routes>
            <Route path="/" element={<InsightDashboard />} />
            <Route path="/profile" element={<ProfileSetup />} />
            <Route path="/input" element={<DailyInput />} />
            <Route path="/graphs" element={<GraphDashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
