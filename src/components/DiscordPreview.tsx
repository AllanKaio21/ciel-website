import React, { useEffect, useState } from 'react';
import { AUDIO_FILTERS } from '../data/botData';
import {
  ExternalLinkIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  SkipForwardIcon,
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
  playedAt?: number;
}

interface RecentTrackEntry {
  title: string;
  artist?: string;
  source: string;
  requestedBy: string;
  guildName?: string;
  filter?: string;
  url?: string | null;
  playedAt: number;
}

interface LastInteraction {
  command: string;
  user: string;
  guildName?: string;
  title?: string;
  at: number;
}

interface NowPlayingResponse {
  live: boolean;
  status: 'idle' | 'playing' | 'paused';
  track: LiveTrack | null;
  lastTrack?: LiveTrack | null;
  recentTracks?: RecentTrackEntry[];
  lastInteraction?: LastInteraction | null;
  webhookConnected?: boolean;
}

type ConnectionMode = 'loading' | 'live' | 'idle' | 'demo';

const PREVIEW_FILTERS = AUDIO_FILTERS.filter((f) =>
  ['off', 'bassboost', 'nightcore', '3d'].includes(f.id)
);

const DEMO_TRACKS = [
  {
    title: 'Tensei Shitara Slime — Resonance Mix',
    artist: 'Studio Session',
    source: 'YouTube',
    requestedBy: '@Allan',
    guildName: 'Ciel HQ',
    duration: 222,
    currentTime: 134,
  },
  {
    title: 'Midnight City — Synthwave Edit',
    artist: 'M83',
    source: 'Spotify',
    requestedBy: '@Kaio',
    guildName: 'Lounge 24h',
    duration: 243,
    currentTime: 68,
  },
  {
    title: 'Lo-Fi Beats to Chill & Code',
    artist: 'SoundCloud Set',
    source: 'SoundCloud',
    requestedBy: '@Rimuru',
    guildName: 'Dev Call',
    duration: 195,
    currentTime: 42,
  },
];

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

