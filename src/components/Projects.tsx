import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: "i-distrika",
      description: "Solution digitale complète de planification territoriale et gestion de missions. Permet aux acteurs locaux de suivre l'évolution des projets sur le terrain en temps réel avec des indicateurs géospatiaux.",
      technos: ["Next.js", "NestJS", "PostGIS", "Tailwind"],
      imagePlaceholder: "GIS",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Malaky",
      description: "Plateforme moderne de gestion de locations immobilières mensuelles. Interface fluide pour les propriétaires et locataires avec système d'upload de documents sécurisé et messagerie intégrée.",
      technos: ["Next.js", "Tailwind CSS", "App Router", "Firebase"],
      imagePlaceholder: "PROP",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "FianaraFlow",
      description: "Algorithme avancé d'optimisation des flux de transports urbains basé sur l'algorithme de Dijkstra. Analyse les données OpenStreetMap pour réduire les temps de trajet et la congestion.",
      technos: ["TypeScript", "Algorithmie", "SIG", "OSM"],
      imagePlaceholder: "FLOW",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Clickeo",
      description: "Solution d'architecture logicielle et de gestion de fichiers avec déploiement conteneurisé. Optimisé pour la performance et la scalabilité via une infrastructure moderne.",
      technos: ["Docker", "Node.js", "Ngrok", "PostgreSQL"],
      imagePlaceholder: "DOC",
      demoLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Projets Sélectionnés</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl">
            Une sélection de mes travaux récents mêlant ingénierie logicielle et intelligence territoriale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
