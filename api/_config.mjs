// Chave pública do app no Discord Developer Portal (General Information -> Public Key).
// Como ela é pública (serve apenas para verificar assinaturas), pode ficar aqui como fallback
// caso você prefira não configurar DISCORD_PUBLIC_KEY nas Environment Variables da Vercel.
export const DEFAULT_DISCORD_PUBLIC_KEY = '';

export function getDiscordPublicKey() {
  return (process.env.DISCORD_PUBLIC_KEY || DEFAULT_DISCORD_PUBLIC_KEY || '').trim();
}

export function getWebhookSecret() {
  return (process.env.CIEL_WEBHOOK_SECRET || '').trim();
}
