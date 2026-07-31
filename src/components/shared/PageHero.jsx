import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { fadeUp } from '../../lib/animations';
import { useLanguage } from '../../contexts/LanguageContext';

export function PageHero({
  title,
  subtitle,
  category,
  breadcrumbs = [],
  bgImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80'
}) {
  const { t } = useLanguage();

  return (
    <div className="hero-banner relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-emerald-950">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105 opacity-35"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061917] via-[#061917]/70 to-transparent" />

      {/* Decorative Glow elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs md:text-sm text-emerald-200/70 mb-6">
          <Link to="/" className="hover:text-amber-400 flex items-center gap-1 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>{t('nav.home')}</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-amber-400 transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-amber-300 font-medium">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Content */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {category && (
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-4">
              {category}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-heading font-extrabold text-slate-50 leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg md:text-xl text-emerald-100/90 font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
