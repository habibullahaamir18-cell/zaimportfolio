import React from 'react';
import Section from './Section';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  return (
    <Section id="skills" className="my-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Technical Arsenal</h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-400 max-w-xl mx-auto text-lg font-light">
          A carefully cultivated set of technologies used to build performant, scalable, and beautiful applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILLS.map((skillGroup, idx) => (
          <motion.div 
            key={skillGroup.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group relative bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-indigo-500/40 transition-all duration-500 backdrop-blur-sm overflow-hidden hover:shadow-[0_0_50px_rgba(79,70,229,0.1)]"
          >
            {/* Dynamic Background Gradient on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-indigo-300 transition-colors">
                {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                    <span 
                    key={skill}
                    className="px-4 py-2 bg-black/40 rounded-xl text-sm font-medium text-gray-400 border border-white/5 group-hover:border-indigo-500/30 group-hover:text-white group-hover:bg-indigo-500/10 transition-all duration-300 cursor-default"
                    >
                    {skill}
                    </span>
                ))}
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;