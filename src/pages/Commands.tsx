import React, { useMemo, useState } from 'react';
import {
  CATEGORY_META,
  CommandCategory,
  COMMANDS,
} from '../data/botData';
import { CheckIcon, CopyIcon, SearchIcon, TerminalIcon } from '../components/Icons';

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
    <div className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-ciel-indigo/20 via-sky-500/15 to-ciel-crimson/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
            <TerminalIcon className="h-3.5 w-3.5" />
            <span>{COMMANDS.length} Comandos Slash Nativos</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Central de Comandos da Ciel
          </h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Pesquise por nome, filtro ou função e clique em qualquer comando para copiar direto para o Discord.
          </p>
        </div>

        {/* Search & Category Tabs */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar comando, filtro ou recurso (ex: play, bassboost, spotify, loop)..."
              aria-label="Buscar comandos"
              className="w-full rounded-xl border border-white/10 bg-ciel-bg/90 py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-ciel-indigo to-sky-500 text-white shadow-md shadow-sky-500/20'
                      : 'border border-white/10 bg-ciel-bg/60 text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{CATEGORY_META[tab].label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-left text-xs text-slate-400">
            {CATEGORY_META[activeCategory].description}
          </p>
        </div>

        {/* Commands Grid */}
        {filteredCommands.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredCommands.map((cmd) => {
              const isCopied = copiedName === cmd.name;
              return (
                <article
                  key={cmd.name}
                  className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5 text-left"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-sm font-bold text-sky-300">
                          /{cmd.name}
                        </code>
                        <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-400">
                          {CATEGORY_META[cmd.category].label}
                        </span>
                        {cmd.badge && (
                          <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
                            {cmd.badge}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(cmd.name)}
                        aria-label={`Copiar comando /${cmd.name}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-ciel-bg/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white"
                      >
                        {isCopied ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Copiado!</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon className="h-3.5 w-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-3 font-mono text-xs text-slate-400">
                      Uso: <span className="text-slate-200">{cmd.usage}</span>
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {cmd.description}
                    </p>
                  </div>

                  {cmd.options && cmd.options.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                      {cmd.options.map((option) => (
                        <span
                          key={option}
                          className="rounded-md border border-white/10 bg-ciel-bg/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {option}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-10 text-center space-y-4">
            <p className="font-display text-lg font-bold text-white">
              Nenhum comando encontrado para "{searchTerm}"
            </p>
            <p className="text-sm text-slate-400">
              Tente outro termo ou limpe os filtros para visualizar todos os 22 comandos.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="inline-flex items-center rounded-xl bg-sky-500/20 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/30"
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
