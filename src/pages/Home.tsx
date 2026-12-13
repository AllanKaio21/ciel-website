import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import bannerImg from '../images/banner.png';
import chibiHappy from '../images/chibi_happy.png';
import DiscordPreview from '../components/DiscordPreview';
import {
  AUDIO_FILTERS,
  BOT_LINKS,
  BOT_STATS,
  FEATURES,
  MEDIA_SOURCES,
} from '../data/botData';
import {
  AudioWaveIcon,
  ChevronRightIcon,
  DiscordIcon,
  LayersIcon,
  MusicIcon,
  ServerIcon,
  ShieldIcon,
  SlidersIcon,
  SoundCloudIcon,
  SparklesIcon,
  SpotifyIcon,
  TerminalIcon,
  YouTubeIcon,
} from '../components/Icons';

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  'multi-source': <MusicIcon className="h-5 w-5 text-sky-400" />,
  filters: <SlidersIcon className="h-5 w-5 text-rose-400" />,
  'queue-control': <LayersIcon className="h-5 w-5 text-indigo-400" />,
  fallback: <ShieldIcon className="h-5 w-5 text-emerald-400" />,
  slash: <TerminalIcon className="h-5 w-5 text-sky-300" />,
  selfhost: <ServerIcon className="h-5 w-5 text-indigo-300" />,
};

const SOURCE_ICONS: Record<string, React.ReactNode> = {
  youtube: <YouTubeIcon className="h-5 w-5 text-red-400" />,
  spotify: <SpotifyIcon className="h-5 w-5 text-emerald-400" />,
  soundcloud: <SoundCloudIcon className="h-5 w-5 text-orange-400" />,
  direct: <AudioWaveIcon className="h-5 w-5 text-sky-400" />,
};

