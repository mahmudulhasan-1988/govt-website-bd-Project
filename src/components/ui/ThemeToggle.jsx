import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function ThemeToggle({ size = 'md' }) {
  const { theme, toggleTheme, isDark } = useTheme();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const compact = size === 'sm';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={isDark ? (isBn ? 'লাইট মোডে পরিবর্তন করুন' : 'Switch to Light Mode') : (isBn ? 'ডার্ক মোডে পরিবর্তন করুন' : 'Switch to Dark Mode')}
      title={isDark ? (isBn ? 'লাইট মোড' : 'Light Mode') : (isBn ? 'ডার্ক মোড' : 'Dark Mode')}
      className={`relative flex items-center justify-center rounded-xl border transition-all duration-300 cursor-pointer ${
        compact ? 'p-1.5' : 'p-2'
      } ${
        isDark
          ? 'bg-emerald-950/60 hover:bg-emerald-900/80 text-amber-400 border-emerald-500/30'
          : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 border-amber-500/40 shadow-sm'
      }`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? (
          <Sun className={compact ? 'w-4 h-4' : 'w-4 h-4'} />
        ) : (
          <Moon className={compact ? 'w-4 h-4' : 'w-4 h-4'} />
        )}
      </motion.div>
    </button>
  );
}
