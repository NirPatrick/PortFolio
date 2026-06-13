import React from 'react';
import { Layout, Server, Database, LucideIcon } from 'lucide-react';

const SkillCategory = ({ title, icon: Icon, skills }: { title: string, icon: LucideIcon, skills: string[] }) => (
  <div className="glass-card p-8 rounded-2xl">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 bg-cyan-500/10 rounded-xl">
        <Icon size={28} className="text-cyan-400" />
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-300 text-sm font-medium hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const categories = [
    {
      title: "Frontend",
      icon: Layout,
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
      title: "Backend & Infra",
      icon: Server,
      skills: ["NestJS", "Node.js", "Docker", "PostgreSQL", "PostGIS", "Redis"]
    },
    {
      title: "Outils & Data",
      icon: Database,
      skills: ["Git/GitHub", "OpenStreetMap", "Figma", "QGIS", "Python"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Mes Compétences</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl">
            Un ensemble d&apos;outils modernes pour bâtir des applications robustes, scalables et centrées sur l&apos;utilisateur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <SkillCategory key={cat.title} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