const Home: React.FC = () => {
  const [quickFilterId, setQuickFilterId] = useState<string>('bassboost');
  const activeQuickFilter =
    AUDIO_FILTERS.find((f) => f.id === quickFilterId) || AUDIO_FILTERS[0];

  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-r from-ciel-indigo/20 via-ciel-sky/15 to-ciel-crimson/15 blur-3xl"
      />

      {/* HERO SECTION */}
      <section className="relative bg-ciel-grid pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
                <SparklesIcon className="h-3.5 w-3.5 text-ciel-crimson" />
                <span>discord.js v14 • DisTube v5 • Node.js 22</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Música de alta fidelidade para o seu{' '}
                <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-rose-400 bg-clip-text text-transparent">
                  servidor Discord
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Conheça a <strong className="font-semibold text-white">Ciel</strong>: um bot de música rápido e estável com suporte a{' '}
                <span className="text-red-300">YouTube</span>,{' '}
                <span className="text-emerald-300">Spotify</span>,{' '}
                <span className="text-orange-300">SoundCloud</span> e links diretos. Controle tudo com{' '}
                <span className="font-semibold text-sky-300">22 comandos slash</span> e{' '}
                <span className="font-semibold text-rose-300">7 filtros de áudio</span> em tempo real.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BOT_LINKS.invite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  <DiscordIcon className="h-5 w-5" />
                  <span>Adicionar ao Discord</span>
                </a>

                <Link
                  to="/comandos"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-ciel-surface/80 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:border-sky-400/40 hover:bg-ciel-elevated"
                >
                  <TerminalIcon className="h-4 w-4 text-sky-400" />
                  <span>Explorar 22 Comandos</span>
                </Link>
              </div>

              {/* Compact Stats */}
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {BOT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-ciel-surface/70 px-3.5 py-3"
                  >
                    <div className="font-display text-xl font-extrabold text-white">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual: Ciel Banner + Interactive Discord Embed */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative overflow-hidden rounded-2xl border border-sky-300/20 bg-ciel-surface shadow-2xl shadow-sky-950/40">
                <img
                  src={bannerImg}
                  alt="Banner oficial da Ciel — Discord Music Bot"
                  className="h-48 w-full object-cover object-center sm:h-56"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ciel-bg via-ciel-bg/20 to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ciel-bg/85 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Online & pronto para tocar
                  </span>
                  <Link
                    to="/recursos"
                    className="inline-flex items-center gap-1 rounded-full bg-ciel-bg/85 px-3 py-1 text-xs font-medium text-sky-300 backdrop-blur-md transition hover:text-sky-200"
                  >
                    <span>Ver estúdio de áudio</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <DiscordPreview />
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTED SOURCES STRIP */}
      <section className="border-y border-white/10 bg-ciel-surface/50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Fontes Suportadas
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-100">
                Suas plataformas favoritas em um único lugar
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:w-auto lg:grid-cols-4">
              {MEDIA_SOURCES.map((source) => (
                <div
                  key={source.id}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-ciel-bg/80 px-4 py-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
                    {SOURCE_ICONS[source.id]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {source.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      {source.id === 'youtube' && 'Fallback yt-dlp'}
                      {source.id === 'spotify' && '/search & playlists'}
                      {source.id === 'soundcloud' && 'Faixas & sets'}
                      {source.id === 'direct' && 'Streams FFmpeg'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Por que escolher a Ciel?
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-50 sm:text-4xl">
              Construída para som limpo e zero dor de cabeça
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Cada recurso foi pensado para manter a música rodando na call sem travamentos e com controle completo para todos do servidor.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 text-left"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-ciel-elevated">
                      {FEATURE_ICONS[feature.id]}
                    </div>
                    <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-50">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUICK FILTER PREVIEW */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
                  <SlidersIcon className="h-3.5 w-3.5" />
                  <span>Comando /filter em tempo real</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Personalize o clima da call com 7 filtros de áudio
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  De graves profundos no <code className="text-sky-300">bassboost</code> até noites animadas com <code className="text-sky-300">nightcore</code> ou <code className="text-sky-300">karaoke</code>. Teste abaixo como o comando funciona:
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {AUDIO_FILTERS.map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setQuickFilterId(filter.id)}
                      className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition ${
                        quickFilterId === filter.id
                          ? 'bg-gradient-to-r from-ciel-indigo to-sky-500 text-white shadow-md shadow-sky-500/20'
                          : 'border border-white/10 bg-ciel-bg/70 text-slate-300 hover:border-sky-400/40 hover:text-white'
                      }`}
                    >
                      {filter.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-ciel-bg/90 p-5 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-sky-300">
                      {activeQuickFilter.command}
                    </span>
                    <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[11px] font-medium text-rose-300">
                      {activeQuickFilter.vibe}
                    </span>
                  </div>

                  {/* Visual Bars */}
                  <div className="my-5 flex h-20 items-end gap-2 rounded-xl bg-ciel-surface/80 p-3">
                    {activeQuickFilter.bars.map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-ciel-crimson via-ciel-indigo to-ciel-sky transition-all duration-300"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400">
                    {activeQuickFilter.description}
                  </p>

                  <Link
                    to="/recursos"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition hover:text-sky-300"
                  >
                    <span>Abrir estúdio completo de recursos</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP QUICKSTART */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Comece em 30 segundos
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-50">
              Como usar no seu servidor
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Convide a Ciel',
                desc: 'Clique em "Adicionar ao Discord" e selecione o servidor onde deseja liberar o player.',
              },
              {
                step: '02',
                title: 'Entre em uma call',
                desc: 'Conecte-se a qualquer canal de voz com seus amigos para a Ciel saber onde tocar.',
              },
              {
                step: '03',
                title: 'Envie /play ou /search',
                desc: 'Digite o nome da faixa, link do Spotify/YouTube/SoundCloud e ajuste filtros com /filter.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="glass-card rounded-2xl p-6 text-left"
              >
                <span className="font-mono text-xs font-bold text-ciel-crimson">
                  PASSO {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="pb-20 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-br from-ciel-elevated via-ciel-surface to-ciel-bg p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-8 space-y-4 text-left">
                <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Pronto para animar a próxima call?
                </h2>
                <p className="max-w-xl text-base text-slate-300">
                  Adicione a Ciel agora mesmo gratuitamente e tenha uma experiência musical completa no Discord, com fila inteligente, autoplay e filtros.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BOT_LINKS.invite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
                  >
                    <DiscordIcon className="h-5 w-5" />
                    <span>Convidar Ciel agora</span>
                  </a>
                  <Link
                    to="/sobre"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                  >
                    <span>Conhecer o projeto & Docker</span>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center">
                <img
                  src={chibiHappy}
                  alt="Ciel Chibi Feliz"
                  className="h-44 w-44 object-contain drop-shadow-[0_14px_28px_rgba(56,189,248,0.28)] animate-float sm:h-52 sm:w-52"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
