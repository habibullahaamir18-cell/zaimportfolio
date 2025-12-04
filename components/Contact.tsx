
import React from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section id="contact" className="mb-20">
      <div className="relative rounded-3xl p-1 overflow-hidden">
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse opacity-50 blur-xl"></div>
        
        <div className="relative bg-black/90 rounded-[22px] p-8 md:p-20 text-center overflow-hidden">
           {/* Inner Background Accents */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-600/20 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[80px]"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">Let's Build Something Amazing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg md:text-xl font-light">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <Mail className="w-5 h-5 relative z-10" />
                <span className="relative z-10">{PERSONAL_INFO.email}</span>
              </a>
              <a 
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 backdrop-blur-md cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
