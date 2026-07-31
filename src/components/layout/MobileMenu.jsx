import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { X, Search, ChevronRight, PhoneCall, ShieldCheck, LogIn, UserPlus, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { LanguageSelector } from '../ui/LanguageSelector';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  onOpenSearch,
  onOpenPlanModal
}) {
  const location = useLocation();
  const { user, openAuthModal, logout } = useAuth();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-sm h-full bg-[#061917] border-l border-emerald-500/20 shadow-2xl flex flex-col justify-between p-6 z-10 overflow-y-auto"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-emerald-500/15">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                    <ShieldCheck className="w-5 h-5 text-slate-950 font-bold" />
                  </div>
                  <div>
                    <span className="text-sm font-bold tracking-tight text-white block">TOURISM BOARD</span>
                    <span className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">Official Portal</span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 text-slate-300 hover:text-white rounded-lg bg-emerald-900/40 hover:bg-emerald-800/60"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Profile Card or Auth Buttons */}
              <div className="my-4">
                {user ? (
                  <div className="glass-panel p-3.5 rounded-2xl border border-amber-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-amber-400" />
                      <div>
                        <p className="text-xs font-bold text-white">{user.name}</p>
                        <p className="text-[10px] text-amber-400 font-semibold">{user.role}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => { logout(); onClose(); }}
                      className="p-2 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs flex items-center gap-1"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { onClose(); openAuthModal('login'); }}
                      className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-emerald-900/40 border border-emerald-500/30 text-xs font-bold text-emerald-200"
                    >
                      <LogIn className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isBn ? 'লগইন' : 'Login'}</span>
                    </button>
                    <button
                      onClick={() => { onClose(); openAuthModal('register'); }}
                      className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{isBn ? 'নিবন্ধন' : 'Register'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions (Search + Language + Theme) */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button
                  onClick={() => { onClose(); onOpenSearch(); }}
                  className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-emerald-900/30 border border-emerald-500/20 text-xs font-medium text-emerald-200 hover:bg-emerald-800/40"
                >
                  <Search className="w-4 h-4 text-amber-400" />
                  <span>{isBn ? 'সন্ধান' : 'Search'}</span>
                </button>

                <div className="flex items-center justify-center p-2 rounded-xl bg-emerald-900/30 border border-emerald-500/20">
                  <LanguageSelector size="sm" />
                </div>

                <div className="flex items-center justify-center p-2 rounded-xl bg-emerald-900/30 border border-emerald-500/20">
                  <ThemeToggle size="sm" />
                </div>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, idx) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 + 0.1 }}
                    >
                      <Link
                        to={link.path}
                        onClick={onClose}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                          isActive
                            ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30'
                            : 'text-slate-200 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="text-base">{link.name}</span>
                        <ChevronRight className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-600'}`} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Footer / CTA */}
            <div className="pt-6 border-t border-emerald-500/15 space-y-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full font-bold"
                onClick={() => { onClose(); onOpenPlanModal(); }}
              >
                {t('nav.planTrip')}
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-emerald-200/60 pt-2">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('footer.helpline')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
