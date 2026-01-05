import React from 'react';
import portfolioData from '../../data/portfolioData';
import ProjectCard from '../ui/ProjectCard';

const WorkPage = () => {
  return (
    <div className="min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-5xl font-bold">Featured work</h2>
          <button className="bg-[#03DAC6] text-black px-6 py-2 rounded-full hover:bg-[#03EAD6] transition-colors">
            See all work
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkPage;