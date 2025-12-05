import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SOCIALS } from '../constants';
// Import the image from assets folder
import profileImage from '../assets/morvin.jpeg';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-32 pb-20 px-4">
      {/* Dynamic Background */}
      <div className="absolute inset-0 w-full h-full bg-[#030014]">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-primary/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute top-[20%] left-[50%] transform -translate-x-1/2 w-[600px] h-[600px] bg-brand-primary/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse-slow" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Profile Image with Glowing Ring & Floating Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          whileHover={{ scale: 1.05 }}
          transition={{ 
            opacity: { duration: 0.8 },
            scale: { duration: 0.8, type: "spring" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            default: { duration: 0.3 }
          }}
          className="mb-10 md:mb-12 relative group cursor-pointer"
        >
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary opacity-75 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500 animate-tilt"></div>
          
          {/* Increased Size */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full p-[3px] bg-brand-dark relative z-10 border border-white/10 shadow-2xl shadow-brand-primary/20">
            <div className="w-full h-full rounded-full overflow-hidden bg-brand-dark relative">
               {/* 
                  NOTE: Using imported image from assets folder
                  object-[50%_20%] positions the image to focus on the face/upper body 
                  (Center horizontally, 20% from the top vertically).
               */}
               <img 
                 src={profileImage} 
                 alt={PERSONAL_INFO.name} 
                 className="w-full h-full object-cover object-[50%_20%] filter brightness-110 contrast-110 group-hover:scale-110 transition-transform duration-500 ease-out"
               />
            </div>
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/10 backdrop-blur-md"
        >
           <Sparkles size={14} className="text-brand-secondary" />
           <span className="text-xs font-medium text-brand-secondary tracking-wide uppercase">Open to Work</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 font-display"
        >
          <span className="text-white">I'm </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-secondary via-brand-text to-brand-primary text-glow">
            {PERSONAL_INFO.name}
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-400 mb-8 max-w-3xl font-light px-4"
        >
          Software Developer • <span className="text-brand-primary font-medium">AI-ML Engineer</span> • Creator
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-2xl text-gray-400 text-base md:text-lg mb-10 leading-relaxed px-4"
        >
          {PERSONAL_INFO.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-5 mb-12 w-full sm:w-auto px-4 sm:px-0"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3.5 bg-brand-primary text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(112,66,248,0.5)] text-center"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine"></div>
            <span className="relative z-10">View My Work</span>
          </a>
          <a
            href="#"
            className="px-8 py-3.5 border border-white/10 bg-white/5 text-white font-medium rounded-lg hover:bg-white/10 hover:border-brand-secondary/50 transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm"
        >
          {SOCIALS.map((social) => (
             <a 
               key={social.name}
               href={social.url}
               target="_blank"
               rel="noopener noreferrer"
               className="text-gray-400 hover:text-brand-secondary hover:-translate-y-1 transition-all duration-300"
               title={social.name}
             >
               <social.icon size={22} />
             </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500 animate-bounce cursor-pointer hover:text-brand-primary hidden sm:block"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;