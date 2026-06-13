import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-xl font-bold text-gradient">Portfolio</span>
          </div>

          <div className="text-slate-500 text-sm">
            &copy; {currentYear} &bull; Développeur Full-Stack & Géomatique. Tous droits réservés.
          </div>

          <div className="flex gap-8">
            <a href="#about" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">À propos</a>
            <a href="#projects" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Projets</a>
            <a href="#contact" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
