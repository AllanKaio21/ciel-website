import React from 'react';
import { Link } from 'react-router-dom';
import chibiSlime from '../images/chibi_slime.png';

const NotFound: React.FC = () => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <img
        src={chibiSlime}
        alt="Ciel Slime"
        className="h-44 w-44 object-contain drop-shadow-[0_12px_24px_rgba(56,189,248,0.2)] animate-float"
      />
      <span className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-rose-400">
        Erro 404
      </span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
        Essa faixa não está na fila
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
        A página que você tentou acessar não existe ou foi movida. Volte para o início ou confira a lista completa de comandos da Ciel.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
        >
          Voltar ao Início
        </Link>
        <Link
          to="/comandos"
          className="rounded-xl border border-white/15 bg-ciel-surface px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-ciel-elevated"
        >
          Ver Comandos
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
