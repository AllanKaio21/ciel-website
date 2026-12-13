import crypto from 'crypto';

const STATE_KEY = 'ciel:now_playing_state';
const ED25519_SPKI_PREFIX = '302a300506032b6570032100';

export const DEFAULT_STATE = {
  status: 'idle',
  track: null,
  lastTrack: null,
  recentTracks: [],
  lastInteraction: null,
  updatedAt: null,
  webhookConnected: false,
  lastDiscordPingAt: null,
  lastDiscordEventAt: null,
  lastDiscordEventType: null,
};

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_API_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_API_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    return null;
  }
  return {
    url: url.replace(/\/+$/, ''),
    token,
  };
}

function getMemoryState() {
  if (!globalThis.__CIEL_NOW_PLAYING_STATE__) {
    globalThis.__CIEL_NOW_PLAYING_STATE__ = { ...DEFAULT_STATE };
  }
  return globalThis.__CIEL_NOW_PLAYING_STATE__;
}

function setMemoryState(nextState) {
  globalThis.__CIEL_NOW_PLAYING_STATE__ = nextState;
  return nextState;
}

export async function getState() {
  const redis = getRedisConfig();
  if (!redis) {
    return { state: getMemoryState(), storage: 'memory' };
  }

  try {
    const response = await fetch(`${redis.url}/get/${encodeURIComponent(STATE_KEY)}`, {
      headers: {
        Authorization: `Bearer ${redis.token}`,
      },
    });
    if (!response.ok) {
      return { state: getMemoryState(), storage: 'memory' };
    }
    const data = await response.json();
    if (!data || !data.result) {
      return { state: { ...DEFAULT_STATE }, storage: 'redis' };
    }
    const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
    return {
      state: { ...DEFAULT_STATE, ...parsed },
      storage: 'redis',
    };
  } catch (err) {
    return { state: getMemoryState(), storage: 'memory' };
  }
}

export async function setState(patchOrNext) {
  const { state: current } = await getState();
  const nextState =
    typeof patchOrNext === 'function'
      ? patchOrNext(current)
      : { ...current, ...patchOrNext };

  setMemoryState(nextState);

  const redis = getRedisConfig();
  if (!redis) {
    return { state: nextState, storage: 'memory' };
  }

  try {
    const response = await fetch(`${redis.url}/set/${encodeURIComponent(STATE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redis.token}`,
        'Content-Type': 'text/plain; charset=utf-8',
      },
      body: JSON.stringify(nextState),
    });
    if (!response.ok) {
      return { state: nextState, storage: 'memory' };
    }
    return { state: nextState, storage: 'redis' };
  } catch (err) {
    return { state: nextState, storage: 'memory' };
  }
}

export function verifyDiscordSignature(rawBody, signatureHex, timestamp, publicKeyHex) {
  try {
    if (
      typeof rawBody !== 'string' ||
      typeof signatureHex !== 'string' ||
      typeof timestamp !== 'string' ||
      typeof publicKeyHex !== 'string'
    ) {
      return false;
    }

    const cleanKey = publicKeyHex.trim();
    const cleanSig = signatureHex.trim();
    if (!/^[0-9a-fA-F]{64}$/.test(cleanKey) || !/^[0-9a-fA-F]{128}$/.test(cleanSig)) {
      return false;
    }

    const spkiDer = Buffer.from(ED25519_SPKI_PREFIX + cleanKey, 'hex');
    const keyObject = crypto.createPublicKey({
      key: spkiDer,
      format: 'der',
      type: 'spki',
    });

    const message = Buffer.from(timestamp + rawBody, 'utf8');
    const signature = Buffer.from(cleanSig, 'hex');

    return crypto.verify(null, message, keyObject, signature);
  } catch (err) {
    return false;
  }
}

export function timingSafeSecretEqual(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string' || !expected) {
    return false;
  }
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}
