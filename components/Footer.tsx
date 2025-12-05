import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#010008] border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm mb-2">
          &copy; {PERSONAL_INFO.copyrightYear} Developed by <span className="text-brand-secondary">{PERSONAL_INFO.name}</span> — DataCare Softech
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
           <span>Built with React & Tailwind</span>
           <Heart size={10} className="text-brand-primary" fill="currentColor" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;