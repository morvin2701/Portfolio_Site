import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SOCIALS } from '../constants';
import { Send, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" className="bg-[#050212]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Contact Info Side */}
          <div className="p-8 md:p-12 bg-gradient-to-br from-brand-primary/20 to-[#030014] rounded-3xl border border-white/5 relative overflow-hidden flex flex-col justify-between">
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
             
             <div>
               <h3 className="text-4xl font-bold font-display text-white mb-6">Let's work together</h3>
               <p className="text-gray-300 mb-10 leading-relaxed text-lg">
                 Have a project in mind or want to discuss AI solutions? I'm always open to new opportunities and collaborations.
               </p>
               
               <div className="space-y-6">
                  <a href={`mailto:${SOCIALS.find(s => s.name === 'Email')?.url.replace('mailto:', '')}`} className="flex items-center gap-4 text-white group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                      <Mail size={20} />
                    </div>
                    <div>
                       <p className="text-sm text-gray-400">Email Me</p>
                       <p className="text-lg font-medium">morvinvekariya@gmail.com</p>
                    </div>
                  </a>
               </div>
             </div>

             <div className="mt-12">
               <p className="text-sm text-gray-500 mb-4 uppercase tracking-wider">Follow Me</p>
               <div className="flex gap-4">
                  {SOCIALS.filter(s => s.name !== 'Email').map((social) => (
                    <a 
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:border-brand-secondary hover:bg-brand-secondary/10 transition-all duration-300"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
               </div>
             </div>
          </div>

          {/* Form Side */}
          <div className="p-8 md:p-12 bg-[#0a0818] rounded-3xl border border-white/5">
            <h3 className="text-2xl font-bold text-white mb-6 font-display">Send a Message</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#030014] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all placeholder-gray-600"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-[#030014] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all placeholder-gray-600"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-[#030014] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all placeholder-gray-600 resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button 
                type="button"
                className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(112,66,248,0.4)] transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;