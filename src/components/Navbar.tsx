import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BOT_LINKS } from '../data/botData';
import { CloseIcon, DiscordIcon, MenuIcon } from './Icons';

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true },
  { to: '/recursos', label: 'Recursos', end: false },
  { to: '/comandos', label: 'Comandos', end: false },
  { to: '/sobre', label: 'Sobre', end: false },
];

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-300/10 bg-ciel-bg/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-ciel-sky rounded-lg pr-2"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/40 bg-ciel-elevated shadow-sm shadow-sky-500/20 overflow-hidden">
            <img
              src="/images/ciel.ico"
              alt="Avatar do bot Ciel"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-50">
              Ciel
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 text-[11px] font-medium text-sky-300">
              Music Bot
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/10 text-sky-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-ciel-crimson"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={BOT_LINKS.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <DiscordIcon className="h-4 w-4" />
            <span>Adicionar ao Discord</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-ciel-surface p-2 text-slate-300 transition-colors hover:bg-ciel-elevated hover:text-white md:hidden"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-sky-300/10 bg-ciel-surface/95 backdrop-blur-xl px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-400/15 text-sky-300 border border-sky-400/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="pt-3">
              <a
                href={BOT_LINKS.invite}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-ciel-indigo to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
              >
                <DiscordIcon className="h-4 w-4" />
                <span>Adicionar ao Discord</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
