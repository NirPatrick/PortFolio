import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  description: string;
  technos: string[];
  demoLink?: string;
  githubLink?: string;
  imagePlaceholder?: string;
}

const ProjectCard = ({ title, description, technos, demoLink, githubLink, imagePlaceholder }: ProjectCardProps) => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full">
      {/* Visual Placeholder */}
      <div className="h-48 bg-slate-900 relative overflow-hidden flex items-center justify-center border-b border-slate-800/50">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-600/10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <span className="text-slate-700 font-bold text-2xl uppercase tracking-widest">{imagePlaceholder || title[0]}</span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
        <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {technos.map((tech) => (
            <span key={tech} className="text-[10px] uppercase tracking-wider font-bold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded border border-cyan-400/20">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-slate-800/50">
          <Link
            href={demoLink || "#"}
            className="flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-400 transition-colors"
          >
            <ExternalLink size={16} />
            Démo
          </Link>
          <Link
            href={githubLink || "#"}
            className="flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-400 transition-colors"
          >
            <Github size={16} />
            GitHub
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