function formatRelativeTime(timestampMs?: number | null): string {
  if (!timestampMs || !Number.isFinite(timestampMs)) {
    return 'recente';
  }
  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestampMs) / 1000));
  if (diffSeconds < 60) return 'agora';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `há ${diffMinutes} min`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `há ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return `há ${diffDays} d`;
}

function formatModeLabel(autoplay: boolean, loop: string): string {
  if (loop === 'song') return 'Loop Faixa';
  if (loop === 'queue') return 'Loop Fila';
  return autoplay ? 'Autoplay' : 'Normal';
}

const DiscordPreview: React.FC = () => {
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('loading');
  const [liveTrack, setLiveTrack] = useState<LiveTrack | null>(null);
  const [lastTrack, setLastTrack] = useState<LiveTrack | null>(null);
  const [recentTracks, setRecentTracks] = useState<RecentTrackEntry[]>([]);
  const [lastInteraction, setLastInteraction] = useState<LastInteraction | null>(null);
  const [displaySeconds, setDisplaySeconds] = useState(0);
  const [forceDemo, setForceDemo] = useState(false);

  // Interactive demo state
  const [demoPlaying, setDemoPlaying] = useState(true);
  const [demoTrackIdx, setDemoTrackIdx] = useState(0);
  const [demoFilterId, setDemoFilterId] = useState('bassboost');

  useEffect(() => {
    let cancelled = false;

    const fetchNowPlaying = async () => {
      try {
        const res = await fetch('/api/discord-webhook?view=now-playing', {
          cache: 'no-store',
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Non-JSON response');
        }
        const data: NowPlayingResponse = await res.json();
        if (cancelled) return;

        setLastTrack(data.lastTrack || null);
        setRecentTracks(Array.isArray(data.recentTracks) ? data.recentTracks : []);
        setLastInteraction(data.lastInteraction || null);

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
  const showLastPlayed =
    connectionMode === 'idle' && lastTrack !== null && !forceDemo;
  const showEmptyStandby =
    connectionMode === 'idle' && lastTrack === null && !forceDemo;

  const activeDemoTrack = DEMO_TRACKS[demoTrackIdx] || DEMO_TRACKS[0];
  const activeDemoFilter =
    PREVIEW_FILTERS.find((f) => f.id === demoFilterId) || PREVIEW_FILTERS[0];

  const liveProgressPercent =
    showLive && liveTrack.duration > 0
      ? Math.min(100, Math.round((displaySeconds / liveTrack.duration) * 100))
      : 45;

  const demoProgressPercent = Math.min(
    100,
    Math.round((activeDemoTrack.currentTime / activeDemoTrack.duration) * 100)
  );

  const lastActivityTime =
    lastInteraction?.at || lastTrack?.playedAt || null;

  return (
    <div className="studio-panel rounded-lg p-4 sm:p-5">
      {/* Studio Console Header */}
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
          <span className="text-xs text-[#647087]">Atividade no Discord</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          {showLive ? (
            <span className="inline-flex items-center gap-1.5 text-[#F5F7FA]">
              {liveTrack.paused ? (
                <>
                  <span className="text-ciel-sky">❚❚</span>
                  <span>PAUSADO</span>
                </>
              ) : (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />
                  <span>TOCANDO AGORA</span>
                </>
              )}
            </span>
          ) : showLastPlayed ? (
            <span className="text-[#A6B0C3]">
              ÚLTIMA ATIVIDADE • {formatRelativeTime(lastActivityTime)}
            </span>
          ) : showEmptyStandby ? (
            <span className="text-[#647087]">EM ESPERA</span>
          ) : (
            <span className="text-ciel-sky">PRÉVIA INTERATIVA</span>
          )}
        </div>
      </div>

      {/* 1. LIVE PLAYING / PAUSED VIEW */}
      {showLive && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-ciel-crimson p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3.5">
              {liveTrack.thumbnail ? (
                <img
                  src={liveTrack.thumbnail}
                  alt={liveTrack.title}
                  className="h-14 w-14 shrink-0 rounded border border-white/10 object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-white/10 bg-ciel-bg">
                  <MusicIcon className="h-6 w-6 text-ciel-sky" />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-crimson">
                    {liveTrack.paused ? 'Pausado na call' : 'Tocando agora'}
                  </span>
                  {lastInteraction?.command && (
                    <span className="rounded border border-white/10 bg-ciel-bg px-1.5 py-0.5 font-mono text-[10px] text-ciel-sky">
                      {lastInteraction.command}
                    </span>
                  )}
                </div>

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

                <p className="mt-1 truncate text-xs text-[#A6B0C3]">
                  Pedido por <strong className="font-medium text-[#F5F7FA]">{liveTrack.requestedBy}</strong>
                  {liveTrack.guildName ? ` em ${liveTrack.guildName}` : ''}
                  {liveTrack.artist ? ` • ${liveTrack.artist}` : ''}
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
                style={{ width: `${liveProgressPercent}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#647087]">
              <span>{formatDuration(displaySeconds)}</span>
              <span>
                {liveTrack.duration > 0 ? formatDuration(liveTrack.duration) : 'AO VIVO'}
              </span>
            </div>
          </div>

          {/* Clear 4-cell studio readout */}
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-3 sm:grid-cols-4">
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Volume</span>
              <span className="font-mono text-xs font-semibold text-[#F5F7FA]">{liveTrack.volume}%</span>
            </div>
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Filtro</span>
              <span className="font-mono text-xs font-semibold text-ciel-sky">{liveTrack.filter}</span>
            </div>
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Modo</span>
              <span className="font-mono text-xs font-semibold text-[#F5F7FA]">
                {formatModeLabel(liveTrack.autoplay, liveTrack.loop)}
              </span>
            </div>
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Fila</span>
              <span className="font-mono text-xs font-semibold text-[#F5F7FA]">
                {liveTrack.queueLength} {liveTrack.queueLength === 1 ? 'faixa' : 'faixas'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. LAST PLAYED TRACK + RECENT INTERACTIONS VIEW */}
      {showLastPlayed && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-ciel-sky p-4 text-left space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3.5">
              {lastTrack.thumbnail ? (
                <img
                  src={lastTrack.thumbnail}
                  alt={lastTrack.title}
                  className="h-14 w-14 shrink-0 rounded border border-white/10 object-cover opacity-90"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-white/10 bg-ciel-bg">
                  <MusicIcon className="h-6 w-6 text-ciel-sky" />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-sky">
                    Última música pedida
                  </span>
                  {lastInteraction?.command && (
                    <span className="rounded border border-white/10 bg-ciel-bg px-1.5 py-0.5 font-mono text-[10px] text-[#A6B0C3]">
                      {lastInteraction.command}
                    </span>
                  )}
                </div>

                {lastTrack.url ? (
                  <a
                    href={lastTrack.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 font-display text-base font-semibold text-[#F5F7FA] transition-colors hover:text-ciel-sky"
                  >
                    <span className="truncate">{lastTrack.title}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-[#647087]" />
                  </a>
                ) : (
                  <h3 className="mt-1 truncate font-display text-base font-semibold text-[#F5F7FA]">
                    {lastTrack.title}
                  </h3>
                )}

                <p className="mt-1 text-xs text-[#A6B0C3]">
                  Pedida por <strong className="font-medium text-[#F5F7FA]">{lastTrack.requestedBy}</strong>
                  {lastTrack.guildName ? ` em ${lastTrack.guildName}` : ''} •{' '}
                  <span className="text-[#647087]">{lastTrack.source}</span>
                </p>
              </div>
            </div>
          </div>

          {recentTracks.length > 1 && (
            <div className="border-t border-white/[0.06] pt-3">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#647087]">
                Pedidos recentes
              </p>
              <ul className="space-y-1.5">
                {recentTracks.slice(0, 3).map((item, idx) => (
                  <li
                    key={`${item.title}-${item.playedAt}-${idx}`}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="truncate text-[#A6B0C3]">
                      <span className="font-mono text-[11px] text-ciel-sky">
                        0{idx + 1}
                      </span>{' '}
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[#647087]">
                      {item.requestedBy} • {formatRelativeTime(item.playedAt)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <span className="text-xs text-[#647087]">
              Envie <code className="text-ciel-sky">/play</code> no Discord para atualizar ao vivo.
            </span>
            <button
              type="button"
              onClick={() => setForceDemo(true)}
              className="rounded border border-white/15 bg-ciel-surface px-3 py-1 font-mono text-[11px] text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
            >
              Simular player
            </button>
          </div>
        </div>
      )}

      {/* 3. EMPTY STANDBY VIEW (NO MUSIC PLAYED YET) */}
      {showEmptyStandby && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-white/25 p-4 text-left space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-white/10 bg-ciel-bg">
              <MusicIcon className="h-5 w-5 text-ciel-sky" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-sky">
                Pronto para receber músicas do Discord
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-[#F5F7FA]">
                Nenhuma interação recente registrada ainda
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A6B0C3]">
                Entre em um canal de voz e use <code className="text-ciel-sky">/play &lt;música ou link&gt;</code> (YouTube, Spotify ou SoundCloud). A faixa e quem pediu aparecem aqui automaticamente.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <span className="font-mono text-[11px] text-[#647087]">
              SINCRONIZAÇÃO AUTOMÁTICA A CADA 5S
            </span>
            <button
              type="button"
              onClick={() => setForceDemo(true)}
              className="rounded border border-white/15 bg-ciel-surface px-3 py-1 font-mono text-[11px] text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
            >
              Simular player
            </button>
          </div>
        </div>
      )}

      {/* 4. INTERACTIVE DEMO VIEW */}
      {!showLive && !showLastPlayed && !showEmptyStandby && (
        <div className="studio-recessed rounded-md border-l-[3px] border-l-ciel-crimson p-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-white/10 bg-ciel-bg">
                <MusicIcon className="h-5 w-5 text-ciel-sky" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ciel-crimson">
                  Simulação do player Discord
                </p>
                <h3 className="mt-1 truncate font-display text-base font-semibold text-[#F5F7FA]">
                  {activeDemoTrack.title}
                </h3>
                <p className="mt-0.5 truncate text-xs text-[#A6B0C3]">
                  Pedido por <strong className="font-medium text-[#F5F7FA]">{activeDemoTrack.requestedBy}</strong> em {activeDemoTrack.guildName} •{' '}
                  <span className="text-[#647087]">{activeDemoTrack.source}</span>
                </p>
              </div>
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
              <div
                className="h-full bg-ciel-sky transition-all duration-300"
                style={{ width: `${demoProgressPercent}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#647087]">
              <span>{formatDuration(activeDemoTrack.currentTime)}</span>
              <span>{formatDuration(activeDemoTrack.duration)}</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3">
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Volume</span>
              <span className="font-mono text-xs font-semibold text-[#F5F7FA]">80%</span>
            </div>
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Filtro</span>
              <span className="font-mono text-xs font-semibold text-ciel-sky">{activeDemoFilter.id}</span>
            </div>
            <div className="rounded border border-white/[0.06] bg-ciel-bg/70 px-2.5 py-1.5">
              <span className="block font-mono text-[10px] uppercase text-[#647087]">Modo</span>
              <span className="font-mono text-xs font-semibold text-[#F5F7FA]">Autoplay</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
            <div className="flex flex-wrap items-center gap-2">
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
                onClick={() => {
                  setDemoTrackIdx((prev) => (prev + 1) % DEMO_TRACKS.length);
                  setDemoPlaying(true);
                }}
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
