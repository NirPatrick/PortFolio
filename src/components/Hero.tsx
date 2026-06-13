import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs for visual interest */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-wider mb-6 border border-cyan-500/20">
              DISPONIBLE POUR DE NOUVEAUX PROJETS
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Développeur Full-Stack & <br />
              <span className="text-gradient">Passionné de Géomatique</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Je conçois des applications web performantes et des solutions cartographiques innovantes pour répondre aux défis territoriaux d&apos;aujourd&apos;hui.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <Link
                href="#projects"
                className="group flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-xl font-bold transition-all hover:translate-y-[-2px] shadow-lg shadow-cyan-900/20"
              >
                Voir mes projets
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="#contact"
                className="flex items-center justify-center glass hover:bg-slate-800/50 text-white px-8 py-4 rounded-xl font-bold transition-all hover:translate-y-[-2px]"
              >
                Me contacter
              </Link>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="w-full h-[500px] rounded-2xl glass border border-slate-700/50 p-4 relative overflow-hidden">
              {/* Mock UI for Visual appeal */}
              <div className="w-full h-full rounded-lg bg-slate-900/50 border border-slate-800/50 p-6">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse"></div>
                  <div className="h-4 w-1/2 bg-slate-800 rounded animate-pulse"></div>
                  <div className="h-20 w-full bg-slate-800/50 rounded animate-pulse"></div>
                  <div className="h-4 w-2/3 bg-cyan-500/20 rounded"></div>
                  <div className="h-32 w-full bg-violet-600/10 border border-violet-500/20 rounded flex items-center justify-center">
                    <span className="text-violet-400 font-mono text-sm">Loading map data...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
        <ChevronDown className="text-slate-500" size={32} />
      </div>
    </section>
  );
};

export default Hero;
