import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AUDIO_FILTERS, BOT_LINKS, MEDIA_SOURCES } from '../data/botData';
import {
  AudioWaveIcon,
  CheckIcon,
  CopyIcon,
  DiscordIcon,
  RepeatIcon,
  SearchIcon,
  ShieldIcon,
  ShuffleIcon,
  SoundCloudIcon,
  SpotifyIcon,
  VolumeIcon,
  YouTubeIcon,
} from '../components/Icons';

const SOURCE_ICON_MAP: Record<string, React.ReactNode> = {
  youtube: <YouTubeIcon className="h-5 w-5 text-red-400" />,
  spotify: <SpotifyIcon className="h-5 w-5 text-emerald-400" />,
  soundcloud: <SoundCloudIcon className="h-5 w-5 text-orange-400" />,
  direct: <AudioWaveIcon className="h-5 w-5 text-ciel-sky" />,
};

const QUEUE_HIGHLIGHTS = [
  {
    cmd: '/autoplay',
    title: 'Autoplay Inteligente',
    desc: 'Quando a fila chega ao fim, a Ciel continua tocando músicas relacionadas automaticamente.',
    icon: <AudioWaveIcon className="h-4 w-4 text-ciel-sky" />,
  },
  {
    cmd: '/loop & /stoploop',
    title: 'Modos de Repetição',
    desc: 'Escolha repetir apenas a faixa atual, a fila inteira ou desligar o loop a qualquer momento.',
    icon: <RepeatIcon className="h-4 w-4 text-ciel-sky" />,
  },
  {
    cmd: '/shuffle',
    title: 'Embaralhamento Instantâneo',
    desc: 'Misture playlists grandes com um único comando slash para variar a ordem das músicas.',
    icon: <ShuffleIcon className="h-4 w-4 text-ciel-sky" />,
  },
  {
    cmd: '/volume & /seek',
    title: 'Precisão de 0 a 100%',
    desc: 'Volume inicial balanceado em 50% e controle exato por segundo com /seek.',
    icon: <VolumeIcon className="h-4 w-4 text-ciel-sky" />,
  },
];

