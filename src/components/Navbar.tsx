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
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-ciel-bg/95 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3 rounded-md pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ciel-sky"
        >
          <div className="h-9 w-9 overflow-hidden rounded-full border border-ciel-indigo/50 bg-ciel-surface shadow-[0_0_12px_rgba(94,102,242,0.28)] transition-all duration-200 group-hover:border-ciel-sky/75 group-hover:shadow-[0_0_16px_rgba(92,200,255,0.4)]">
            <img
              src="/images/ciel.ico"
              alt="Avatar do bot Ciel"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="ciel-logo-text text-[1.7rem] sm:text-[1.85rem]">
              CIEL
            </span>
            <span className="mt-0.5 hidden font-brand text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E99B8] transition-colors group-hover:text-ciel-sky/90 sm:inline">
              Discord Music Bot
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden h-full items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex h-full items-center px-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F5F7FA]'
                    : 'text-[#A6B0C3] hover:text-[#F5F7FA]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-ciel-crimson"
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
            className="hidden items-center gap-2 rounded-md bg-[#F5F7FA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ciel-bg transition-colors hover:bg-ciel-sky focus:outline-none focus-visible:ring-2 focus-visible:ring-ciel-sky sm:inline-flex"
          >
            <DiscordIcon className="h-4 w-4" />
            <span>Adicionar ao Discord</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-white/15 bg-ciel-surface p-2 text-[#A6B0C3] transition-colors hover:border-white/30 hover:text-white md:hidden"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.08] bg-ciel-surface px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F7FA]'
                      : 'text-[#A6B0C3] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ciel-crimson" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="pt-4">
            <a
              href={BOT_LINKS.invite}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#F5F7FA] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ciel-bg transition-colors hover:bg-ciel-sky"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Adicionar ao Discord</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
