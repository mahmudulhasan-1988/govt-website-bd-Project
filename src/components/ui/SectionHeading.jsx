import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/animations';

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center', // 'left' | 'center' | 'right'
  className = ''
}) {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`flex flex-col mb-12 md:mb-16 ${alignment[align]} ${className}`}
    >
      {badge && (
        <span className="section-badge px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4 inline-block">
          {badge}
        </span>
      )}
      <h2 className="section-title text-3xl md:text-5xl font-serif-heading font-bold tracking-tight leading-tight" style={{ color: 'var(--text-heading)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle mt-4 text-base md:text-lg max-w-2xl font-light leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-1 w-20 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full ${align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''}`} />
    </motion.div>
  );
}
