
import React from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';
import { User, Palette, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Section id="about">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 flex items-center gap-3">
            <span className="w-16 h-1.5 bg-indigo-500 block rounded-full"></span>
            About Me
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 font-light">
            {PERSONAL_INFO.about}
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">User-Centered Design</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Deep understanding of user research, persona building, and usability testing to create meaningful experiences.</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Visual Storytelling</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Leveraging a strong graphic design background to craft intuitive and aesthetically pleasing interfaces.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-lg bg-pink-500/10 text-pink-400">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Strategic Thinking</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Bridging design with business and technology through my BBIT background to ensure feasible and impactful solutions.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="order-1 md:order-2 relative group">
          <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
          <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02]">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop" 
              alt="Workspace" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8">
               <div className="inline-block px-3 py-1 mb-2 bg-indigo-500 text-white text-xs font-bold tracking-wider uppercase rounded-full">Status</div>
               <p className="text-2xl font-bold text-white">Open to Work</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
