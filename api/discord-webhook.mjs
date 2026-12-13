import { getDiscordPublicKey, getWebhookSecret } from './_config.mjs';
import {
  getState,
  setState,
  timingSafeSecretEqual,
  verifyDiscordSignature,
} from './_store.mjs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
};

function jsonResponse(data, status = 200) {
  return Response.json(data, {
    status,
    headers: NO_STORE_HEADERS,
  });
}

function sanitizeUrl(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

function sanitizeTrackPayload(body) {
  const duration = Number(body.duration);
  const currentTime = Number(body.currentTime);
  const volume = Number(body.volume);
  const queueLength = Number(body.queueLength);
  const loopValue =
    body.loop === 'song' || body.loop === 'queue' ? body.loop : 'off';

  return {
    title:
      typeof body.title === 'string' && body.title.trim()
        ? body.title.trim().slice(0, 180)
        : 'Faixa sem título',
    artist:
      typeof body.artist === 'string' && body.artist.trim()
        ? body.artist.trim().slice(0, 120)
        : '',
    url: sanitizeUrl(body.url),
    thumbnail: sanitizeUrl(body.thumbnail),
    source:
      typeof body.source === 'string' && body.source.trim()
        ? body.source.trim().slice(0, 40)
        : 'YouTube',
    requestedBy:
      typeof body.requestedBy === 'string' && body.requestedBy.trim()
        ? body.requestedBy.trim().slice(0, 80)
        : 'Discord',
    guildName:
      typeof body.guildName === 'string' && body.guildName.trim()
        ? body.guildName.trim().slice(0, 100)
        : '',
    duration: Number.isFinite(duration) && duration >= 0 ? Math.floor(duration) : 0,
    currentTime: Number.isFinite(currentTime) && currentTime >= 0 ? Math.floor(currentTime) : 0,
    volume: Number.isFinite(volume) ? Math.max(0, Math.min(100, Math.round(volume))) : 50,
    autoplay: Boolean(body.autoplay),
    loop: loopValue,
    filter:
      typeof body.filter === 'string' && body.filter.trim()
        ? body.filter.trim().toLowerCase().slice(0, 32)
        : 'off',
    paused: Boolean(body.paused),
    queueLength: Number.isFinite(queueLength) && queueLength >= 0 ? Math.floor(queueLength) : 1,
  };
}

function inferCommandFromTrack(body, track) {
  if (typeof body.command === 'string' && body.command.trim()) {
    return body.command.trim().slice(0, 40);
  }
  if (track.paused) {
    return '/pause';
  }
  if (track.filter && track.filter !== 'off') {
    return `/filter ${track.filter}`;
  }
  return '/play';
}

function updateRecentTracks(existing, track, now) {
  const list = Array.isArray(existing) ? existing : [];
  const entry = {
    title: track.title,
    artist: track.artist,
    source: track.source,
    requestedBy: track.requestedBy,
    guildName: track.guildName,
    filter: track.filter,
    url: track.url,
    playedAt: now,
  };

  if (
    list.length > 0 &&
    list[0].title === entry.title &&
    list[0].requestedBy === entry.requestedBy
  ) {
    return [entry, ...list.slice(1)].slice(0, 3);
  }

  return [entry, ...list].slice(0, 3);
}

function buildNowPlayingResponse(state, storage) {
  const baseMeta = {
    webhookConnected: Boolean(state.webhookConnected),
    lastDiscordPingAt: state.lastDiscordPingAt || null,
    lastDiscordEventAt: state.lastDiscordEventAt || null,
    lastTrack: state.lastTrack || null,
    recentTracks: Array.isArray(state.recentTracks) ? state.recentTracks : [],
    lastInteraction: state.lastInteraction || null,
    updatedAt: state.updatedAt || null,
    storage,
  };

  if (!state.track || state.status === 'idle') {
    return {
      live: false,
      status: 'idle',
      track: null,
      ...baseMeta,
    };
  }

  if (state.status === 'paused' || state.track.paused) {
    return {
      live: true,
      status: 'paused',
      track: {
        ...state.track,
        paused: true,
      },
      ...baseMeta,
    };
  }

  const elapsedSinceUpdate = state.updatedAt
    ? Math.max(0, Math.floor((Date.now() - state.updatedAt) / 1000))
    : 0;
  const computedTime = (state.track.currentTime || 0) + elapsedSinceUpdate;

  if (state.track.duration > 0 && computedTime > state.track.duration + 30) {
    return {
      live: false,
      status: 'idle',
      track: null,
      ...baseMeta,
    };
  }

  const clampedTime =
    state.track.duration > 0
      ? Math.min(computedTime, state.track.duration)
      : computedTime;

  return {
    live: true,
    status: 'playing',
    track: {
      ...state.track,
      paused: false,
      currentTime: clampedTime,
    },
    ...baseMeta,
  };
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: NO_STORE_HEADERS,
  });
}

