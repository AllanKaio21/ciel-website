import React, { useState } from 'react';
import chibiStanding from '../images/chibi_standing.png';
import chibiHappy from '../images/chibi_happy.png';
import chibiSlime from '../images/chibi_slime.png';
import { BOT_LINKS, SELF_HOST_GUIDES, TECH_STACK } from '../data/botData';
import {
  CheckIcon,
  CopyIcon,
  DiscordIcon,
  ExternalLinkIcon,
  GitHubIcon,
  ShieldIcon,
  TerminalIcon,
} from '../components/Icons';

const About: React.FC = () => {
  const [hostMode, setHostMode] = useState<'local' | 'docker'>('local');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeSnippet =
    hostMode === 'local' ? SELF_HOST_GUIDES.local : SELF_HOST_GUIDES.docker;

  const copySnippet = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <div className="bg-ciel-bg">
      {/* Flush-left Editorial Header */}
      <section className="studio-hairline-grid border-b border-white/[0.08] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-4 bg-ciel-crimson" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6B0C3]">
              03 — SOBRE A CIEL
            </span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            Identidade,{' '}
            <span className="font-serif font-normal italic text-ciel-sky">
              arquitetura
            </span>{' '}
            e auto-hospedagem
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6B0C3]">
            Inspirada na agilidade da Ciel, a bot combina estética marcante com engenharia limpa em Node.js para rodar de forma estável em servidores pequenos ou grandes comunidades.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Magazine Alternating Character Spreads */}
        <section className="space-y-8">
          {/* Spread 01 */}
          <div className="studio-panel grid grid-cols-1 items-center gap-8 rounded-lg p-6 sm:p-10 md:grid-cols-12">
            <figure className="md:col-span-4">
              <div className="studio-recessed studio-hairline-grid flex h-56 items-center justify-center rounded p-4">
                <img
                  src={chibiStanding}
                  alt="Ciel Chibi em pé"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#647087]">
                FIG. 01 / IDENTIDADE
              </figcaption>
            </figure>
            <div className="space-y-3 text-left md:col-span-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ciel-sky">
                Sobre mim
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                Feita para levar boa música para cada call
              </h2>
              <p className="text-base leading-relaxed text-[#A6B0C3]">
                Sou a Ciel, um bot de música criado para deixar seus momentos no Discord mais leves e divertidos. Durante partidas, estudos ou conversas tarde da noite, mantenho a trilha sonora rodando com resposta imediata.
              </p>
            </div>
          </div>

          {/* Spread 02 */}
          <div className="studio-panel grid grid-cols-1 items-center gap-8 rounded-lg p-6 sm:p-10 md:grid-cols-12">
            <div className="order-2 space-y-3 text-left md:order-1 md:col-span-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ciel-sky">
                O que posso fazer
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                Playlists, buscas no Spotify e filtros ao vivo
              </h2>
              <p className="text-base leading-relaxed text-[#A6B0C3]">
                Com 22 comandos slash interativos, você pesquisa faixas e álbuns no Spotify, toca links do YouTube e SoundCloud, controla volume, avança segundos específicos e aplica 7 filtros de áudio em tempo real.
              </p>
            </div>
            <figure className="order-1 md:order-2 md:col-span-4">
              <div className="studio-recessed studio-hairline-grid flex h-56 items-center justify-center rounded p-4">
                <img
                  src={chibiHappy}
                  alt="Ciel Chibi sorrindo"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#647087]">
                FIG. 02 / INTERAÇÃO
              </figcaption>
            </figure>
          </div>

          {/* Spread 03 */}
          <div className="studio-panel grid grid-cols-1 items-center gap-8 rounded-lg p-6 sm:p-10 md:grid-cols-12">
            <figure className="md:col-span-4">
              <div className="studio-recessed studio-hairline-grid flex h-56 items-center justify-center rounded p-4">
                <img
                  src={chibiSlime}
                  alt="Ciel Chibi com Slime"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#647087]">
                FIG. 03 / SLIME
              </figcaption>
            </figure>
            <div className="space-y-3 text-left md:col-span-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ciel-crimson">
                Humm... Slime?
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                Imune a bloqueios comuns
              </h2>
              <p className="text-base leading-relaxed text-[#A6B0C3]">
                Um Slime não é considerado humano ou humanoide — sendo imune a efeitos que afetam apenas essas criaturas. Na engenharia da Ciel, isso se traduz em fallback automático para <code className="text-ciel-sky">yt-dlp</code> e suporte a cookies para seguir tocando mesmo em ambientes de VPS restritos.
              </p>
            </div>
          </div>
        </section>

        {/* Stack & Self-hosting */}
        <section className="space-y-6">
          <div className="text-left">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#647087]">
              STACK TÉCNICA & AUTO-HOSPEDAGEM
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Requisitos e execução do bot
            </h2>
          </div>

          {/* 4-column hairline stack strip */}
          <div className="grid grid-cols-1 border-t border-l border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="border-r border-b border-white/[0.08] bg-ciel-surface/50 p-5 text-left"
              >
                <p className="font-mono text-sm font-bold text-ciel-sky">
                  {tech.name}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A6B0C3]">
                  {tech.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Terminal Quickstart */}
            <div className="studio-panel space-y-4 rounded-lg p-6 text-left lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="h-4 w-4 text-ciel-sky" />
                  <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                    Inicialização rápida
                  </h3>
                </div>

                <div className="inline-flex rounded border border-white/10 bg-ciel-recessed p-1">
                  <button
                    type="button"
                    onClick={() => setHostMode('local')}
                    className={`rounded px-3 py-1 font-mono text-xs font-medium transition-colors ${
                      hostMode === 'local'
                        ? 'bg-[#F5F7FA] text-ciel-bg'
                        : 'text-[#A6B0C3] hover:text-white'
                    }`}
                  >
                    Node.js Local
                  </button>
                  <button
                    type="button"
                    onClick={() => setHostMode('docker')}
                    className={`rounded px-3 py-1 font-mono text-xs font-medium transition-colors ${
                      hostMode === 'docker'
                        ? 'bg-[#F5F7FA] text-ciel-bg'
                        : 'text-[#A6B0C3] hover:text-white'
                    }`}
                  >
                    Dockerfile
                  </button>
                </div>
              </div>

              <div className="relative rounded border border-white/[0.08] bg-ciel-bg p-4">
                <button
                  type="button"
                  onClick={() => copySnippet(activeSnippet)}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded border border-white/10 bg-ciel-surface px-2.5 py-1 font-mono text-xs text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
                >
                  {copiedCode ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copiado</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-ciel-sky sm:text-sm">
                  <code>{activeSnippet}</code>
                </pre>
              </div>

              <p className="text-xs leading-relaxed text-[#A6B0C3]">
                Configure suas variáveis de ambiente no arquivo{' '}
                <code className="text-ciel-sky">.env</code> a partir do{' '}
                <code className="text-[#F5F7FA]">.env.example</code>. Todos os detalhes de configuração e inicialização estão documentados no{' '}
                <a
                  href={BOT_LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ciel-sky underline decoration-ciel-sky/40 underline-offset-2 transition-colors hover:text-white"
                >
                  repositório oficial no GitHub
                </a>
                .
              </p>
            </div>

            {/* GitHub Repository & Full Documentation */}
            <div className="studio-panel flex flex-col justify-between space-y-5 rounded-lg p-6 text-left lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <GitHubIcon className="h-5 w-5 text-ciel-sky" />
                  <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                    Documentação completa no GitHub
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#A6B0C3]">
                  Quer hospedar sua própria instância da Ciel? Acesse o repositório oficial no GitHub — lá você encontra o passo a passo completo de como inicializar, configurar o arquivo <code className="text-ciel-sky">.env</code>, rodar com Docker, usar cookies em VPS e tudo o mais.
                </p>

                <div className="flex items-start gap-2.5 rounded border border-white/10 bg-ciel-recessed p-3.5 text-xs text-[#A6B0C3]">
                  <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-ciel-sky" />
                  <span>
                    Inclui instruções atualizadas para credenciais do Discord e Spotify, fallback do YouTube com <code className="text-ciel-sky">yt-dlp</code>, cookies em VPS e sincronização ao vivo com o site.
                  </span>
                </div>
              </div>

              <a
                href={BOT_LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ciel-sky/40 bg-ciel-recessed px-4 py-3 font-mono text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-ciel-sky hover:bg-ciel-elevated hover:text-ciel-sky"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/AllanKaio21/Ciel</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Invite Banner */}
        <div className="studio-panel flex flex-col items-center justify-between gap-6 rounded-lg p-6 sm:flex-row sm:p-8">
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl font-bold text-[#F5F7FA]">
              Prefere usar a instância oficial sem configurar servidor?
            </h2>
            <p className="mt-1 text-sm text-[#A6B0C3]">
              Convide a Ciel diretamente para o seu servidor Discord em um clique.
            </p>
          </div>
          <a
            href={BOT_LINKS.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-ciel-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d41414]"
          >
            <DiscordIcon className="h-4 w-4" />
            <span>Convidar Ciel</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
