const { getState } = require('./_store');

async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { state, storage } = await getState();
  const baseMeta = {
    webhookConnected: Boolean(state.webhookConnected),
    lastDiscordPingAt: state.lastDiscordPingAt || null,
    lastDiscordEventAt: state.lastDiscordEventAt || null,
    storage,
  };

  if (!state.track || state.status === 'idle') {
    return res.status(200).json({
      live: false,
      status: 'idle',
      track: null,
      ...baseMeta,
    });
  }

  if (state.status === 'paused' || state.track.paused) {
    return res.status(200).json({
      live: true,
      status: 'paused',
      track: {
        ...state.track,
        paused: true,
      },
      ...baseMeta,
    });
  }

  const elapsedSinceUpdate = state.updatedAt
    ? Math.max(0, Math.floor((Date.now() - state.updatedAt) / 1000))
    : 0;
  const computedTime = (state.track.currentTime || 0) + elapsedSinceUpdate;

  if (state.track.duration > 0 && computedTime > state.track.duration + 30) {
    return res.status(200).json({
      live: false,
      status: 'idle',
      track: null,
      ...baseMeta,
    });
  }

  const clampedTime =
    state.track.duration > 0
      ? Math.min(computedTime, state.track.duration)
      : computedTime;

  return res.status(200).json({
    live: true,
    status: 'playing',
    track: {
      ...state.track,
      paused: false,
      currentTime: clampedTime,
    },
    ...baseMeta,
  });
}

module.exports = handler;
