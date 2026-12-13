const {
  readRawBody,
  setState,
  timingSafeSecretEqual,
  verifyDiscordSignature,
} = require('./_store');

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
    title: typeof body.title === 'string' && body.title.trim() ? body.title.trim().slice(0, 180) : 'Faixa sem título',
    artist: typeof body.artist === 'string' && body.artist.trim() ? body.artist.trim().slice(0, 120) : '',
    url: sanitizeUrl(body.url),
    thumbnail: sanitizeUrl(body.thumbnail),
    source: typeof body.source === 'string' && body.source.trim() ? body.source.trim().slice(0, 40) : 'YouTube',
    requestedBy: typeof body.requestedBy === 'string' && body.requestedBy.trim() ? body.requestedBy.trim().slice(0, 80) : 'Discord',
    guildName: typeof body.guildName === 'string' && body.guildName.trim() ? body.guildName.trim().slice(0, 100) : '',
    duration: Number.isFinite(duration) && duration >= 0 ? Math.floor(duration) : 0,
    currentTime: Number.isFinite(currentTime) && currentTime >= 0 ? Math.floor(currentTime) : 0,
    volume: Number.isFinite(volume) ? Math.max(0, Math.min(100, Math.round(volume))) : 50,
    autoplay: Boolean(body.autoplay),
    loop: loopValue,
    filter: typeof body.filter === 'string' && body.filter.trim() ? body.filter.trim().toLowerCase().slice(0, 32) : 'off',
    paused: Boolean(body.paused),
    queueLength: Number.isFinite(queueLength) && queueLength >= 0 ? Math.floor(queueLength) : 1,
  };
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      endpoint: '/api/discord-webhook',
      configured: {
        discordPublicKey: Boolean(process.env.DISCORD_PUBLIC_KEY),
        webhookSecret: Boolean(process.env.CIEL_WEBHOOK_SECRET),
      },
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawBody = await readRawBody(req);
  const signature = req.headers['x-signature-ed25519'];
  const timestamp = req.headers['x-signature-timestamp'];

  // Branch 1: Signed request from Discord Developer Portal (Webhook Events or Interactions)
  if (signature && timestamp) {
    const publicKey = process.env.DISCORD_PUBLIC_KEY;
    if (!publicKey || !verifyDiscordSignature(rawBody, signature, timestamp, publicKey)) {
      return res.status(401).json({ error: 'Invalid request signature' });
    }

    let payload;
    try {
      payload = JSON.parse(rawBody || '{}');
    } catch (err) {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }

    // Discord Webhook Events PING: type === 0 -> 204 No Content
    if (payload.type === 0) {
      await setState({
        webhookConnected: true,
        lastDiscordPingAt: Date.now(),
      });
      return res.status(204).end();
    }

    // Discord Webhook Events Event: type === 1 with event object -> 204 No Content
    if (payload.type === 1 && payload.event) {
      await setState({
        webhookConnected: true,
        lastDiscordEventAt: Date.now(),
        lastDiscordEventType:
          typeof payload.event.type === 'string' ? payload.event.type : 'UNKNOWN',
      });
      return res.status(204).end();
    }

    // Discord Interactions PING fallback: type === 1 without event -> 200 { type: 1 }
    if (payload.type === 1) {
      await setState({
        webhookConnected: true,
        lastDiscordPingAt: Date.now(),
      });
      return res.status(200).json({ type: 1 });
    }

    return res.status(204).end();
  }

  // Branch 2: Authenticated Now Playing update from the Ciel Discord Bot
  const expectedSecret = process.env.CIEL_WEBHOOK_SECRET;
  if (!expectedSecret) {
    return res.status(500).json({
      error: 'CIEL_WEBHOOK_SECRET is not configured on the server',
    });
  }

  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const customHeaderToken =
    typeof req.headers['x-ciel-secret'] === 'string'
      ? req.headers['x-ciel-secret'].trim()
      : '';
  const providedToken = bearerToken || customHeaderToken;

  if (!timingSafeSecretEqual(providedToken, expectedSecret)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  let body;
  try {
    body = JSON.parse(rawBody || '{}');
  } catch (err) {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  if (
    body.status === 'idle' ||
    body.status === 'stopped' ||
    body.action === 'stop'
  ) {
    const { storage } = await setState({
      status: 'idle',
      track: null,
      updatedAt: Date.now(),
    });
    return res.status(200).json({ ok: true, status: 'idle', storage });
  }

  const track = sanitizeTrackPayload(body);
  const nextStatus = track.paused ? 'paused' : 'playing';
  const { storage } = await setState({
    status: nextStatus,
    track,
    updatedAt: Date.now(),
  });

  return res.status(200).json({
    ok: true,
    status: nextStatus,
    storage,
    track,
  });
}

handler.config = {
  api: {
    bodyParser: false,
  },
};

module.exports = handler;
