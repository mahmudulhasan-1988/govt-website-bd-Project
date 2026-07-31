import React from 'react';
import { motion } from 'framer-motion';
import { Users, Globe2, ShieldCheck, Award } from 'lucide-react';
import { AnimatedCounter } from '../shared/AnimatedCounter';
import { fadeUp, staggerContainer } from '../../lib/animations';
import { useLanguage } from '../../contexts/LanguageContext';

export function StatsSection() {
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const STATS_DATA = [
    {
      icon: Users,
      number: 4500000,
      suffix: '+',
      label: isBn ? 'বার্ষিক আগত পর্যটক' : 'Annual Tourists Welcomed',
      description: isBn ? 'সমুদ্র সৈকত, পাহাড় এবং ম্যানগ্রোভ অরণ্য ভ্রমণকারী।' : 'Travelers exploring coastal beaches, hill valleys, and forest sanctuaries.'
    },
    {
      icon: Globe2,
      number: 120,
      suffix: ' km',
      label: isBn ? 'দীর্ঘতম অবিচ্ছিন্ন সমুদ্র সৈকত' : 'Longest Continuous Sea Beach',
      description: isBn ? 'বঙ্গোপসাগরের তীর ঘেঁষে ১২০ কিমি সোনালি বালুকাবেলা।' : 'Unbroken golden shoreline along the Bay of Bengal.'
    },
    {
      icon: ShieldCheck,
      number: 65,
      suffix: '+',
      label: isBn ? 'সংরক্ষিত ইকো ও ঐতিহ্যবাহী অঞ্চল' : 'Protected Eco & Heritage Reserves',
      description: isBn ? 'ইউনেস্কো ওয়ার্ল্ড হেরিটেজ ও জাতীয় ম্যানগ্রোভ অভয়ারণ্য।' : 'UNESCO reserves, mangrove forests, and eco-parks under government conservation.'
    },
    {
      icon: Award,
      number: 98,
      suffix: '%',
      label: 'পর্যটক সন্তুষ্টির হার',
      description: isBn ? 'আন্তর্জাতিক ও স্থানীয় জরিপে পর্যটকদের ইতিবাচক মূল্যায়ন।' : 'Based on international & domestic hospitality survey ratings.'
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-[#061917] via-[#0b2b28] to-[#061917] relative overflow-hidden border-t border-emerald-500/15">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STATS_DATA.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="glass-card p-8 rounded-3xl text-center flex flex-col items-center justify-between border border-emerald-500/20 hover:border-amber-500/40"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 shadow-inner" style={{ color: 'var(--accent-amber)' }}>
                  <Icon className="w-7 h-7" />
                </div>

                <div className="text-3xl md:text-5xl font-serif-heading font-extrabold tracking-tight text-gradient-gold">
                  <AnimatedCounter targetNumber={stat.number} suffix={stat.suffix} />
                </div>

                <h4 className="mt-3 text-base font-bold" style={{ color: 'var(--text-heading)' }}>
                  {stat.label}
                </h4>

                <p className="mt-2 text-xs font-light leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
