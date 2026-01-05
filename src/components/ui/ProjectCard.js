import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/project/${project.id}`);
  };

  return (
    <div 
      className="bg-[#1F1F1F] rounded-3xl p-6 hover:scale-105 transition-transform cursor-pointer"
    >
      <div className="bg-[#2D2D2D] rounded-2xl overflow-hidden mb-6 aspect-video">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
        <div 
          onClick={handleViewDetails}
          className="w-12 h-12 bg-[#BB86FC] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#9965DA] transition-colors"
        >
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;