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
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/ciel.ico"
                alt="Logo Ciel"
                className="h-8 w-8 rounded-full border border-white/20"
              />
              <span className="font-display text-base font-bold tracking-tight text-[#F5F7FA]">
                CIEL
              </span>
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
                  href={BOT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#A6B0C3] transition-colors hover:text-[#F5F7FA]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#647087]" />
                  <span>GitHub — AllanKaio21</span>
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
          <p>
            EMBED ACCENT <span className="text-ciel-crimson">#EB1616</span> • DISCORD SLASH COMMANDS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
