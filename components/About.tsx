import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PERSONAL_INFO } from '../constants';
import { Brain, Smartphone, Code2, Database, Server, Palette } from 'lucide-react';

const highlights = [
  { label: "AI/ML & Deep Learning", icon: Brain },
  { label: "Flutter Development", icon: Smartphone },
  { label: "React & TypeScript", icon: Code2 },
  { label: "SQL Data Engineering", icon: Database },
  { label: "Node.js Architecture", icon: Server },
  { label: "Pixel-Perfect Design", icon: Palette },
];

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-[#030014]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Bio Text */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Me</span>
          </h2>
          <div className="text-gray-300 text-lg leading-relaxed space-y-4">
            <p>
              I'm <span className="text-brand-secondary font-semibold">{PERSONAL_INFO.name}</span>, a passionate Developer and AI/ML Engineer at DataCare Softech.
            </p>
            <p className="text-gray-400">
              {PERSONAL_INFO.aboutBio}
            </p>
          </div>
          
          <div className="flex items-center gap-4 pt-4">
             <div className="h-[2px] w-12 bg-brand-primary"></div>
             <span className="text-sm uppercase tracking-widest text-brand-muted">Based in India</span>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="p-6 bg-[#0f0c29]/50 border border-brand-primary/10 backdrop-blur-sm rounded-2xl hover:bg-brand-primary/10 hover:border-brand-primary/30 transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-4 group-hover:bg-brand-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-brand-primary group-hover:text-brand-secondary transition-colors" />
              </div>
              <h3 className="text-sm font-medium text-gray-200 group-hover:text-white">
                {item.label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;