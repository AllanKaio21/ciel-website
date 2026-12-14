import React from 'react';
import { Link } from 'react-router-dom';
import { BOT_LINKS } from '../data/botData';
import { DiscordIcon, ExternalLinkIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-ciel-bg">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 md:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden rounded-full border border-ciel-indigo/50 bg-ciel-surface shadow-[0_0_12px_rgba(94,102,242,0.25)] transition-all duration-200 group-hover:border-ciel-sky/75">
                <img
                  src="/images/ciel.ico"
                  alt="Logo Ciel"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="ciel-logo-text text-[1.6rem]">CIEL</span>
                <span className="mt-0.5 font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E99B8]">
                  Discord Music Bot
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A6B0C3]">
              Bot de música para Discord em Node.js com{' '}
              <code className="text-xs text-ciel-sky">discord.js v14</code> e{' '}
              <code className="text-xs text-ciel-sky">DisTube v5</code>. Streaming multi-fonte, 22 comandos slash e filtros de áudio em tempo real.
            </p>
            <p className="font-mono text-xs text-[#647087]">
              SYS.SPEC — NODE 22.22+ / FFMPEG / YT-DLP
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#647087]">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/recursos" className="text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]">
                  Recursos & Filtros
                </Link>
              </li>
              <li>
                <Link to="/comandos" className="text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]">
                  Referência de Comandos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]">
                  Sobre & Auto-Hospedagem
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={BOT_LINKS.invite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ciel-sky transition-colors hover:text-white"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Convidar para o Servidor</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#647087]">
              Contato
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BOT_LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#647087]" />
                  <span>GitHub — Repositório Ciel</span>
                </a>
              </li>
              <li>
                <a
                  href={BOT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#647087]" />
                  <span>LinkedIn — AllanKaio21</span>
                </a>
              </li>
              <li>
                <a
                  href={BOT_LINKS.email}
                  className="inline-flex items-center gap-2.5 text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]"
                >
                  <MailIcon className="h-4 w-4 text-[#647087]" />
                  <span>{BOT_LINKS.emailDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-xs text-[#647087] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CIEL MUSIC BOT</p>
          <p>NODE.JS • DISCORD.JS V14 • DISTUBE V5</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
