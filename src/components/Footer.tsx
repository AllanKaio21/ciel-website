import React from 'react';
import { Link } from 'react-router-dom';
import { BOT_LINKS } from '../data/botData';
import { DiscordIcon, ExternalLinkIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-sky-300/10 bg-ciel-bg/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/ciel.ico"
                alt="Logo Ciel"
                className="h-9 w-9 rounded-full border border-sky-400/30"
              />
              <span className="font-display text-lg font-extrabold text-slate-50">
                Ciel
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Bot de música para Discord desenvolvido em Node.js com{' '}
              <span className="text-slate-300">discord.js v14</span> e{' '}
              <span className="text-slate-300">DisTube v5</span>. Som estável, comandos slash intuitivos e filtros em tempo real.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>22 Comandos Slash • YouTube, Spotify & SoundCloud</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 transition-colors hover:text-sky-300">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/recursos" className="text-slate-400 transition-colors hover:text-sky-300">
                  Recursos & Filtros
                </Link>
              </li>
              <li>
                <Link to="/comandos" className="text-slate-400 transition-colors hover:text-sky-300">
                  Lista de Comandos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-slate-400 transition-colors hover:text-sky-300">
                  Sobre & Auto-Hospedagem
                </Link>
              </li>
              <li>
                <a
                  href={BOT_LINKS.invite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-sky-400 transition-colors hover:text-sky-300"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Convidar para o Servidor</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
              Contato & Desenvolvedor
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BOT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4 text-slate-300" />
                  <span>GitHub • AllanKaio21</span>
                </a>
              </li>
              <li>
                <a
                  href={BOT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-sky-300"
                >
                  <LinkedInIcon className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn • AllanKaio21</span>
                </a>
              </li>
              <li>
                <a
                  href={BOT_LINKS.email}
                  className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-rose-300"
                >
                  <MailIcon className="h-4 w-4 text-rose-400" />
                  <span>{BOT_LINKS.emailDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ciel Music Bot. Feito para comunidades no Discord.</p>
          <p>
            Kral • Node.js & DisTube v5
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
