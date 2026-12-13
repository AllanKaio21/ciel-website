import React, { useState } from 'react';
import chibiStanding from '../images/chibi_standing.png';
import chibiHappy from '../images/chibi_happy.png';
import chibiSlime from '../images/chibi_slime.png';
import { BOT_LINKS, SELF_HOST_GUIDES, TECH_STACK } from '../data/botData';
import {
  CheckIcon,
  CopyIcon,
  DiscordIcon,
  ServerIcon,
  ShieldIcon,
  SparklesIcon,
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
    <div className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500/15 via-ciel-indigo/15 to-ciel-crimson/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Conheça a Ciel além da fila de música
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Inspirada na personalidade ágil e inteligente da Ciel, a bot une visual marcante, comandos intuitivos e uma arquitetura moderna em Node.js para rodar liso em qualquer servidor.
          </p>
        </div>

        {/* Character & Lore Sections */}
        <div className="space-y-10">
          {/* Card 1 */}
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4 flex justify-center">
                <div className="relative flex h-60 w-60 items-center justify-center rounded-2xl border border-sky-400/20 bg-gradient-to-b from-sky-500/10 to-transparent p-4">
                  <img
                    src={chibiStanding}
                    alt="Ciel Chibi em pé"
                    className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(56,189,248,0.25)] animate-float"
                  />
                </div>
              </div>
              <div className="md:col-span-8 space-y-3 text-left">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Sobre mim
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Feita para levar boa música para cada call
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  Sou a Ciel, um bot de música criado para deixar seus momentos no Discord mais leves e divertidos. Seja durante uma partida, estudo ou conversa tarde da noite, mantenho a trilha sonora rolando com estabilidade e resposta rápida.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="order-2 md:order-1 md:col-span-8 space-y-3 text-left">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  O que posso fazer
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Playlists, buscas no Spotify e filtros ao vivo
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  Com 22 comandos slash interativos, você pesquisa faixas e álbuns no Spotify, toca links do YouTube e SoundCloud, controla volume, avança segundos específicos e transforma o som da call com 7 filtros em tempo real.
                </p>
              </div>
              <div className="order-1 md:order-2 md:col-span-4 flex justify-center">
                <div className="relative flex h-60 w-60 items-center justify-center rounded-2xl border border-indigo-400/20 bg-gradient-to-b from-indigo-500/10 to-transparent p-4">
                  <img
                    src={chibiHappy}
                    alt="Ciel Chibi sorrindo"
                    className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(99,102,241,0.25)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-4 flex justify-center">
                <div className="relative flex h-60 w-60 items-center justify-center rounded-2xl border border-rose-400/20 bg-gradient-to-b from-rose-500/10 to-transparent p-4">
                  <img
                    src={chibiSlime}
                    alt="Ciel Chibi com Slime"
                    className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(235,22,22,0.22)]"
                  />
                </div>
              </div>
              <div className="md:col-span-8 space-y-3 text-left">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
                  Humm... Slime?
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Imune a bugs chatos (ou quase!)
                </h2>
                <p className="text-base leading-relaxed text-slate-300">
                  Um Slime não é considerado humano ou humanóide — e por isso tem resistência natural contra efeitos que só afetam mortais comuns. Na prática, isso traduz o foco da Ciel: fallback automático para <code className="text-sky-300">yt-dlp</code> e suporte a cookies para continuar tocando mesmo quando o YouTube tenta bloquear.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stack & Self-hosting */}
        <section className="space-y-8">
          <div className="text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Stack Técnica & Auto-Hospedagem
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Requisitos e execução do bot
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((tech) => (
              <div key={tech.name} className="glass-card rounded-2xl p-5 text-left">
                <p className="font-mono text-sm font-bold text-sky-300">
                  {tech.name}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {tech.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Terminal Quickstart */}
            <div className="glass-card rounded-2xl p-6 lg:col-span-7 text-left space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="h-5 w-5 text-sky-400" />
                  <h3 className="font-display text-lg font-bold text-white">
                    Inicialização rápida
                  </h3>
                </div>

                <div className="inline-flex rounded-xl border border-white/10 bg-ciel-bg p-1">
                  <button
                    type="button"
                    onClick={() => setHostMode('local')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      hostMode === 'local'
                        ? 'bg-ciel-indigo text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Node.js Local
                  </button>
                  <button
                    type="button"
                    onClick={() => setHostMode('docker')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      hostMode === 'docker'
                        ? 'bg-ciel-indigo text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Dockerfile
                  </button>
                </div>
              </div>

              <div className="relative rounded-xl border border-white/10 bg-[#050811] p-4">
                <button
                  type="button"
                  onClick={() => copySnippet(activeSnippet)}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition hover:bg-white/10"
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
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-sky-200 sm:text-sm">
                  <code>{activeSnippet}</code>
                </pre>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                Antes de iniciar, configure seus tokens (<code className="text-slate-200">TOKEN</code>,{' '}
                <code className="text-slate-200">clientId</code>,{' '}
                <code className="text-slate-200">spyId</code> /{' '}
                <code className="text-slate-200">spySecret</code>) em{' '}
                <code className="text-sky-300">config/config.json</code>.
              </p>
            </div>

            {/* Config & Cookies Info */}
            <div className="glass-card rounded-2xl p-6 lg:col-span-5 text-left space-y-4">
              <div className="flex items-center gap-2">
                <ServerIcon className="h-5 w-5 text-rose-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  Padrões do config.json & VPS
                </h3>
              </div>

              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#050811] p-4 font-mono text-xs leading-5 text-slate-300">
                <code>{SELF_HOST_GUIDES.configSample}</code>
              </pre>

              <div className="flex items-start gap-2.5 rounded-xl border border-sky-400/20 bg-sky-400/5 p-3.5 text-xs text-slate-300">
                <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>
                  Em VPS ou datacenters, aponte <code className="text-sky-300">cookiesFile</code> para um arquivo JSON ou Netscape (<code className="text-sky-300">cookies.txt</code>) e habilite <code className="text-sky-300">useCookiesFirst: true</code> contra verificações do YouTube.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Invite CTA */}
        <div className="glass-card flex flex-col items-center justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:p-8">
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl font-bold text-white">
              Quer apenas usar sem configurar nada?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Convide a instância oficial da Ciel diretamente para o seu servidor Discord.
            </p>
          </div>
          <a
            href={BOT_LINKS.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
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
