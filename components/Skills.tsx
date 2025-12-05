import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  return (
    <SectionWrapper id="skills" className="bg-[#050212] relative">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Header */}
        <div className="lg:w-1/3">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">Technical Skills</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
             My technical proficiency spans across full-stack development, mobile apps, and artificial intelligence. I'm constantly learning and adapting to new technologies.
          </p>
          
          <div className="p-8 bg-gradient-to-br from-[#0f0c29] to-[#0a0818] rounded-2xl border border-brand-primary/10">
             <h3 className="text-xl font-bold text-brand-secondary mb-6 font-display">Primary Stack</h3>
             <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                  Typescript & React
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                  Flutter & Dart
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                  Python (AI/ML)
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                  SQL Server & Data Engineering
                </li>
             </ul>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {SKILLS.map((skill, index) => (
            <div key={index} className="relative group cursor-default">
              <div className="flex justify-between items-end mb-3">
                <span className="text-white font-medium tracking-wide group-hover:text-brand-secondary transition-colors duration-300">{skill.name}</span>
                <span className="text-brand-primary font-mono text-sm group-hover:text-brand-secondary transition-colors duration-300">{skill.level}%</span>
              </div>
              
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/5 relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                  className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary relative overflow-hidden group-hover:brightness-125 transition-all duration-300"
                >
                    {/* Continuous Wave Animation */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-wave"></div>
                    
                    {/* Tip Glow */}
                    <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_white] animate-pulse"></div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
};

export default Skills;