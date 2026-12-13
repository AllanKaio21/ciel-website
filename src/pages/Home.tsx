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
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DiscordIcon,
  SoundCloudIcon,
  SpotifyIcon,
  TerminalIcon,
  YouTubeIcon,
} from '../components/Icons';

const SOURCE_ICONS: Record<string, React.ReactNode> = {
  youtube: <YouTubeIcon className="h-5 w-5 text-red-400" />,
  spotify: <SpotifyIcon className="h-5 w-5 text-emerald-400" />,
  soundcloud: <SoundCloudIcon className="h-5 w-5 text-orange-400" />,
  direct: <AudioWaveIcon className="h-5 w-5 text-ciel-sky" />,
};

const Home: React.FC = () => {
  const [quickFilterId, setQuickFilterId] = useState<string>('bassboost');
  const [copiedRack, setCopiedRack] = useState(false);

  const activeQuickFilter =
    AUDIO_FILTERS.find((f) => f.id === quickFilterId) || AUDIO_FILTERS[0];

  const handleCopyRack = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(activeQuickFilter.command).catch(() => {});
    }
    setCopiedRack(true);
    setTimeout(() => setCopiedRack(false), 1600);
  };

  return (
    <div className="bg-ciel-bg">
      {/* ASYMMETRIC EDITORIAL HERO */}
      <section className="studio-hairline-grid border-b border-white/[0.08] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="space-y-7 text-left lg:col-span-6 lg:pt-2">
              {/* Flush-left editorial dateline (no pill, no sparkle) */}
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-4 bg-ciel-crimson" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6B0C3]">
                  CIEL AUDIO ENGINE • DISCORD.JS V14
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.5rem]">
                Som de estúdio,{' '}
                <span className="font-serif font-normal italic text-ciel-sky">
                  sem ruído
                </span>{' '}
                na sua call.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#A6B0C3] sm:text-lg">
                Um bot de música em Node.js com <strong className="font-semibold text-[#F5F7FA]">DisTube v5</strong> para tocar YouTube, Spotify, SoundCloud e links diretos. Gerencie filas, loops e 7 filtros de áudio com 22 comandos slash nativos.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={BOT_LINKS.invite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-md bg-ciel-crimson px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d41414]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Adicionar ao Discord</span>
                </a>

                <Link
                  to="/comandos"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-ciel-surface px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-white/45 hover:bg-ciel-elevated"
                >
                  <TerminalIcon className="h-4 w-4 text-ciel-sky" />
                  <span>Explorar 22 Comandos</span>
                </Link>
              </div>

              <div className="border-t border-white/[0.08] pt-5 font-mono text-xs text-[#647087]">
                FALLBACK AUTOMÁTICO @DISTUBE/YOUTUBE → YT-DLP • VOLUME PADRÃO 50%
              </div>
            </div>

            {/* Right Column: Clean Artwork Plate + Discord Embed Console */}
            <div className="space-y-5 lg:col-span-6">
              <figure className="studio-panel overflow-hidden rounded-lg">
                <img
                  src={bannerImg}
                  alt="Arte oficial do bot de música Ciel"
                  className="h-48 w-full object-cover object-center sm:h-56"
                />
                <figcaption className="flex items-center justify-between border-t border-white/[0.08] bg-ciel-recessed px-4 py-2.5 font-mono text-[11px] text-[#A6B0C3]">
                  <span>CIEL / DISCORD MUSIC ENGINE</span>
                  <Link
                    to="/recursos"
                    className="inline-flex items-center gap-1 text-ciel-sky transition-colors hover:text-white"
                  >
                    <span>Estúdio DSP</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </figcaption>
              </figure>

              <DiscordPreview />
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN ARCHITECTURAL SPEC LEDGER */}
      <section className="border-b border-white/[0.08] bg-ciel-surface/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.08] md:grid-cols-4 md:divide-y-0">
            {BOT_STATS.map((stat, idx) => (
              <div key={stat.label} className="px-4 py-6 text-left sm:px-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#647087]">
                  0{idx + 1} / SPEC
                </div>
                <div className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F5F7FA]">
                  {stat.value.padStart(2, '0')}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#A6B0C3]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORTED SOURCES LEDGER */}
      <section className="border-b border-white/[0.08] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="text-left">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#647087]">
                ENTRADA DE ÁUDIO
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA]">
                Quatro fontes integradas na mesma fila
              </h2>
            </div>
            <Link
              to="/recursos"
              className="font-mono text-xs text-ciel-sky transition-colors hover:text-white"
            >
              DETALHES TÉCNICOS →
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] border border-white/[0.08] bg-ciel-surface sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {MEDIA_SOURCES.map((source) => (
              <div key={source.id} className="flex items-start gap-3.5 p-5 text-left">
                <div className="mt-0.5 shrink-0">{SOURCE_ICONS[source.id]}</div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-[#F5F7FA]">
                    {source.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#647087]">
                    {source.id === 'youtube' && '@distube/youtube → yt-dlp'}
                    {source.id === 'spotify' && 'API Spotify (/search)'}
                    {source.id === 'soundcloud' && 'Faixas & playlists'}
                    {source.id === 'direct' && 'Streams via FFmpeg'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL NUMBERED FEATURE SPREAD (01 - 06) */}
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl text-left">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-4 bg-ciel-crimson" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6B0C3]">
                ARQUITETURA & RECURSOS
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              Projetada para tocar{' '}
              <span className="font-serif font-normal italic text-ciel-sky">
                sem interrupções
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-white/[0.08] md:grid-cols-2">
            {FEATURES.map((feature, index) => (
              <article
                key={feature.id}
                className="border-r border-b border-white/[0.08] bg-ciel-surface/50 p-6 text-left transition-colors hover:bg-ciel-surface sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-2xl font-bold text-ciel-sky">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#647087]">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#F5F7FA]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6B0C3]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HARDWARE-STYLE DSP FILTER RACK */}
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="studio-panel overflow-hidden rounded-lg">
            {/* Rack Top Bezel */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-ciel-recessed px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-ciel-crimson" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5F7FA]">
                  RACK DSP — /filter
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#647087]">
                FFMPEG REAL-TIME PROCESSOR
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left Selector Matrix */}
              <div className="p-6 text-left lg:col-span-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
                  7 filtros de áudio em tempo real
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A6B0C3]">
                  Alterne a resposta sonora da faixa atual direto no canal de voz. Selecione um módulo abaixo para inspecionar a curva e copiar o comando:
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {AUDIO_FILTERS.map((filter) => {
                    const active = quickFilterId === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setQuickFilterId(filter.id)}
                        className={`flex items-center justify-between rounded border px-3 py-2.5 font-mono text-xs transition-colors ${
                          active
                            ? 'border-ciel-sky/70 bg-ciel-sky/10 text-[#F5F7FA]'
                            : 'border-white/10 bg-ciel-recessed text-[#A6B0C3] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className="truncate">{filter.id}</span>
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            active ? 'bg-ciel-crimson' : 'bg-white/15'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Recessed Readout Screen */}
              <div className="bg-ciel-recessed p-6 text-left lg:col-span-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ciel-sky">
                      {activeQuickFilter.vibe}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                      {activeQuickFilter.label}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyRack}
                    className="inline-flex items-center gap-2 rounded border border-white/15 bg-ciel-surface px-3 py-1.5 font-mono text-xs text-[#F5F7FA] transition-colors hover:border-ciel-sky/60"
                  >
                    <span>{activeQuickFilter.command}</span>
                    {copiedRack ? (
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5 text-[#647087]" />
                    )}
                  </button>
                </div>

                {/* 8-band spectrum meter */}
                <div className="my-5 flex h-24 items-end gap-2 rounded border border-white/[0.06] bg-ciel-bg p-3">
                  {activeQuickFilter.bars.map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t-sm bg-ciel-sky transition-all duration-300"
                      style={{ height: `${height}%`, opacity: 0.45 + idx * 0.07 }}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-md text-xs leading-relaxed text-[#A6B0C3]">
                    {activeQuickFilter.description}
                  </p>
                  <Link
                    to="/recursos"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ciel-sky transition-colors hover:text-white"
                  >
                    <span>Estúdio completo</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP EDITORIAL QUICKSTART */}
      <section className="border-b border-white/[0.08] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-left">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#647087]">
              INÍCIO RÁPIDO
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Pronta para tocar em três passos
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Convide a Ciel',
                desc: 'Autorize a entrada do bot no seu servidor Discord com as permissões padrão de voz e slash commands.',
              },
              {
                step: '02',
                title: 'Entre em um canal de voz',
                desc: 'Conecte-se à call com seus amigos para definir o destino do áudio no servidor.',
              },
              {
                step: '03',
                title: 'Envie /play ou /search',
                desc: 'Pesquise por nome ou cole links do YouTube, Spotify e SoundCloud. Ajuste o som com /filter e /volume.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-white/15 pt-5 text-left"
              >
                <span className="font-mono text-xs font-bold text-ciel-crimson">
                  PASSO {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6B0C3]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING EDITORIAL SPREAD */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="studio-panel grid grid-cols-1 items-center gap-8 rounded-lg p-7 sm:p-12 md:grid-cols-12">
            <div className="space-y-4 text-left md:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ciel-sky">
                PRONTO PARA O SEU SERVIDOR
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
                Leve a Ciel para a sua{' '}
                <span className="font-serif font-normal italic text-ciel-sky">
                  próxima sessão
                </span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#A6B0C3] sm:text-base">
                Convide a instância oficial gratuitamente ou configure sua própria hospedagem via Node.js e Docker seguindo o guia técnico.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BOT_LINKS.invite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-ciel-crimson px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d41414]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Convidar Ciel agora</span>
                </a>
                <Link
                  to="/sobre"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-ciel-recessed px-5 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-white/45"
                >
                  <span>Auto-hospedagem & Docker</span>
                </Link>
              </div>
            </div>

            <div className="flex justify-center md:col-span-4">
              <div className="studio-recessed flex h-48 w-48 items-center justify-center rounded-lg p-4 sm:h-52 sm:w-52">
                <img
                  src={chibiHappy}
                  alt="Ilustração Chibi da Ciel"
                  className="h-full w-full object-contain"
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
