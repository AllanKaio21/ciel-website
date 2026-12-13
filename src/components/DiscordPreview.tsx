import React, { useEffect, useState } from 'react';
import { AUDIO_FILTERS } from '../data/botData';
import {
  ExternalLinkIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  SkipForwardIcon,
  VolumeIcon,
} from './Icons';

interface LiveTrack {
  title: string;
  artist?: string;
  url?: string | null;
  thumbnail?: string | null;
  source: string;
  requestedBy: string;
  guildName?: string;
  duration: number;
  currentTime: number;
  volume: number;
  autoplay: boolean;
  loop: 'off' | 'song' | 'queue';
  filter: string;
  paused: boolean;
  queueLength: number;
}

interface NowPlayingResponse {
  live: boolean;
  status: 'idle' | 'playing' | 'paused';
  track: LiveTrack | null;
  webhookConnected?: boolean;
}

type ConnectionMode = 'loading' | 'live' | 'idle' | 'demo';

const PREVIEW_FILTERS = AUDIO_FILTERS.filter((f) =>
  ['off', 'bassboost', 'nightcore', '3d'].includes(f.id)
);

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

const DiscordPreview: React.FC = () => {
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('loading');
  const [liveTrack, setLiveTrack] = useState<LiveTrack | null>(null);
  const [webhookConnected, setWebhookConnected] = useState(false);
  const [displaySeconds, setDisplaySeconds] = useState(0);
  const [forceDemo, setForceDemo] = useState(false);

  // Demo interactive state
  const [demoPlaying, setDemoPlaying] = useState(true);
  const [demoFilterId, setDemoFilterId] = useState('bassboost');

  useEffect(() => {
    let cancelled = false;

    const fetchNowPlaying = async () => {
      try {
        const res = await fetch('/api/discord-webhook?view=now-playing', { cache: 'no-store' });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Non-JSON response');
        }
        const data: NowPlayingResponse = await res.json();
        if (cancelled) return;

        setWebhookConnected(Boolean(data.webhookConnected));
        if (data.live && data.track) {
          setLiveTrack(data.track);
          setDisplaySeconds(data.track.currentTime || 0);
          setConnectionMode('live');
        } else {
          setLiveTrack(null);
          setDisplaySeconds(0);
          setConnectionMode('idle');
        }
      } catch (err) {
        if (cancelled) return;
        setConnectionMode((prev) => (prev === 'live' ? prev : 'demo'));
      }
    };

    fetchNowPlaying();
    const pollInterval = setInterval(fetchNowPlaying, 5000);

    return () => {
      cancelled = true;
      clearInterval(pollInterval);
    };
  }, []);

  useEffect(() => {
    if (connectionMode !== 'live' || !liveTrack || liveTrack.paused) {
      return undefined;
    }

    const tick = setInterval(() => {
      setDisplaySeconds((prev) => {
        if (liveTrack.duration > 0 && prev >= liveTrack.duration) {
          return liveTrack.duration;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [connectionMode, liveTrack]);

  const showLive = connectionMode === 'live' && liveTrack !== null && !forceDemo;
  const showIdle = connectionMode === 'idle' && !forceDemo;

  const activeDemoFilter =
    PREVIEW_FILTERS.find((f) => f.id === demoFilterId) || PREVIEW_FILTERS[0];

  const progressPercent =
    showLive && liveTrack.duration > 0
      ? Math.min(100, Math.round((displaySeconds / liveTrack.duration) * 100))
      : 60;

  return (
    <div className="studio-panel rounded-lg p-4 sm:p-5">
      {/* Console Top Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/ciel.ico"
            alt="Ciel no Discord"
            className="h-6 w-6 rounded-full border border-white/20"
          />
          <span className="font-display text-sm font-semibold text-[#F5F7FA]">
            Ciel
          </span>
          <span className="rounded bg-[#5865F2] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            BOT
          </span>
          <span className="font-mono text-xs text-[#647087]">/nowplaying</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          {showLive ? (
            <span className="inline-flex items-center gap-1.5 text-[#F5F7FA]">
              <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />
              {liveTrack.paused ? 'PAUSADO' : 'AO VIVO'}
            </span>
          ) : showIdle ? (
            <span className="inline-flex items-center gap-1.5 text-[#A6B0C3]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  webhookConnected ? 'bg-emerald-400' : 'bg-[#647087]'
                }`}
              />
              AGUARDANDO /PLAY
            </span>
          ) : (
            <span className="text-[#647087]">MODO DEMO</span>
          )}
        </div>
      </div>

      {/* Live Discord Track State */}
      {showLive && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-ciel-crimson p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              {liveTrack.thumbnail && (
                <img
                  src={liveTrack.thumbnail}
                  alt={liveTrack.title}
                  className="h-12 w-12 shrink-0 rounded border border-white/10 object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-crimson">
                  {liveTrack.paused ? 'Pausado no Discord' : 'Tocando agora no Discord'}
                </p>
                {liveTrack.url ? (
                  <a
                    href={liveTrack.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 font-display text-base font-semibold text-[#F5F7FA] transition-colors hover:text-ciel-sky"
                  >
                    <span className="truncate">{liveTrack.title}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-[#647087]" />
                  </a>
                ) : (
                  <h3 className="mt-1 truncate font-display text-base font-semibold text-[#F5F7FA]">
                    {liveTrack.title}
                  </h3>
                )}
                <p className="mt-0.5 truncate font-mono text-[11px] text-[#647087]">
                  {liveTrack.source.toUpperCase()}
                  {liveTrack.artist ? ` • ${liveTrack.artist}` : ''} • PEDIDO POR{' '}
                  {liveTrack.requestedBy.toUpperCase()}
                  {liveTrack.guildName ? ` • ${liveTrack.guildName.toUpperCase()}` : ''}
                </p>
              </div>
            </div>

            <div
              className="flex h-7 shrink-0 items-end gap-1 rounded border border-white/[0.07] bg-ciel-bg px-2 py-1.5"
              aria-label={liveTrack.paused ? 'Áudio pausado' : 'Reproduzindo áudio'}
            >
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className={`w-1 rounded-sm bg-ciel-sky transition-all ${
                    !liveTrack.paused ? 'animate-equalizer h-4' : 'h-1.5 opacity-35'
                  }`}
                  style={{ animationDelay: `${bar * 150}ms` }}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <div className="h-1 w-full overflow-hidden rounded-sm bg-white/10">
              <div
                className="h-full bg-ciel-sky transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#647087]">
              <span>{formatDuration(displaySeconds)}</span>
              <span>
                {liveTrack.duration > 0 ? formatDuration(liveTrack.duration) : 'LIVE'}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#A6B0C3]">
            <span className="inline-flex items-center gap-1.5">
              <VolumeIcon className="h-3.5 w-3.5 text-ciel-sky" />
              VOL {liveTrack.volume}%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RepeatIcon className="h-3.5 w-3.5 text-[#647087]" />
              AUTOPLAY {liveTrack.autoplay ? 'ON' : 'OFF'} • LOOP{' '}
              {liveTrack.loop.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F5F7FA]">
              <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />
              DSP: {liveTrack.filter.toUpperCase()}
            </span>
            <span className="text-[#647087]">
              FILA: {liveTrack.queueLength}
            </span>
          </div>
        </div>
      )}

      {/* Idle Standby State (Real API reachable, nothing playing right now) */}
      {showIdle && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-white/25 p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-sky">
                {webhookConnected ? 'Webhook Discord Conectado' : 'Player em Standby'}
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-[#F5F7FA]">
                Nenhuma música tocando no momento
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A6B0C3]">
                Envie <code className="text-ciel-sky">/play</code> em um canal de voz no Discord para exibir a faixa atual aqui em tempo real.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <span className="font-mono text-[11px] text-[#647087]">
              ATUALIZAÇÃO AUTOMÁTICA A CADA 5S
            </span>
            <button
              type="button"
              onClick={() => setForceDemo(true)}
              className="rounded border border-white/15 bg-ciel-surface px-3 py-1 font-mono text-[11px] text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
            >
              Prévia interativa
            </button>
          </div>
        </div>
      )}

      {/* Interactive Demo Fallback (or when toggled from Idle) */}
      {!showLive && !showIdle && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-ciel-crimson p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-crimson">
                Tocando agora (prévia)
              </p>
              <h3 className="mt-1 truncate font-display text-base font-semibold text-[#F5F7FA]">
                Tensei Shitara Slime — Resonance Mix
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#647087]">
                YOUTUBE • PEDIDO POR @ALLAN
              </p>
            </div>

            <div
              className="flex h-7 shrink-0 items-end gap-1 rounded border border-white/[0.07] bg-ciel-bg px-2 py-1.5"
              aria-label={demoPlaying ? 'Reproduzindo áudio' : 'Áudio pausado'}
            >
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className={`w-1 rounded-sm bg-ciel-sky transition-all ${
                    demoPlaying ? 'animate-equalizer h-4' : 'h-1.5 opacity-35'
                  }`}
                  style={{ animationDelay: `${bar * 150}ms` }}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <div className="h-1 w-full overflow-hidden rounded-sm bg-white/10">
              <div className="h-full w-3/5 bg-ciel-sky" />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#647087]">
              <span>02:14</span>
              <span>03:42</span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#A6B0C3]">
            <span className="inline-flex items-center gap-1.5">
              <VolumeIcon className="h-3.5 w-3.5 text-ciel-sky" />
              VOL 50%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RepeatIcon className="h-3.5 w-3.5 text-[#647087]" />
              AUTOPLAY ON
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F5F7FA]">
              <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />
              DSP: {activeDemoFilter.id.toUpperCase()}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDemoPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded bg-[#F5F7FA] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ciel-bg transition hover:bg-ciel-sky"
              >
                {demoPlaying ? (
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
                onClick={() => setDemoPlaying(true)}
                className="inline-flex items-center gap-1 rounded border border-white/15 bg-ciel-surface px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wide text-[#A6B0C3] transition hover:border-white/30 hover:text-white"
              >
                <SkipForwardIcon className="h-3.5 w-3.5" />
                <span>Skip</span>
              </button>
              {forceDemo && (
                <button
                  type="button"
                  onClick={() => setForceDemo(false)}
                  className="rounded border border-white/15 bg-ciel-bg px-2.5 py-1.5 font-mono text-[11px] text-[#647087] transition hover:text-white"
                >
                  Voltar ao status real
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {PREVIEW_FILTERS.map((filter) => {
                const active = demoFilterId === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setDemoFilterId(filter.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[11px] transition ${
                      active
                        ? 'border-ciel-sky/60 bg-ciel-sky/10 text-[#F5F7FA]'
                        : 'border-white/10 bg-ciel-bg text-[#647087] hover:border-white/25 hover:text-[#A6B0C3]'
                    }`}
                  >
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />}
                    <span>{filter.id}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscordPreview;
