import React from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Me Contacter</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl">
            Vous avez un projet en tête ou souhaitez simplement discuter ? N&apos;hésitez pas à m&apos;envoyer un message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="glass-card p-8 rounded-2xl h-fit">
            <h3 className="text-2xl font-bold text-white mb-6">Parlons de votre projet</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Je suis toujours ouvert aux nouvelles opportunités, collaborations ou défis techniques intéressants, particulièrement ceux liés au web et à la cartographie.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Email</p>
                  <p className="text-white font-medium">contact@exemple.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <a href="#" className="p-3 glass rounded-xl text-slate-300 hover:text-cyan-400 transition-colors">
                  <Github size={24} />
                </a>
                <a href="#" className="p-3 glass rounded-xl text-slate-300 hover:text-cyan-400 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="p-3 glass rounded-xl text-slate-300 hover:text-cyan-400 transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">Nom</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-cyan-900/20"
              >
                Envoyer le message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
