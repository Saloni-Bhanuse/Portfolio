import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ handleMailClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#121212]/20 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-12">
          <Link 
            to="/work"
            className="text-white text-lg hover:opacity-70 transition-opacity"
          >
            Work
          </Link>
          <Link 
            to="/about"
            className="text-white text-lg hover:opacity-70 transition-opacity"
          >
            About
          </Link>
        </div>

        <Link 
          to="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-12 h-12 bg-[#BB86FC] rounded-full flex items-center justify-center">
            <span className="text-black text-2xl font-bold">S</span>
          </div>
        </Link>

        <button 
          onClick={handleMailClick}
          className="bg-[#03DAC6] text-black px-6 py-2 rounded-full hover:bg-[#03EAD6] transition-colors text-sm"
        >
          Say hey to Saloni
        </button>
      </nav>
    </header>
  );
};

export default Header;