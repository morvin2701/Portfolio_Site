import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <SectionWrapper id="projects" className="bg-[#030014] relative">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">Featured Projects</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          A collection of production-grade applications and AI innovations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div 
            key={project.id}
            className="group relative bg-[#0a0818] rounded-2xl overflow-hidden border border-white/5 hover:border-brand-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-primary/10 flex flex-col h-full"
          >
            {/* Image Container */}
            <div className="relative h-56 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0818] via-transparent to-transparent z-10 opacity-60"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 text-xs font-bold text-white bg-brand-primary/80 backdrop-blur-md rounded-full border border-brand-primary/30">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col relative z-20">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-secondary transition-colors font-display">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 text-xs font-medium bg-brand-primary/10 text-brand-primary rounded-md border border-brand-primary/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                {project.links.demo && (
                  <a 
                    href={project.links.demo} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-brand-secondary transition-colors"
                  >
                    Live Demo <ArrowUpRight size={16} />
                  </a>
                )}
                {project.links.github && (
                  <a 
                    href={project.links.github} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    <Github size={16} /> Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;