import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { Star, MapPin, ArrowRight, Compass } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { PLACES_DATA, CATEGORIES } from '../../data/places';
import { useLanguage } from '../../contexts/LanguageContext';

export function PlacesToGo() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPlaces = activeCategory === 'All'
    ? PLACES_DATA
    : PLACES_DATA.filter((p) => p.category === activeCategory);

  const isBn = lang === 'bn';

  return (
    <section className="py-20 md:py-28 bg-[#041210] relative overflow-hidden border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('sections.places.badge')}
          title={t('sections.places.title')}
          subtitle={t('sections.places.subtitle')}
        />

        {/* Animated Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 md:gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-slate-950 font-bold'
                    : 'text-emerald-200/70 hover:text-white bg-emerald-950/40 border border-emerald-500/20'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryTab"
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full shadow-lg shadow-amber-500/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category === 'All' && isBn ? 'সব' : category}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Carousel / Grid of Filtered Places */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 3 }
              }}
              navigation={true}
              pagination={{ clickable: true }}
              className="pb-14"
            >
              {filteredPlaces.map((place) => {
                const displayName = isBn && place.name_bn ? place.name_bn : place.name;
                const displayTagline = isBn && place.tagline_bn ? place.tagline_bn : (place.tagline || place.shortDescription);
                const displayDuration = isBn && place.idealDuration_bn ? place.idealDuration_bn : place.idealDuration;

                return (
                  <SwiperSlide key={place.id}>
                    <div
                      onClick={() => navigate(`/place/${place.id}`)}
                      className="glass-card rounded-2xl overflow-hidden group cursor-pointer h-full flex flex-col justify-between border border-emerald-500/20 hover:border-amber-500/40 transition-all duration-300"
                    >
                      {/* Card Image */}
                      <div className="relative h-60 overflow-hidden">
                        <img
                          src={place.bannerImage}
                          alt={displayName}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061917] via-transparent to-transparent" />

                        <div className="absolute top-3 left-3">
                          <Badge variant="emerald">{place.category}</Badge>
                        </div>

                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 text-xs font-bold border border-amber-500/30 flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{place.rating}</span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1 text-xs font-medium mb-1" style={{ color: 'var(--accent-amber)' }}>
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{place.region} {t('common.region')}</span>
                          </div>
                          <h4 className="text-xl font-serif-heading font-bold group-hover:text-amber-300 transition-colors" style={{ color: 'var(--text-heading)' }}>
                            {displayName}
                          </h4>
                          <p className="mt-2 text-xs md:text-sm font-light line-clamp-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {displayTagline}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between">
                          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                            {t('common.duration')}: {displayDuration}
                          </span>
                          <span className="text-xs font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1" style={{ color: 'var(--accent-amber)' }}>
                            <span>{t('common.explore')}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <div className="mt-8 text-center">
          <Button
            variant="outline"
            size="lg"
            icon={Compass}
            onClick={() => navigate('/places')}
          >
            {t('sections.places.exploreLink')}
          </Button>
        </div>
      </div>
    </section>
  );
}
