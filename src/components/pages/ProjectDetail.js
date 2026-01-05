import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import portfolioData from '../../data/portfolioData';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the project by id
  const project = portfolioData.projects.find(p => p.id === parseInt(id));
  
  // Handle if project not found
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#121212] text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Project not found</h2>
          <button 
            onClick={() => navigate('/work')}
            className="bg-[#03DAC6] text-black px-6 py-2 rounded-full hover:bg-[#03EAD6] transition-colors"
          >
            Back to Work
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#121212] text-white pt-24 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#BB86FC] mb-8 hover:opacity-80 transition-opacity"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>

        <div className="bg-[#1F1F1F] rounded-3xl p-8">
          
          {/* Project Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-8">{project.title}</h1>

          {/* Cover Image */}
          <div className="bg-[#2D2D2D] rounded-2xl overflow-hidden mb-8 aspect-video">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover" 
            />
          </div>

          

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* LEFT COLUMN */}
            <div className="md:col-span-2">

              {/* Project Overview */}
              <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
              <p className="text-lg mb-10">{project.short_desc}</p>

              {/* Key Features */}
              <h2 className="text-2xl font-bold mb-4">Key Features</h2>
              <ul className="list-disc list-inside space-y-2 mb-10">
                {project.key_features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              {/* Technologies Used */}
              <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-3 mb-10">
                {project.skills.map((skill, i) => (
                  <span key={i} className="bg-[#2D2D2D] px-4 py-2 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Screenshots Section */}
              {project.screenshots?.length > 0 && (
                <>
                  <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
                  <div className="space-y-6">
                    {project.screenshots.map((shot, i) => (
                      <img 
                        key={i}
                        src={shot}
                        alt={`Screenshot ${i + 1}`}
                        className="rounded-xl w-full"
                      />
                    ))}
                  </div>
                </>
              )}
              <p className="text-lg mb-10">{project.paragraph}</p>

            </div>

            {/* RIGHT SIDEBAR */}
            <div className="bg-[#2D2D2D] p-6 rounded-2xl h-fit">

              {/* <h3 className="text-xl font-bold mb-4">Project Details</h3> */}

              <div className="space-y-4">

                <div>
                  <p className="text-[#BB86FC] font-semibold">Client</p>
                  <p>{project.title}</p>
                </div>

                {project.timeline && (
                  <div>
                    <p className="text-[#BB86FC] font-semibold">Timeline</p>
                    <p>{project.timeline}</p>
                  </div>
                )}

                <div>
                  <p className="text-[#BB86FC] font-semibold">Role</p>
                  <p>{project.role}</p>
                </div>

                <div>
                  <p className="text-[#BB86FC] font-semibold">Role</p>
                  <p>{project.project_type}</p>
                </div>

                <div className="pt-4">
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#03DAC6] text-black text-center py-3 rounded-full hover:bg-[#03EAD6] transition-colors"
                  >
                    Visit Live Site
                  </a>
                </div>

                <div className="pt-4">
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=salonibhanuse353@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#03DAC6] text-black text-center py-3 rounded-full hover:bg-[#03EAD6] transition-colors"
                  >
                    Say hey to Saloni
                  </a>
                </div>


              </div>

            </div>
          </div>

        </div>
      </div>
    </div>

  );
};

export default ProjectDetail;