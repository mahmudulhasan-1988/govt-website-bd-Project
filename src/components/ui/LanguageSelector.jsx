import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const LANGUAGES = [
  { code: 'en', label: 'English',    nativeLabel: 'English',   flag: '🇧🇩' },
  { code: 'bn', label: 'Bengali',    nativeLabel: 'বাংলা',    flag: '🇧🇩' },
  { code: 'ar', label: 'Arabic',     nativeLabel: 'العربية',  flag: '🇸🇦' },
  { code: 'zh', label: 'Chinese',    nativeLabel: '中文',      flag: '🇨🇳' },
  { code: 'fr', label: 'French',     nativeLabel: 'Français',  flag: '🇫🇷' },
  { code: 'ja', label: 'Japanese',   nativeLabel: '日本語',    flag: '🇯🇵' },
];

const dropdownVariants = {
  hidden:  { opacity: 0, y: -8, scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, scale: 0.96, transition: { duration: 0.15, ease: 'easeIn' } },
};

/**
 * LanguageSelector — animated dropdown, hooked into global LanguageContext.
 * size: 'md' (Navbar) | 'sm' (MobileMenu)
 */
export function LanguageSelector({ size = 'md' }) {
  const { lang, changeLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selected = LANGUAGES.find(l => l.code === lang) ?? LANGUAGES[0];
  const compact = size === 'sm';

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const handleSelect = (langObj) => {
    changeLang(langObj.code);   // ← updates global context
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      {/* ── Trigger Button ── */}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${selected.label}. Click to change.`}
        className={`flex items-center gap-1.5 rounded-xl border transition-all duration-200 cursor-pointer
          ${compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs font-semibold'}
          ${open
            ? 'bg-emerald-800/80 border-amber-500/40 text-amber-300'
            : 'bg-emerald-950/50 hover:bg-emerald-900/70 border-emerald-500/20 text-emerald-200 hover:text-amber-300'
          }`}
      >
        <Globe className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-amber-400 shrink-0`} />
        <span className="font-semibold tracking-wide">{lang.toUpperCase()}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} opacity-70`} />
        </motion.span>
      </button>

      {/* ── Dropdown Panel ── */}
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Select language"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute right-0 top-[calc(100%+8px)] z-[60] w-52 origin-top-right
              glass-panel rounded-2xl border border-emerald-500/20 shadow-2xl shadow-slate-950/60
              overflow-hidden py-1"
          >
            {LANGUAGES.map((langObj) => {
              const isActive = selected.code === langObj.code;
              return (
                <li key={langObj.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleSelect(langObj)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm
                      transition-colors duration-150 cursor-pointer text-left
                      ${isActive
                        ? 'bg-amber-500/10 text-amber-300'
                        : 'text-slate-200 hover:bg-emerald-900/60 hover:text-white'
                      }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-base" aria-hidden="true">{langObj.flag}</span>
                      <span className="flex flex-col leading-none">
                        <span className="font-semibold text-xs">{langObj.label}</span>
                        <span className={`text-[11px] mt-0.5 ${isActive ? 'text-amber-400/80' : 'text-emerald-200/50'}`}>
                          {langObj.nativeLabel}
                        </span>
                      </span>
                    </span>
                    {isActive && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
