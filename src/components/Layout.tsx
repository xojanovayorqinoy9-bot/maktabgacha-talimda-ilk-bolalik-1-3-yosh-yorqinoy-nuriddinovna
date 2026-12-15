import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useCourse } from '../context/CourseContext';
import type { Language } from '../types/course';
import { AnimatedCounter } from './Card3D';

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    lang,
    setLang,
    t,
    theme,
    toggleTheme,
    projectorMode,
    toggleProjectorMode,
    progress,
    sharedBannerCount,
    dismissSharedBanner,
  } = useCourse();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/map', label: t.nav.map, end: false },
    { to: '/arena', label: t.nav.arena, end: false },
    { to: '/teacher', label: t.nav.teacher, end: false },
    { to: '/results', label: t.nav.results, end: false },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'uz', label: 'O‘Z' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1117] dark:text-slate-100 transition-colors duration-200 ${
        projectorMode ? 'projector-mode' : ''
      }`}
    >
      {/* Top Bar strictly following 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0F1720]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-teal-900 dark:text-teal-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 rounded"
          >
            {t.brand}
          </Link>

          {/* Zone 2: 5 single-line text nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-teal-700 text-teal-900 dark:border-teal-400 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/topic/ilk-bolalik-psixologiyasi"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {t.nav.startCta}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1720] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/60 dark:text-teal-200 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/topic/ilk-bolalik-psixologiyasi"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-teal-800 dark:bg-teal-600 rounded-lg"
            >
              {t.nav.startCta}
            </Link>
          </div>
        )}
      </header>

      {/* Non-sticky Academic Workspace Utility Toolbar */}
      <div className="border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-100/70 dark:bg-[#0E151D] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
            <span>{t.toolbar.directAccess}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-amber-700 dark:text-amber-400 font-mono-num">
              <AnimatedCounter value={progress.xp} /> {t.toolbar.xpLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Segmented Control */}
            <div
              role="group"
              aria-label={t.toolbar.language}
              className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            >
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === item.code
                      ? 'bg-teal-800 text-white dark:bg-teal-600'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Projector Toggle */}
            <button
              type="button"
              onClick={toggleProjectorMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                projectorMode
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>{projectorMode ? t.toolbar.projectorOn : t.toolbar.projectorOff}</span>
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.toolbar.darkMode : t.toolbar.lightMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {theme === 'light' ? t.toolbar.darkMode : t.toolbar.lightMode}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Shared Link Notification Banner */}
      {sharedBannerCount > 0 && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-800/60 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs text-emerald-900 dark:text-emerald-200">
            <span className="font-semibold">
              {lang === 'uz'
                ? `O‘qituvchi havolasi orqali ${sharedBannerCount} ta qo‘shimcha test savoli yuklandi.`
                : lang === 'ru'
                ? `По ссылке преподавателя загружено ${sharedBannerCount} дополнительных вопросов.`
                : `Loaded ${sharedBannerCount} teacher-shared questions from the link.`}
            </span>
            <button
              type="button"
              onClick={dismissSharedBanner}
              aria-label="Close"
              className="p-1 rounded hover:bg-emerald-200/60 dark:hover:bg-emerald-900 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1720] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{t.footer.copyright}</p>
            <p className="mt-1">
              {t.footer.audience} <span aria-hidden="true">·</span> {t.footer.storageNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/map" className="hover:text-teal-800 dark:hover:text-teal-300">
              {t.nav.map}
            </Link>
            <Link to="/arena" className="hover:text-teal-800 dark:hover:text-teal-300">
              {t.nav.arena}
            </Link>
            <Link to="/teacher" className="hover:text-teal-800 dark:hover:text-teal-300">
              {t.nav.teacher}
            </Link>
            <Link to="/results" className="hover:text-teal-800 dark:hover:text-teal-300">
              {t.nav.results}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
