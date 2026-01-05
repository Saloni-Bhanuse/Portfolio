import React from 'react';
import { useNavigate } from 'react-router-dom';
import LiquidEther from '../LiquidEther';
import portfolioData from '../../data/portfolioData';
import ProjectCard from '../ui/ProjectCard';
import Footer from '../layout/Footer';
import saloniImage from '../../assests/img/Saloni Bhanuse.png';

const HomePage = ({ handleMailClick }) => {
  const navigate = useNavigate();
  return (
    <>
      {/* LiquidEther Background - Fixed for entire page */}
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
        <LiquidEther
          colors={['#5227FF', '#FF9FFC', '#B19EEF']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* HomePage Section - Enhanced Banner */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-20 md:pt-32 relative z-10 gap-12 md:gap-16">
        <div className="max-w-3xl md:w-2/5 relative z-10 flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6 text-white">
            Hi, I'm <span className="text-[#03DAC6]">Saloni</span>
          </h2>
          <h6 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold leading-relaxed mb-8 text-white/90">
            From concept to launch — crafting reliable frontend solutions.
          </h6>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 font-sans">
            I take ownership of features, collaborate closely with teams, and ship polished UI using React.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => navigate('/work')}
              className="bg-[#03DAC6] text-black px-8 py-3 rounded-full hover:bg-[#03EAD6] transition-all transform hover:scale-105 font-sans font-medium text-lg shadow-lg shadow-[#03DAC6]/30"
            >
              View My Work
            </button>
            <button 
              onClick={handleMailClick}
              className="bg-transparent border-2 border-[#03DAC6] text-[#03DAC6] px-8 py-3 rounded-full hover:bg-[#03DAC6]/10 transition-all transform hover:scale-105 font-sans font-medium text-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
        
        <div className="w-full md:w-2/5 relative z-10 flex items-center justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#03DAC6] via-[#BB86FC] to-[#5227FF] rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative bg-[#1F1F1F]/80 backdrop-blur-sm rounded-3xl p-4 shadow-2xl">
              <img 
                src={saloniImage} 
                alt="Saloni Bhanuse" 
                className="w-full h-auto rounded-2xl object-cover shadow-xl transform group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WorkPage Section */}
      <section className="min-h-screen px-8 md:px-20 py-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Featured work</h2>
            <button className="bg-[#03DAC6] text-black px-6 py-2 rounded-full hover:bg-[#03EAD6] transition-colors font-sans font-medium">
              See all work
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* AboutPage Section */}
      <section className="min-h-screen relative z-10">
        <div className="bg-[#1F1F1F]/80 backdrop-blur-sm text-white px-8 md:px-20 py-32 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8">
            Innovation starts with a conversation
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl font-sans">
            If you have a new idea, product vision, or challenge, I’d love to help bring it to life through thoughtful frontend engineering.
            </p>
            <button 
              onClick={handleMailClick}
              className="bg-[#03DAC6] text-black px-8 py-3 rounded-full hover:bg-[#03EAD6] transition-colors text-lg font-sans font-medium"
            >
              Let's connect
            </button>
          </div>
        </div>

        <Footer handleMailClick={handleMailClick} />
      </section>
    </>
  );
};

export default HomePage;