import React from 'react';
import { Link } from 'react-router-dom';
import chibiSlime from '../images/chibi_slime.png';

const NotFound: React.FC = () => {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="studio-recessed studio-hairline-grid flex h-44 w-44 items-center justify-center rounded-lg p-4">
        <img
          src={chibiSlime}
          alt="Ciel Slime"
          className="h-full w-full object-contain"
        />
      </div>
      <span className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ciel-crimson">
        ERRO 404
      </span>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
        Essa faixa não está na fila
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#A6B0C3] sm:text-base">
        A página que você tentou acessar não existe ou foi movida. Volte para o início ou confira a lista completa de comandos da Ciel.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-ciel-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d41414]"
        >
          Voltar ao Início
        </Link>
        <Link
          to="/comandos"
          className="rounded-md border border-white/20 bg-ciel-surface px-5 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-white/45"
        >
          Ver Comandos
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
