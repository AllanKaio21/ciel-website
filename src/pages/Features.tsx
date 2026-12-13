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
  SlidersIcon,
  SoundCloudIcon,
  SpotifyIcon,
  VolumeIcon,
  YouTubeIcon,
} from '../components/Icons';

const SOURCE_ICON_MAP: Record<string, React.ReactNode> = {
  youtube: <YouTubeIcon className="h-6 w-6 text-red-400" />,
  spotify: <SpotifyIcon className="h-6 w-6 text-emerald-400" />,
  soundcloud: <SoundCloudIcon className="h-6 w-6 text-orange-400" />,
  direct: <AudioWaveIcon className="h-6 w-6 text-sky-400" />,
};

const QUEUE_HIGHLIGHTS = [
  {
    cmd: '/autoplay',
    title: 'Autoplay Inteligente',
    desc: 'Quando a fila chega ao fim, a Ciel continua tocando músicas relacionadas automaticamente.',
    icon: <AudioWaveIcon className="h-5 w-5 text-sky-400" />,
  },
  {
    cmd: '/loop & /stoploop',
    title: 'Modos de Repetição',
    desc: 'Escolha repetir apenas a faixa atual, a fila inteira ou desligar o loop a qualquer momento.',
    icon: <RepeatIcon className="h-5 w-5 text-indigo-400" />,
  },
  {
    cmd: '/shuffle',
    title: 'Embaralhamento Instantâneo',
    desc: 'Misture playlists grandes com um único comando slash para variar a ordem das músicas.',
    icon: <ShuffleIcon className="h-5 w-5 text-rose-400" />,
  },
  {
    cmd: '/volume & /seek',
    title: 'Precisão de 0 a 100%',
    desc: 'Volume inicial balanceado em 50% e controle exato por segundo com /seek.',
    icon: <VolumeIcon className="h-5 w-5 text-emerald-400" />,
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
    <div className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[840px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-rose-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
            <SlidersIcon className="h-3.5 w-3.5" />
            <span>Recursos & Engenharia de Áudio</span>
          </span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Tudo o que a Ciel entrega para o seu servidor
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Desenvolvida sobre <code className="text-sky-300">discord.js v14</code>,{' '}
            <code className="text-sky-300">DisTube v5</code> e{' '}
            <code className="text-sky-300">FFmpeg</code> para oferecer múltiplas fontes, filtros em tempo real e proteção contra bloqueios.
          </p>
        </div>

        {/* Media Sources Deep Dive */}
        <section className="space-y-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Multi-plataforma
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                4 fontes de áudio integradas
              </h2>
            </div>
            <Link
              to="/comandos"
              className="text-sm font-medium text-sky-400 transition hover:text-sky-300"
            >
              Ver comandos /play e /search →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {MEDIA_SOURCES.map((source) => (
              <article
                key={source.id}
                className="glass-card glass-card-hover rounded-2xl p-6 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ciel-elevated">
                    {SOURCE_ICON_MAP[source.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {source.name}
                    </h3>
                    <p className="text-xs font-medium text-sky-300">
                      {source.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {source.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {source.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-xs text-slate-300"
                    >
                      <CheckIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Audio Filter Studio */}
        <section className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                Estúdio /filter
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                7 Filtros em tempo real + modo off
              </h2>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-ciel-bg/80 px-3 py-1 font-mono text-xs text-slate-300">
              Processamento FFmpeg ao vivo
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Filter Selector */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              {AUDIO_FILTERS.map((filter) => {
                const isSelected = filter.id === selectedFilter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedFilterId(filter.id)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-sky-400/50 bg-gradient-to-br from-ciel-indigo/25 to-sky-500/15 shadow-lg shadow-sky-500/10'
                        : 'border-white/10 bg-ciel-bg/70 hover:border-white/20 hover:bg-ciel-elevated/70'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-white">
                      {filter.id}
                    </span>
                    <span className="mt-1 text-[11px] text-slate-400">
                      {filter.vibe}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Filter Visualizer */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-ciel-bg/90 p-6 lg:col-span-7 text-left">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {selectedFilter.label}
                    </h3>
                    <p className="text-xs font-medium text-rose-400">
                      {selectedFilter.vibe}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCommand(selectedFilter.command)}
                    className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-300 transition hover:bg-sky-400/20"
                  >
                    <span>{selectedFilter.command}</span>
                    {copiedCmd ? (
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Spectrum Visualizer */}
                <div className="my-6 flex h-32 items-end gap-2.5 rounded-xl border border-white/5 bg-ciel-surface/80 p-4">
                  {selectedFilter.bars.map((value, idx) => (
                    <div key={idx} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-ciel-crimson via-ciel-indigo to-ciel-sky transition-all duration-300"
                        style={{ height: `${value}%` }}
                      />
                      <span className="text-center font-mono text-[10px] text-slate-500">
                        B{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedFilter.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Queue & Playback Controls */}
        <section className="space-y-8">
          <div className="text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Experiência na Call
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Controle completo de fila e reprodução
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUEUE_HIGHLIGHTS.map((item) => (
              <div
                key={item.cmd}
                className="glass-card rounded-2xl p-5 text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ciel-elevated border border-white/10">
                  {item.icon}
                </div>
                <p className="mt-4 font-mono text-xs font-semibold text-sky-300">
                  {item.cmd}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reliability & Architecture */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6 sm:p-8 text-left space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <ShieldIcon className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Resiliência contra bloqueios do YouTube
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Com a estratégia <code className="text-sky-300">youtubeStrategy: "auto"</code>, a Ciel tenta extrair via <code className="text-sky-300">@distube/youtube</code> e realiza fallback automático para o <code className="text-sky-300">yt-dlp</code> quando necessário. Também suporta cookies em formato JSON ou Netscape (<code className="text-sky-300">cookies.txt</code>) para hospedagem em VPS.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8 text-left space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25">
              <SearchIcon className="h-5 w-5 text-sky-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Busca integrada com API do Spotify & Cooldown justo
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              O comando <code className="text-sky-300">/search</code> consulta faixas e álbuns diretamente via credenciais do Spotify, enquanto o cooldown padrão de <strong className="text-white">5 segundos</strong> por servidor protege o bot contra spam mantendo as respostas ágeis.
            </p>
            <div className="pt-2">
              <a
                href={BOT_LINKS.invite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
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
