import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import HomePage from './components/pages/HomePage';
import WorkPage from './components/pages/WorkPage';
import AboutPage from './components/pages/AboutPage';
import ProjectDetail from './components/pages/ProjectDetail';

const App = () => {
  const handleMailClick = () => {
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=salonibhanuse353@gmail.com', '_blank');
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#121212] text-white font-serif">
        <Header handleMailClick={handleMailClick} />
        
        <main className="pt-24">
          <Routes>
            <Route path="/" element={<HomePage handleMailClick={handleMailClick} />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/about" element={<AboutPage handleMailClick={handleMailClick} />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;