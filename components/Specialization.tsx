import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SPECIALTIES } from '../constants';

const Specialization: React.FC = () => {
  return (
    <SectionWrapper id="specialization" className="bg-[#050212] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">My Specializations</h2>
        <p className="text-brand-muted max-w-2xl mx-auto">
          Blending cutting-edge AI research with robust software engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {SPECIALTIES.map((spec, index) => (
          <div 
            key={index}
            className="group relative p-8 bg-brand-card rounded-2xl border border-white/5 hover:border-brand-secondary/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                <spec.icon className="w-7 h-7 text-brand-primary group-hover:text-brand-secondary transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-secondary transition-colors">{spec.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{spec.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Specialization;