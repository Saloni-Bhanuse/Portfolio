import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ handleMailClick }) => {
  return (
    <footer className="bg-[#121212] text-white px-8 md:px-20 py-16 md:py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
          <div className="flex items-start gap-6">
            <Link to="/" className="flex-shrink-0">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#BB86FC] rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-lg shadow-[#BB86FC]/20">
                <span className="text-black text-3xl md:text-4xl font-serif font-bold">S</span>
              </div>
            </Link>
            <div className="font-sans">
              <p className="mb-3 text-base md:text-lg text-white/80 leading-relaxed">
                Say hey to Saloni at{' '}
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=salonibhanuse353@gmail.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#BB86FC] hover:text-[#03DAC6] transition-colors font-medium"
                >
                  salonibhanuse353@gmail.com
                </a>
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                or view my full work experience on LinkedIn{' '}
                <a 
                  href="https://www.linkedin.com/in/saloni-bhanuse/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline text-[#BB86FC] hover:text-[#03DAC6] transition-colors font-medium"
                >
                  LinkedIn
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6 md:gap-8 text-left md:text-right">
            <Link 
              to="/work" 
              className="text-3xl md:text-5xl font-serif font-bold hover:text-[#03DAC6] transition-colors"
            >
              Work
            </Link>
            <Link 
              to="/about" 
              className="text-3xl md:text-5xl font-serif font-bold hover:text-[#03DAC6] transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;