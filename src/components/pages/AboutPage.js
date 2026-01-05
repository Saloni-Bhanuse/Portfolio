import React from 'react';
import Footer from '../layout/Footer';

const AboutPage = ({ handleMailClick }) => {
  return (
    <div className="min-h-screen">
      <div className="bg-[#1F1F1F] text-white px-8 py-32 mb-16">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8">
            Innovation starts with a conversation
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl font-sans">
            If you have a new idea, product vision, or challenge, I’d love to help bring it to life through thoughtful frontend engineering.
            </p>
          <button 
            onClick={handleMailClick}
            className="bg-[#03DAC6] text-black px-8 py-3 rounded-full hover:bg-[#03EAD6] transition-colors text-lg font-medium"
          >
            Collab with Saloni
          </button>
        </div>
      </div>

      <Footer handleMailClick={handleMailClick} />
    </div>
  );
};

export default AboutPage;