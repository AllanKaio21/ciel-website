import React, { useState } from 'react';
import { AUDIO_FILTERS } from '../data/botData';
import { PauseIcon, PlayIcon, RepeatIcon, SkipForwardIcon, VolumeIcon } from './Icons';

const PREVIEW_FILTERS = AUDIO_FILTERS.filter((f) =>
  ['off', 'bassboost', 'nightcore', '3d'].includes(f.id)
);

const DiscordPreview: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('bassboost');

  const activeFilter =
    PREVIEW_FILTERS.find((f) => f.id === selectedFilter) || PREVIEW_FILTERS[0];

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/50">
      {/* Discord header bar */}
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/ciel.ico"
            alt="Ciel no Discord"
            className="h-7 w-7 rounded-full border border-sky-400/40"
          />
          <span className="font-display text-sm font-bold text-white">Ciel</span>
          <span className="rounded bg-[#5865F2] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            APP
          </span>
          <span className="text-xs text-slate-400">usou /nowplaying</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">Hoje às 21:40</span>
      </div>

      {/* Embed with signature #eb1616 left border */}
      <div className="rounded-xl border border-white/10 border-l-4 border-l-ciel-crimson bg-[#0B101D] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Tocando agora
            </p>
            <h3 className="mt-1 font-display text-base font-bold text-slate-50">
              Tensei Shitara Slime — Resonance Mix
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Fonte: YouTube • Pedido por @Allan
            </p>
          </div>

          {/* Animated equalizer bars */}
          <div
            className="flex h-7 items-end gap-1 rounded-lg bg-white/5 px-2 py-1.5"
            aria-label={isPlaying ? 'Reproduzindo áudio' : 'Áudio pausado'}
          >
            {[0, 1, 2, 3].map((bar) => (
              <span
                key={bar}
                className={`w-1 rounded-full bg-gradient-to-t from-ciel-crimson via-ciel-indigo to-ciel-sky transition-all ${
                  isPlaying ? 'animate-equalizer h-4' : 'h-1.5 opacity-40'
                }`}
                style={{
                  animationDelay: `${bar * 150}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-ciel-sky via-ciel-indigo to-ciel-crimson" />
          </div>
          <div className="flex justify-between font-mono text-[11px] text-slate-400">
            <span>02:14</span>
            <span>03:42</span>
          </div>
        </div>

        {/* Meta pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium">
          <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-slate-300">
            <VolumeIcon className="h-3.5 w-3.5 text-sky-400" />
            50%
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-slate-300">
            <RepeatIcon className="h-3.5 w-3.5 text-indigo-400" />
            Autoplay: ON
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2 py-1 font-mono text-rose-300">
            Filtro: {activeFilter.id}
          </span>
        </div>

        {/* Interactive Discord-style controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5865F2]/90 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#5865F2]"
            >
              {isPlaying ? (
                <>
                  <PauseIcon className="h-3.5 w-3.5" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <PlayIcon className="h-3.5 w-3.5" />
                  <span>Retomar</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/15"
            >
              <SkipForwardIcon className="h-3.5 w-3.5" />
              <span>Skip</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {PREVIEW_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedFilter(filter.id)}
                className={`rounded-md px-2 py-1 font-mono text-[11px] transition ${
                  selectedFilter === filter.id
                    ? 'bg-sky-400/20 text-sky-300 ring-1 ring-sky-400/40'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                {filter.id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscordPreview;
