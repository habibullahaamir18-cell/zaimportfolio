import React from 'react';
import { SOCIALS, PERSONAL_INFO } from '../constants';
import { Github, Linkedin, Twitter, Dribbble } from 'lucide-react';

const iconMap: Record<string, React.FC<any>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble
};

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          {SOCIALS.map((social) => {
            const Icon = iconMap[social.icon.toLowerCase()] || Github;
            return (
              <a 
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-indigo-400 transition-colors transform hover:scale-110"
                aria-label={social.platform}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;