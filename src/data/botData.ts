export type CommandCategory = 'playback' | 'queue' | 'audio' | 'utility';

export interface BotCommand {
  name: string;
  usage: string;
  description: string;
  category: CommandCategory;
  badge?: string;
  options?: string[];
}

export interface AudioFilterItem {
  id: string;
  label: string;
  command: string;
  vibe: string;
  description: string;
  bars: number[];
}

export interface MediaSourceItem {
  id: 'youtube' | 'spotify' | 'soundcloud' | 'direct';
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accentColor: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export const BOT_LINKS = {
  invite:
    'https://discord.com/oauth2/authorize?client_id=1090405627425198140&permissions=8&scope=applications.commands%20bot',
  github: 'https://github.com/AllanKaio21',
  linkedin: 'https://www.linkedin.com/in/allankaio21',
  email: 'mailto:AllanKaio276@gmail.com',
  emailDisplay: 'AllanKaio276@gmail.com',
};

export const BOT_STATS = [
  { value: '22', label: 'Comandos Slash' },
  { value: '7', label: 'Filtros de Áudio' },
  { value: '4', label: 'Fontes de Mídia' },
  { value: '50%', label: 'Volume Padrão' },
];

export const CATEGORY_META: Record<
  'all' | CommandCategory,
  { label: string; description: string }
> = {
  all: {
    label: 'Todos',
    description: 'Todos os 22 comandos slash disponíveis na Ciel.',
  },
  playback: {
    label: 'Reprodução',
    description: 'Inicie, pesquise, pause, pule e controle a faixa atual.',
  },
  queue: {
    label: 'Fila & Modo',
    description: 'Gerencie a fila, loops, embaralhamento e autoplay.',
  },
  audio: {
    label: 'Áudio & Filtros',
    description: 'Ajuste o volume e aplique filtros de áudio em tempo real.',
  },
  utility: {
    label: 'Utilidades',
    description: 'Ajuda, latência, convite, mensagens e reporte de bugs.',
  },
};

export const COMMANDS: BotCommand[] = [
  {
    name: 'play',
    usage: '/play <música ou link>',
    description:
      'Toca músicas e playlists do YouTube, Spotify, SoundCloud ou links diretos no canal de voz.',
    category: 'playback',
    options: ['YouTube', 'Spotify', 'SoundCloud', 'Links Diretos'],
  },
  {
    name: 'search',
    usage: '/search <termo>',
    description:
      'Pesquisa faixas e álbuns diretamente pela API do Spotify e adiciona ao player com facilidade.',
    category: 'playback',
    badge: 'API Spotify',
  },
  {
    name: 'pause',
    usage: '/pause',
    description: 'Pausa ou retoma a reprodução da música atual.',
    category: 'playback',
  },
  {
    name: 'resume',
    usage: '/resume',
    description: 'Retoma imediatamente a música que está pausada.',
    category: 'playback',
  },
  {
    name: 'skip',
    usage: '/skip',
    description: 'Pula para a próxima música na fila de reprodução.',
    category: 'playback',
  },
  {
    name: 'previous',
    usage: '/previous',
    description: 'Volta para a música anterior tocada na sessão.',
    category: 'playback',
  },
  {
    name: 'seek',
    usage: '/seek <segundos>',
    description: 'Avança ou volta para um segundo específico dentro da faixa atual.',
    category: 'playback',
  },
  {
    name: 'stop',
    usage: '/stop',
    description: 'Para a reprodução da fila e desconecta o bot do canal de voz.',
    category: 'playback',
  },
  {
    name: 'leave',
    usage: '/leave',
    description: 'Faz a Ciel sair do canal de voz atual.',
    category: 'playback',
  },
  {
    name: 'queue',
    usage: '/queue',
    description: 'Exibe a fila completa de reprodução com as próximas faixas.',
    category: 'queue',
  },
  {
    name: 'nowplaying',
    usage: '/nowplaying',
    description: 'Exibe detalhes, duração e barra de progresso da música atual.',
    category: 'queue',
  },
  {
    name: 'shuffle',
    usage: '/shuffle',
    description: 'Embaralha aleatoriamente as músicas presentes na fila.',
    category: 'queue',
  },
  {
    name: 'loop',
    usage: '/loop <modo>',
    description: 'Repete a música atual, a fila inteira ou desativa a repetição.',
    category: 'queue',
    options: ['música', 'fila', 'desativado'],
  },
  {
    name: 'stoploop',
    usage: '/stoploop',
    description: 'Desativa rapidamente qualquer modo de loop ativo.',
    category: 'queue',
  },
  {
    name: 'autoplay',
    usage: '/autoplay',
    description:
      'Ativa ou desativa a reprodução automática de músicas relacionadas quando a fila termina.',
    category: 'queue',
  },
  {
    name: 'filter',
    usage: '/filter <efeito>',
    description:
      'Aplica ou remove efeitos de áudio em tempo real durante a reprodução.',
    category: 'audio',
    badge: '7 Filtros',
    options: [
      'bassboost',
      'nightcore',
      'vaporwave',
      '3d',
      'echo',
      'karaoke',
      'reverse',
      'off',
    ],
  },
  {
    name: 'volume',
    usage: '/volume <0–100>',
    description:
      'Ajusta o volume da reprodução entre 0 e 100 (padrão inicial de 50%).',
    category: 'audio',
  },
  {
    name: 'help',
    usage: '/help',
    description: 'Lista todos os comandos disponíveis e orientações rápidas de uso.',
    category: 'utility',
  },
  {
    name: 'ping',
    usage: '/ping',
    description: 'Verifica a latência atual do bot e da API do Discord.',
    category: 'utility',
  },
  {
    name: 'invite',
    usage: '/invite',
    description: 'Gera o link oficial para convidar a Ciel para outro servidor.',
    category: 'utility',
  },
  {
    name: 'say',
    usage: '/say <mensagem>',
    description: 'Faz a Ciel enviar uma mensagem personalizada no canal de texto.',
    category: 'utility',
  },
  {
    name: 'bug',
    usage: '/bug <descrição>',
    description:
      'Reporta um bug encontrado diretamente para manutenção do bot.',
    category: 'utility',
    badge: 'Requer Expulsar Membros',
  },
];

export const AUDIO_FILTERS: AudioFilterItem[] = [
  {
    id: 'bassboost',
    label: 'Bassboost',
    command: '/filter bassboost',
    vibe: 'Graves intensos',
    description:
      'Reforça as frequências baixas para dar peso máximo em batidas eletrônicas, hip-hop e phonk.',
    bars: [92, 86, 74, 52, 40, 34, 30, 26],
  },
  {
    id: 'nightcore',
    label: 'Nightcore',
    command: '/filter nightcore',
    vibe: 'Acelerado & agudo',
    description:
      'Aumenta o ritmo e eleva o pitch da faixa para criar aquela energia clássica de anime e EDM.',
    bars: [38, 46, 58, 72, 84, 92, 88, 76],
  },
  {
    id: 'vaporwave',
    label: 'Vaporwave',
    command: '/filter vaporwave',
    vibe: 'Lento & nostálgico',
    description:
      'Reduz a velocidade e aprofunda o timbre para um clima lo-fi retrô e relaxante.',
    bars: [62, 70, 68, 56, 48, 42, 36, 30],
  },
  {
    id: '3d',
    label: 'Áudio 3D',
    command: '/filter 3d',
    vibe: 'Imersão espacial',
    description:
      'Cria sensação de som rotacional ao redor dos fones de ouvido para maior imersão.',
    bars: [48, 66, 82, 70, 54, 78, 86, 60],
  },
  {
    id: 'echo',
    label: 'Echo',
    command: '/filter echo',
    vibe: 'Reverberação de palco',
    description:
      'Adiciona eco suave e profundidade espacial às vozes e instrumentos.',
    bars: [78, 62, 72, 54, 64, 46, 52, 36],
  },
  {
    id: 'karaoke',
    label: 'Karaoke',
    command: '/filter karaoke',
    vibe: 'Foco instrumental',
    description:
      'Atenua os vocais centrais da música para você e seus amigos cantarem juntos na call.',
    bars: [70, 74, 42, 32, 34, 48, 76, 82],
  },
  {
    id: 'reverse',
    label: 'Reverse',
    command: '/filter reverse',
    vibe: 'Faixa invertida',
    description:
      'Reproduz o fluxo sonoro ao contrário para momentos divertidos e experimentais no servidor.',
    bars: [34, 44, 54, 68, 76, 84, 90, 94],
  },
  {
    id: 'off',
    label: 'Desativar (off)',
    command: '/filter off',
    vibe: 'Som original',
    description:
      'Remove imediatamente todos os filtros aplicados e restaura a mixagem original.',
    bars: [54, 58, 60, 56, 58, 55, 52, 50],
  },
];

export const MEDIA_SOURCES: MediaSourceItem[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    subtitle: 'Estratégia dupla com fallback automático',
    description:
      'Reproduza faixas individuais, buscas por nome e playlists completas com alternância automática entre @distube/youtube e yt-dlp.',
    highlights: [
      'Suporte a buscas por termo e URLs',
      'Fallback automático para yt-dlp em bloqueios',
      'Suporte a cookies JSON/Netscape para VPS',
    ],
    accentColor: '#EF4444',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    subtitle: 'Integração nativa com busca de faixas e álbuns',
    description:
      'Cole links do Spotify no /play ou explore faixas e álbuns diretamente pelo comando /search usando a API oficial do Spotify.',
    highlights: [
      'Comando /search dedicado ao Spotify',
      'Importação rápida de faixas e playlists',
      'Metadados ricos exibidos no player',
    ],
    accentColor: '#22C55E',
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    subtitle: 'Remixes, sets independentes e lo-fi',
    description:
      'Acesse remixes exclusivos, podcasts musicais e faixas independentes direto do SoundCloud sem sair do Discord.',
    highlights: [
      'Links de faixas e playlists',
      'Compatível com filtros e controle de fila',
      'Transição contínua na fila mista',
    ],
    accentColor: '#F97316',
  },
  {
    id: 'direct',
    name: 'Links Diretos',
    subtitle: 'Streams de áudio via URL direta',
    description:
      'Envie URLs diretas de arquivos ou streams de áudio compatíveis e deixe o motor FFmpeg da Ciel cuidar da reprodução.',
    highlights: [
      'Processamento via FFmpeg integrado',
      'Controle de volume de 0 a 100%',
      'Compatível com /seek e /nowplaying',
    ],
    accentColor: '#38BDF8',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'multi-source',
    title: 'Multi-plataforma sem complicação',
    description:
      'Toque músicas e playlists do YouTube, Spotify, SoundCloud ou links diretos em uma única fila unificada.',
    tag: 'Play & Search',
  },
  {
    id: 'filters',
    title: '7 Filtros de Áudio em Tempo Real',
    description:
      'Alterne entre Bassboost, Nightcore, Vaporwave, 3D, Echo, Karaoke e Reverse sem interromper o clima da call.',
    tag: 'DSP via FFmpeg',
  },
  {
    id: 'queue-control',
    title: 'Controle Total da Fila',
    description:
      'Pule, volte para a faixa anterior, avance para um segundo específico com /seek, embaralhe ou ative o /autoplay.',
    tag: 'DisTube v5',
  },
  {
    id: 'fallback',
    title: 'Extração Resiliente com Fallback',
    description:
      'Alterna automaticamente entre @distube/youtube e yt-dlp (com suporte a cookies) para evitar quedas e bloqueios.',
    tag: 'Alta Disponibilidade',
  },
  {
    id: 'slash',
    title: '22 Comandos Slash Nativos',
    description:
      'Autocompletar direto no Discord com embeds organizados (#EB1616) e cooldown configurável por servidor.',
    tag: 'discord.js v14',
  },
  {
    id: 'selfhost',
    title: 'Pronto para Local ou Docker',
    description:
      'Arquitetura limpa em Node.js >= 22.22.2 com Dockerfile pronto para rodar em VPS, container ou máquina local.',
    tag: 'Open & Modular',
  },
];

export const TECH_STACK = [
  { name: 'Node.js >= 22.22.2', detail: 'Runtime moderno recomendado para jsdom v30 e @distube/youtube' },
  { name: 'discord.js v14', detail: 'Slash commands nativos, permissões e embeds customizados' },
  { name: 'DisTube v5', detail: 'Motor de fila, autoplay, loop, busca e gerenciamento de streams' },
  { name: 'FFmpeg + yt-dlp', detail: 'Transcodificação de áudio, filtros em tempo real e fallback confiável' },
];

export const SELF_HOST_GUIDES = {
  local: `npm install\nnpm start`,
  docker: `docker build -t ciel .\ndocker run -d --name ciel ciel`,
  configSample: `{
  "prefix": "/",
  "embedColor": "#eb1616",
  "cooldownSeconds": 5,
  "defaultVolume": 50,
  "youtubeStrategy": "auto",
  "useCookiesFirst": false
}`,
};
