import { getState } from './_store.mjs';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
};

export async function GET() {
  const { state, storage } = await getState();
  const baseMeta = {
    webhookConnected: Boolean(state.webhookConnected),
    lastDiscordPingAt: state.lastDiscordPingAt || null,
    lastDiscordEventAt: state.lastDiscordEventAt || null,
    storage,
  };

  if (!state.track || state.status === 'idle') {
    return Response.json(
      {
        live: false,
        status: 'idle',
        track: null,
        ...baseMeta,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (state.status === 'paused' || state.track.paused) {
    return Response.json(
      {
        live: true,
        status: 'paused',
        track: {
          ...state.track,
          paused: true,
        },
        ...baseMeta,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  const elapsedSinceUpdate = state.updatedAt
    ? Math.max(0, Math.floor((Date.now() - state.updatedAt) / 1000))
    : 0;
  const computedTime = (state.track.currentTime || 0) + elapsedSinceUpdate;

  if (state.track.duration > 0 && computedTime > state.track.duration + 30) {
    return Response.json(
      {
        live: false,
        status: 'idle',
        track: null,
        ...baseMeta,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  const clampedTime =
    state.track.duration > 0
      ? Math.min(computedTime, state.track.duration)
      : computedTime;

  return Response.json(
    {
      live: true,
      status: 'playing',
      track: {
        ...state.track,
        paused: false,
        currentTime: clampedTime,
      },
      ...baseMeta,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
