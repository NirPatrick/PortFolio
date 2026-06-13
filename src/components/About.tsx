import React from 'react';
import { User, Map, Code2, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">À propos de moi</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
              <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center p-8">
                {/* Illustration placeholder */}
                <div className="grid grid-cols-2 gap-4 w-full h-full">
                  <div className="bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/20">
                    <Code2 className="text-cyan-400" size={48} />
                  </div>
                  <div className="bg-violet-500/10 rounded-xl flex items-center justify-center border border-violet-500/20">
                    <Map className="text-violet-400" size={48} />
                  </div>
                  <div className="bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                    <Globe className="text-emerald-400" size={48} />
                  </div>
                  <div className="bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
                    <User className="text-amber-400" size={48} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">
              Passionné par le développement web et les <span className="text-cyan-400">données spatiales</span>.
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Avec un profil hybride entre le développement Full-Stack et la géomatique, je me spécialise dans la création de solutions numériques qui ont un impact réel sur le terrain. Mon expertise me permet de transformer des données complexes en interfaces intuitives et performantes.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              Que ce soit pour optimiser des flux de transport, gérer des ressources territoriales ou concevoir des plateformes collaboratives, j&apos;apporte une attention particulière à la qualité du code, à l&apos;expérience utilisateur et à la précision des traitements géospatiaux.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-cyan-500/10 rounded-lg">
                  <Code2 size={20} className="text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Développement</h4>
                  <p className="text-slate-500 text-sm">Next.js, Node.js, TypeScript</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-violet-500/10 rounded-lg">
                  <Map size={20} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Géomatique</h4>
                  <p className="text-slate-500 text-sm">PostGIS, OSM, SIG</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