const Features: React.FC = () => {
  const [selectedFilterId, setSelectedFilterId] = useState<string>('bassboost');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const selectedFilter =
    AUDIO_FILTERS.find((item) => item.id === selectedFilterId) || AUDIO_FILTERS[0];

  const handleCopyCommand = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <div className="bg-ciel-bg">
      {/* Flush-left Editorial Header */}
      <section className="studio-hairline-grid border-b border-white/[0.08] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-4 bg-ciel-crimson" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6B0C3]">
              01 — RECURSOS & ENGENHARIA
            </span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            Motor de áudio,{' '}
            <span className="font-serif font-normal italic text-ciel-sky">
              múltiplas fontes
            </span>{' '}
            e processamento DSP
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6B0C3]">
            Construída sobre <code className="text-ciel-sky">discord.js v14</code>,{' '}
            <code className="text-ciel-sky">DisTube v5</code> e{' '}
            <code className="text-ciel-sky">FFmpeg</code> para entregar estabilidade contínua, filtros ao vivo e proteção contra bloqueios.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* 2x2 Architectural Media Sources Grid */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="text-left">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#647087]">
                MULTI-PLATAFORMA
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                4 fontes de áudio integradas
              </h2>
            </div>
            <Link
              to="/comandos"
              className="font-mono text-xs text-ciel-sky transition-colors hover:text-white"
            >
              COMANDOS /PLAY & /SEARCH →
            </Link>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-white/[0.08] md:grid-cols-2">
            {MEDIA_SOURCES.map((source) => (
              <article
                key={source.id}
                className="border-r border-b border-white/[0.08] bg-ciel-surface/60 p-6 text-left sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/10 bg-ciel-recessed">
                    {SOURCE_ICON_MAP[source.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                      {source.name}
                    </h3>
                    <p className="font-mono text-xs text-ciel-sky">
                      {source.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A6B0C3]">
                  {source.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                  {source.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-xs text-[#A6B0C3]"
                    >
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Expanded Hardware DSP Filter Studio */}
        <section className="studio-panel overflow-hidden rounded-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-ciel-recessed px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-ciel-crimson" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5F7FA]">
                ESTÚDIO /filter — 7 MODOS + OFF
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#647087]">
              PROCESSAMENTO FFMPEG AO VIVO
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="grid grid-cols-2 gap-2.5 p-6 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              {AUDIO_FILTERS.map((filter) => {
                const isSelected = filter.id === selectedFilter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedFilterId(filter.id)}
                    className={`flex flex-col items-start rounded border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-ciel-sky/70 bg-ciel-sky/10 text-[#F5F7FA]'
                        : 'border-white/10 bg-ciel-recessed text-[#A6B0C3] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-xs font-bold">
                        {filter.id}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-ciel-crimson' : 'bg-white/15'
                        }`}
                      />
                    </div>
                    <span className="mt-1.5 text-[11px] text-[#647087]">
                      {filter.vibe}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between bg-ciel-recessed p-6 text-left lg:col-span-7 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                      {selectedFilter.label}
                    </h3>
                    <p className="font-mono text-xs text-ciel-crimson">
                      {selectedFilter.vibe}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCommand(selectedFilter.command)}
                    className="inline-flex items-center gap-2 rounded border border-white/15 bg-ciel-surface px-3 py-1.5 font-mono text-xs font-medium text-[#F5F7FA] transition-colors hover:border-ciel-sky/60"
                  >
                    <span>{selectedFilter.command}</span>
                    {copiedCmd ? (
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5 text-[#647087]" />
                    )}
                  </button>
                </div>

                {/* Spectrum Visualizer */}
                <div className="my-6 flex h-32 items-end gap-2.5 rounded border border-white/[0.06] bg-ciel-bg p-4">
                  {selectedFilter.bars.map((value, idx) => (
                    <div key={idx} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                      <div
                        className="w-full rounded-t-sm bg-ciel-sky transition-all duration-300"
                        style={{ height: `${value}%`, opacity: 0.4 + idx * 0.08 }}
                      />
                      <span className="text-center font-mono text-[10px] text-[#647087]">
                        B{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-[#A6B0C3]">
                  {selectedFilter.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Queue & Playback Controls */}
        <section className="space-y-6">
          <div className="text-left">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#647087]">
              EXPERIÊNCIA NA CALL
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Controle completo de fila e reprodução
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {QUEUE_HIGHLIGHTS.map((item) => (
              <div
                key={item.cmd}
                className="border-r border-b border-white/[0.08] bg-ciel-surface/50 p-5 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-ciel-sky">
                    {item.cmd}
                  </span>
                  {item.icon}
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A6B0C3]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reliability & Architecture Specification Ledger */}
        <section className="grid grid-cols-1 border border-white/[0.08] bg-ciel-surface/60 divide-y divide-white/[0.08] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="space-y-4 p-6 text-left sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <ShieldIcon className="h-4 w-4" />
              <span>ESTABILIDADE YOUTUBE</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              Resiliência contra bloqueios do YouTube
            </h3>
            <p className="text-sm leading-relaxed text-[#A6B0C3]">
              Com <code className="text-ciel-sky">youtubeStrategy: "auto"</code>, a Ciel prioriza <code className="text-ciel-sky">@distube/youtube</code> e executa fallback automático para o <code className="text-ciel-sky">yt-dlp</code> quando necessário. Em VPS, suporta cookies JSON ou Netscape (<code className="text-ciel-sky">cookies.txt</code>).
            </p>
          </div>

          <div className="space-y-4 p-6 text-left sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-ciel-sky">
              <SearchIcon className="h-4 w-4" />
              <span>SPOTIFY API & COOLDOWN</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
              Busca integrada no Spotify & Cooldown justo
            </h3>
            <p className="text-sm leading-relaxed text-[#A6B0C3]">
              O comando <code className="text-ciel-sky">/search</code> consulta faixas e álbuns diretamente pela API do Spotify, enquanto o cooldown padrão de <strong className="text-[#F5F7FA]">5 segundos</strong> por servidor protege o player contra spam.
            </p>
            <div className="pt-1">
              <a
                href={BOT_LINKS.invite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-ciel-crimson px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d41414]"
              >
                <DiscordIcon className="h-4 w-4" />
                <span>Testar no meu servidor</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Features;
