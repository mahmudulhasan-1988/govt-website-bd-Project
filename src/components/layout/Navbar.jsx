import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, ShieldCheck, Compass, LogIn, UserPlus, LogOut } from 'lucide-react';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';
import { LanguageSelector } from '../ui/LanguageSelector';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar({ onOpenSearch, onOpenPlanModal }) {
  const { scrolled } = useScrollDirection();
  const location = useLocation();
  const { lang, t } = useLanguage();
  const { user, openAuthModal, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userMenuRef = useRef(null);

  const isBn = lang === 'bn';

  const NAV_LINKS = [
    { name: t('nav.home'),    path: '/' },
    { name: t('nav.places'),  path: '/places' },
    { name: t('nav.events'),  path: '/events' },
    { name: t('nav.updates'), path: '/updates' },
    { name: t('nav.about'),   path: '/about' },
  ];

  // Close user dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-nav py-2.5 shadow-xl shadow-slate-950/40'
            : 'bg-gradient-to-b from-[#061917]/90 via-[#061917]/50 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── 1. Brand Logo (Left) ── */}
            <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Government Tourism Portal — Home">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-600 to-emerald-600 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
                  <Compass className="w-6 h-6 text-slate-950 stroke-[2.5]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#061917] flex items-center justify-center">
                  <ShieldCheck className="w-2.5 h-2.5 text-slate-950" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold tracking-tight text-white font-serif-heading">GOV TOURISM</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-widest hidden xl:inline-block">
                    {t('common.official')}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-200/70 font-medium tracking-wide hidden sm:inline-block">Ministry of Tourism & Culture</span>
              </div>
            </Link>

            {/* ── 2. Navigation Links (Center) ── */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-1 bg-emerald-950/40 p-1.5 rounded-full border border-emerald-500/15 backdrop-blur-md"
            >
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-1.5 text-xs font-bold transition-colors rounded-full ${
                      isActive ? 'text-amber-300' : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 bg-emerald-900/80 border border-amber-500/30 rounded-full shadow-inner"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* ── 3. Action Toolbar (Right) ── */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              
              {/* Group A: Utilities Cluster (Search + Theme + Language) */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-emerald-950/40 border border-emerald-500/15 backdrop-blur-md">
                <button
                  onClick={onOpenSearch}
                  className="p-1.5 rounded-xl text-slate-200 hover:text-amber-300 hover:bg-emerald-900/60 transition-all cursor-pointer"
                  aria-label={t('nav.search')}
                  title={t('nav.search')}
                >
                  <Search className="w-4 h-4" />
                </button>

                <ThemeToggle size="sm" />

                <LanguageSelector size="sm" />
              </div>

              {/* Group B: Authentication Cluster */}
              {user ? (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 pl-3 rounded-full bg-emerald-950/70 hover:bg-emerald-900/80 border border-amber-500/40 transition-all cursor-pointer shadow-md"
                  >
                    <span className="text-xs font-bold text-amber-300 max-w-[100px] truncate">
                      {user.name}
                    </span>
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-amber-400"
                    />
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 top-full mt-2 w-56 glass-panel rounded-2xl border border-amber-500/30 shadow-2xl p-3 z-50"
                      >
                        <div className="flex items-center gap-3 p-2 pb-3 border-b border-emerald-500/20">
                          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-amber-400" />
                          <div className="overflow-hidden">
                            <p className="text-xs font-bold text-white truncate">{user.name}</p>
                            <p className="text-[10px] text-amber-400 font-semibold">{user.role}</p>
                            <p className="text-[10px] text-emerald-200/60 truncate">{user.email}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => { logout(); setUserDropdownOpen(false); }}
                          className="w-full mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-300 hover:bg-rose-500/20 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>{isBn ? 'লগআউট (Logout)' : 'Sign Out'}</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openAuthModal('login')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 text-xs font-bold text-emerald-200 hover:text-white border border-emerald-500/30 transition-all flex items-center gap-1"
                  >
                    <LogIn className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isBn ? 'লগইন' : 'Login'}</span>
                  </button>

                  <button
                    onClick={() => openAuthModal('register')}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-extrabold shadow-md hover:shadow-amber-500/20 transition-all flex items-center gap-1"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{isBn ? 'নিবন্ধন' : 'Register'}</span>
                  </button>
                </div>
              )}

              {/* Group C: Plan Trip CTA */}
              <Button variant="primary" size="md" onClick={onOpenPlanModal}>
                {t('nav.planTrip')}
              </Button>
            </div>

            {/* Mobile Controls Header */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle size="sm" />

              {user ? (
                <img
                  onClick={() => setMobileMenuOpen(true)}
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-amber-400 cursor-pointer"
                />
              ) : (
                <button
                  onClick={() => openAuthModal('login')}
                  className="p-1.5 px-2.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold"
                >
                  {isBn ? 'লগইন' : 'Login'}
                </button>
              )}

              <button
                onClick={onOpenSearch}
                className="p-2 rounded-lg bg-emerald-950/60 text-amber-300 border border-emerald-500/20"
                aria-label={t('nav.search')}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg bg-emerald-950/60 text-slate-200 hover:text-white border border-emerald-500/20"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
        onOpenSearch={onOpenSearch}
        onOpenPlanModal={onOpenPlanModal}
      />
    </>
  );
}
