import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { PLACES_DATA } from '../../data/places';
import { staggerContainer, fadeUp } from '../../lib/animations';
import { useLanguage } from '../../contexts/LanguageContext';

export function FamousPlacesGrid() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const featuredPlaces = PLACES_DATA.filter(p => p.featured || p.rating >= 4.8);

  const bentoSpans = [
    'lg:col-span-8 lg:row-span-2 min-h-[380px] md:min-h-[440px]',
    'lg:col-span-4 min-h-[260px]',
    'lg:col-span-4 min-h-[260px]',
    'lg:col-span-4 min-h-[260px]',
    'lg:col-span-8 min-h-[260px]',
  ];

  return (
    <section className="py-20 md:py-28 bg-[#061917] relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('sections.famous.badge')}
          title={t('sections.famous.title')}
          subtitle={t('sections.famous.subtitle')}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
        >
          {featuredPlaces.slice(0, 5).map((place, idx) => {
            const spanClass = bentoSpans[idx] || 'lg:col-span-4 min-h-[260px]';
            const isMainHero = idx === 0;
            const displayName = (lang === 'bn' && place.name_bn) ? place.name_bn : place.name;
            const displayShort = (lang === 'bn' && place.shortDescription_bn) ? place.shortDescription_bn : place.shortDescription;
            const displayDuration = (lang === 'bn' && place.idealDuration_bn) ? place.idealDuration_bn : place.idealDuration;

            return (
              <motion.div
                key={place.id}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={() => navigate(`/place/${place.id}`)}
                role="link"
                tabIndex={0}
                aria-label={`Explore ${displayName}`}
                onKeyDown={e => e.key === 'Enter' && navigate(`/place/${place.id}`)}
                className={`relative group rounded-3xl overflow-hidden glass-card cursor-pointer flex flex-col justify-end p-6 md:p-8 ${spanClass}`}
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${place.bannerImage})` }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061917] via-[#061917]/50 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <Badge variant="gold">{place.category}</Badge>
                    {isMainHero && (
                      <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-bold text-xs shadow-lg">
                        <Sparkles className="w-3 h-3" />
                        <span>#1 Must Visit</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-amber-300 font-bold text-xs border border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{place.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-1.5 text-xs font-medium mb-2" style={{ color: 'var(--accent-amber)' }}>
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{place.region} {t('common.region')}</span>
                  </div>

                  <h3 className={`font-serif-heading font-bold text-white group-hover:text-amber-300 transition-colors leading-tight ${isMainHero ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
                    {displayName}
                  </h3>

                  <p className="mt-2 text-sm text-emerald-100/80 font-light line-clamp-2 leading-relaxed">
                    {displayShort}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                      {t('common.idealDuration')}: {displayDuration}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-amber-500/20 group-hover:bg-amber-500 group-hover:text-slate-950 text-amber-400 flex items-center justify-center transition-all duration-300 border border-amber-500/30">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
