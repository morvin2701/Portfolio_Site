import React from 'react';
import SectionWrapper from './SectionWrapper';
import { EXPERIENCE } from '../constants';
import { Briefcase, GraduationCap } from 'lucide-react';

const Timeline: React.FC = () => {
  return (
    <SectionWrapper id="experience" className="bg-[#030014]">
       <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">Experience</h2>
        <div className="h-1 w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-white/10 ml-4 md:ml-12 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-12 group">
              {/* Dot */}
              <div className="absolute -left-[6px] top-0 w-3 h-3 rounded-full bg-brand-secondary border border-brand-primary shadow-[0_0_10px_rgba(0,229,255,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
              
              <div className="bg-[#0f0c29]/50 p-8 rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-all duration-300 backdrop-blur-sm group-hover:bg-[#0f0c29]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                      {exp.role}
                    </h3>
                    <p className="text-brand-primary font-medium text-lg mt-1">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mt-3 md:mt-0 bg-white/5 px-4 py-1.5 rounded-full w-fit border border-white/5">
                    {/* Conditionally render icon based on role content */}
                    {exp.role.toLowerCase().includes('b.tech') || exp.role.toLowerCase().includes('school') ? (
                       <GraduationCap size={14} className="text-brand-secondary" />
                    ) : (
                       <Briefcase size={14} className="text-brand-secondary" />
                    )}
                    {exp.period}
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {exp.description.map((point, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start gap-3 text-base">
                      <span className="text-brand-secondary mt-1.5 text-xs">●</span>
                      <span className="leading-relaxed font-light">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Timeline;
