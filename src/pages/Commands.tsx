import React, { useMemo, useState } from 'react';
import {
  CATEGORY_META,
  CommandCategory,
  COMMANDS,
} from '../data/botData';
import { CheckIcon, CopyIcon, SearchIcon } from '../components/Icons';

type FilterTab = 'all' | CommandCategory;

const CATEGORY_TABS: FilterTab[] = ['all', 'playback', 'queue', 'audio', 'utility'];

const Commands: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterTab>('all');
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      all: COMMANDS.length,
      playback: 0,
      queue: 0,
      audio: 0,
      utility: 0,
    };
    for (const cmd of COMMANDS) {
      map[cmd.category] += 1;
    }
    return map;
  }, []);

  const filteredCommands = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return COMMANDS.filter((cmd) => {
      const matchesCategory =
        activeCategory === 'all' || cmd.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const inName = cmd.name.toLowerCase().includes(query);
      const inUsage = cmd.usage.toLowerCase().includes(query);
      const inDesc = cmd.description.toLowerCase().includes(query);
      const inOptions = cmd.options?.some((opt) =>
        opt.toLowerCase().includes(query)
      );
      return inName || inUsage || inDesc || Boolean(inOptions);
    });
  }, [activeCategory, searchTerm]);

  const handleCopy = (commandName: string) => {
    const text = `/${commandName}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedName(commandName);
    setTimeout(() => {
      setCopiedName((current) => (current === commandName ? null : current));
    }, 1600);
  };

  return (
    <div className="bg-ciel-bg">
      {/* Flush-left Editorial Header */}
      <section className="studio-hairline-grid border-b border-white/[0.08] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-4 bg-ciel-crimson" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#A6B0C3]">
                02 — REFERÊNCIA DE COMANDOS
              </span>
            </div>
            <span className="font-mono text-xs text-[#647087]">
              {COMMANDS.length} COMANDOS SLASH NATIVOS
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            Central de Comandos{' '}
            <span className="font-serif font-normal italic text-ciel-sky">
              da Ciel
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#A6B0C3]">
            Pesquise por nome, filtro ou categoria e copie a sintaxe pronta para usar no Discord.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {/* Search & Sharp Bottom-Bordered Category Tabs */}
        <div className="studio-panel rounded-lg">
          <div className="border-b border-white/[0.08] p-4 sm:p-5">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647087]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar comando, filtro ou recurso (ex: play, bassboost, spotify, loop)..."
                aria-label="Buscar comandos"
                className="w-full rounded border border-white/10 bg-ciel-recessed py-2.5 pl-10 pr-4 font-mono text-sm text-[#F5F7FA] placeholder-[#647087] focus:border-ciel-sky/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-b border-white/[0.08] px-4 sm:px-5">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`relative flex items-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active ? 'text-[#F5F7FA]' : 'text-[#647087] hover:text-[#A6B0C3]'
                  }`}
                >
                  <span>{CATEGORY_META[tab].label}</span>
                  <span className="font-mono text-[11px] text-ciel-sky">
                    {String(counts[tab]).padStart(2, '0')}
                  </span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-ciel-crimson"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="bg-ciel-recessed px-4 py-2.5 text-left font-mono text-xs text-[#647087] sm:px-5">
            {CATEGORY_META[activeCategory].description}
          </div>
        </div>

        {/* Architectural Command Ledger */}
        {filteredCommands.length > 0 ? (
          <div className="divide-y divide-white/[0.08] border border-white/[0.08] bg-ciel-surface/50">
            {filteredCommands.map((cmd) => {
              const isCopied = copiedName === cmd.name;
              return (
                <article
                  key={cmd.name}
                  className="grid grid-cols-1 items-start gap-4 p-5 text-left transition-colors hover:bg-ciel-surface md:grid-cols-12 md:items-center md:gap-6 sm:px-6"
                >
                  {/* Command & Usage */}
                  <div className="space-y-1.5 md:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="font-mono text-base font-bold text-ciel-sky">
                        /{cmd.name}
                      </code>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#647087]">
                        {CATEGORY_META[cmd.category].label}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[#A6B0C3]">
                      {cmd.usage}
                    </p>
                  </div>

                  {/* Description, Flags & Options */}
                  <div className="space-y-2.5 md:col-span-6">
                    <p className="text-sm leading-relaxed text-[#F5F7FA]/90">
                      {cmd.description}
                    </p>

                    {(cmd.badge || (cmd.options && cmd.options.length > 0)) && (
                      <div className="flex flex-wrap items-center gap-2">
                        {cmd.badge && (
                          <span className="border-l-2 border-l-ciel-crimson bg-ciel-recessed px-2 py-0.5 font-mono text-[11px] font-medium text-[#F5F7FA]">
                            {cmd.badge}
                          </span>
                        )}
                        {cmd.options?.map((option) => (
                          <span
                            key={option}
                            className="rounded border border-white/10 bg-ciel-recessed px-2 py-0.5 font-mono text-[11px] text-[#A6B0C3]"
                          >
                            {option}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Copy Action */}
                  <div className="flex md:col-span-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.name)}
                      aria-label={`Copiar comando /${cmd.name}`}
                      className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-ciel-recessed px-3 py-1.5 font-mono text-xs text-[#A6B0C3] transition-colors hover:border-ciel-sky/60 hover:text-white"
                    >
                      {isCopied ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copiado</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="studio-panel rounded-lg p-10 text-center space-y-4">
            <p className="font-display text-lg font-bold text-[#F5F7FA]">
              Nenhum comando encontrado para &ldquo;{searchTerm}&rdquo;
            </p>
            <p className="text-sm text-[#A6B0C3]">
              Tente outro termo ou limpe os filtros para visualizar todos os 22 comandos.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="inline-flex items-center rounded border border-white/20 bg-ciel-recessed px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ciel-sky transition-colors hover:border-ciel-sky"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Commands;