export async function GET(request) {
  const url = new URL(request?.url || 'http://localhost/api/discord-webhook', 'http://localhost');
  const { state, storage } = await getState();
  const nowPlaying = buildNowPlayingResponse(state, storage);

  if (url.searchParams.get('view') === 'now-playing') {
    return jsonResponse(nowPlaying, 200);
  }

  return jsonResponse({
    ok: true,
    endpoint: '/api/discord-webhook',
    runtime: 'web-standard',
    configured: {
      discordPublicKey: Boolean(getDiscordPublicKey()),
      webhookSecret: Boolean(getWebhookSecret()),
    },
    storage,
    live: nowPlaying.live,
    status: nowPlaying.status,
    lastTrack: nowPlaying.lastTrack,
    lastInteraction: nowPlaying.lastInteraction,
  });
}

export async function POST(request) {
  // Captura os bytes exatos do corpo antes de qualquer parse JSON (obrigatório para Ed25519).
  const rawBody = await request.text();
  const signature = request.headers.get('x-signature-ed25519');
  const timestamp = request.headers.get('x-signature-timestamp');

  // Branch 1: Requisição assinada do Discord Developer Portal (Webhook Events ou Interactions)
  if (signature && timestamp) {
    const publicKey = getDiscordPublicKey();
    if (!publicKey || !verifyDiscordSignature(rawBody, signature, timestamp, publicKey)) {
      return jsonResponse({ error: 'Invalid request signature' }, 401);
    }

    let payload;
    try {
      payload = JSON.parse(rawBody || '{}');
    } catch (err) {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400);
    }

    // Discord Webhook Events PING: type === 0 -> 204 No Content
    if (payload.type === 0) {
      await setState({
        webhookConnected: true,
        lastDiscordPingAt: Date.now(),
      });
      return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
    }

    // Discord Webhook Events Event: type === 1 com objeto event -> 204 No Content
    if (payload.type === 1 && payload.event) {
      await setState({
        webhookConnected: true,
        lastDiscordEventAt: Date.now(),
        lastDiscordEventType:
          typeof payload.event.type === 'string' ? payload.event.type : 'UNKNOWN',
      });
      return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
    }

    // Discord Interactions PING fallback: type === 1 sem event -> 200 { type: 1 }
    if (payload.type === 1) {
      await setState({
        webhookConnected: true,
        lastDiscordPingAt: Date.now(),
      });
      return jsonResponse({ type: 1 }, 200);
    }

    return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
  }

  // Branch 2: Atualização de música enviada pelo bot Ciel
  const expectedSecret = getWebhookSecret();
  if (!expectedSecret) {
    return jsonResponse(
      { error: 'CIEL_WEBHOOK_SECRET is not configured on the server' },
      500
    );
  }

  const authHeader = request.headers.get('authorization') || '';
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const customHeaderToken = (request.headers.get('x-ciel-secret') || '').trim();
  const providedToken = bearerToken || customHeaderToken;

  if (!timingSafeSecretEqual(providedToken, expectedSecret)) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  let body;
  try {
    body = JSON.parse(rawBody || '{}');
  } catch (err) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const now = Date.now();

  if (
    body.status === 'idle' ||
    body.status === 'stopped' ||
    body.action === 'stop'
  ) {
    const { storage } = await setState((current) => ({
      ...current,
      status: 'idle',
      track: null,
      updatedAt: now,
      lastInteraction: {
        command:
          typeof body.command === 'string' && body.command.trim()
            ? body.command.trim().slice(0, 40)
            : '/stop',
        user:
          typeof body.requestedBy === 'string' && body.requestedBy.trim()
            ? body.requestedBy.trim().slice(0, 80)
            : current.lastInteraction?.user || 'Discord',
        guildName:
          typeof body.guildName === 'string' && body.guildName.trim()
            ? body.guildName.trim().slice(0, 100)
            : current.lastInteraction?.guildName || '',
        title: current.track?.title || current.lastTrack?.title || '',
        at: now,
      },
    }));
    return jsonResponse({ ok: true, status: 'idle', storage }, 200);
  }

  const track = sanitizeTrackPayload(body);
  const nextStatus = track.paused ? 'paused' : 'playing';
  const command = inferCommandFromTrack(body, track);

  const { storage } = await setState((current) => ({
    ...current,
    status: nextStatus,
    track,
    lastTrack: {
      ...track,
      playedAt: now,
    },
    recentTracks: updateRecentTracks(current.recentTracks, track, now),
    lastInteraction: {
      command,
      user: track.requestedBy,
      guildName: track.guildName,
      title: track.title,
      at: now,
    },
    updatedAt: now,
  }));

  return jsonResponse(
    {
      ok: true,
      status: nextStatus,
      storage,
      track,
    },
    200
  );
}
