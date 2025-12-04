
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of navbar roughly
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-44 pb-20 md:pt-32 z-10">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="z-20 text-center px-4 md:px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 relative inline-block group"
        >
          <div className="absolute inset-0 bg-indigo-500 rounded-full blur-[40px] opacity-20 group-hover:opacity-50 transition-opacity duration-700 animate-pulse"></div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-32 h-32 md:w-48 md:h-48 mx-auto rounded-full p-1 bg-gradient-to-br from-white/20 via-indigo-500/20 to-white/5 backdrop-blur-md border border-white/10 relative z-10 shadow-2xl"
          >
             <div className="w-full h-full rounded-full overflow-hidden bg-black/50">
                <img 
                  src={PERSONAL_INFO.avatar} 
                  alt={PERSONAL_INFO.name} 
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-700 hover:scale-110"
                />
             </div>
          </motion.div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-sm md:text-lg font-mono text-indigo-400 mb-6 tracking-[0.2em] uppercase"
        >
          Hello, I am
        </motion.h2>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight leading-[1.1] uppercase"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-100 to-gray-600 drop-shadow-lg block sm:inline">
            {PERSONAL_INFO.name.split(' ')[0]}
          </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-indigo-300 via-indigo-100 to-white drop-shadow-lg block sm:inline sm:ml-4">
             {PERSONAL_INFO.name.split(' ')[1]}
          </span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center gap-6 mb-12"
        >
           <p className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed px-4">
            {PERSONAL_INFO.tagline}
          </p>
           <div className="flex flex-wrap justify-center gap-3">
             <p className="text-xs md:text-sm text-indigo-300 font-mono border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 rounded-full backdrop-blur-sm uppercase tracking-wide">
               UX/Product Designer
             </p>
             <p className="text-xs md:text-sm text-purple-300 font-mono border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 rounded-full backdrop-blur-sm uppercase tracking-wide">
               BBIT Scholar
             </p>
             <p className="text-xs md:text-sm text-pink-300 font-mono border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 rounded-full backdrop-blur-sm uppercase tracking-wide">
               Freelancer
             </p>
           </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 px-4"
        >
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, 'contact')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95 text-center cursor-pointer z-30"
          >
            Get in Touch
          </a>
          <a 
            href="#projects" 
            onClick={(e) => scrollToSection(e, 'projects')}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-medium text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-md hover:scale-105 active:scale-95 text-center cursor-pointer z-30"
          >
            View Work
          </a>
        </motion.div>
      </div>

      <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5, duration: 1 }}
           className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer z-20"
           onClick={(e) => scrollToSection(e as any, 'about')}
        >
          <ArrowDown className="w-6 h-6 text-gray-500/50 hover:text-white transition-colors" />
      </motion.div>
    </div>
  );
};

export default Hero;
