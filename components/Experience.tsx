import React from 'react';
import Section from './Section';
import { EXPERIENCE } from '../constants';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <Section id="experience" className="my-20">
      <div className="flex flex-col items-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
          Professional Journey
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
      </div>
      
      <div className="relative max-w-5xl mx-auto px-4">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent transform md:-translate-x-1/2"></div>
        
        {EXPERIENCE.map((exp, index) => (
          <motion.div 
            key={exp.id} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className={`relative mb-20 flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            
            {/* Center Dot */}
            <div className="absolute left-8 md:left-1/2 w-5 h-5 bg-[#0a0a0a] rounded-full border-4 border-indigo-500 transform -translate-x-[11px] md:-translate-x-1/2 mt-1.5 z-10 shadow-[0_0_15px_rgba(99,102,241,1)]"></div>
            
            {/* Spacer */}
            <div className="hidden md:block md:w-1/2"></div>
            
            {/* Content Card */}
            <div className={`pl-20 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 text-left' : 'md:pl-16 text-left'}`}>
              <div className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 backdrop-blur-sm transition-all duration-500 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                    <div className="flex flex-col gap-2 mb-4">
                    <span className="inline-block self-start px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {exp.period}
                    </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                    {exp.role}
                    </h3>
                    <h4 className="text-lg text-gray-400 mb-6 font-medium">
                    {exp.company}
                    </h4>
                    <p className="text-gray-400 text-sm leading-7">
                    {exp.description}
                    </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;