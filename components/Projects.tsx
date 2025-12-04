import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  return (
    <Section id="projects">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
           <h2 className="text-3xl md:text-5xl font-bold mb-2">Featured Work</h2>
           <p className="text-gray-400">Selected projects that showcase my passion.</p>
        </div>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-indigo-400 hover:text-white transition-colors pb-1 border-b border-indigo-400/30 hover:border-white">
          View GitHub Profile <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.15)] flex flex-col"
          >
            {/* Image Container */}
            <div className="aspect-[16/10] w-full overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            
            {/* Content */}
            <div className="p-6 relative z-20 flex-1 flex flex-col bg-gradient-to-b from-white/5 to-transparent">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                   <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-gray-300 hover:text-white transition-colors" title="View Code">
                     <Github className="w-5 h-5" />
                   </a>
                   <a href={project.link} className="p-2 rounded-full bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white transition-colors" title="Live Demo">
                     <ExternalLink className="w-5 h-5" />
                   </a>
                </div>
              </div>
              
              <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-mono font-medium text-indigo-200 bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/10">
                    {tag}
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

export default Projects;