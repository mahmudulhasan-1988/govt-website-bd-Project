import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Search, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { Badge } from '../components/ui/Badge';
import { EVENTS_DATA, EVENT_CATEGORIES } from '../data/events';
import { staggerContainer, fadeUp } from '../lib/animations';
import { useLanguage } from '../contexts/LanguageContext';

export function Events() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = EVENTS_DATA.filter((event) => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const titleText = isBn && event.title_bn ? event.title_bn : event.title;
    const locationText = isBn && event.location_bn ? event.location_bn : event.location;

    const matchesSearch =
      searchQuery.trim() === '' ||
      titleText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      locationText.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>{isBn ? 'উৎসব ও অনুষ্ঠানমালা — পর্যটন বোর্ড' : 'Upcoming Events & Festivals — Tourism Board'}</title>
        <meta name="description" content="Discover national celebrations, ocean sports competitions, and cultural carnivals across the nation." />
      </Helmet>

      <PageHero
        title={t('nav.events')}
        subtitle={isBn ? 'বাঙালি ঐতিহ্য, বর্ষবরণ, চা উৎসব এবং সাঙ্গীতিক আয়োজনে নিজেকে মগ্ন করুন।' : 'Immerse yourself in authentic traditions, music, culinary expos, and seasonal festivals.'}
        breadcrumbs={[{ label: t('nav.events') }]}
        bgImage="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-16 md:py-24 bg-[#061917] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Category Filter */}
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/20 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isBn ? 'উৎসব বা স্থান খুঁজুন…' : 'Search events or venue...'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400"
              />
              <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3" />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1">
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                      : 'bg-emerald-950/60 text-emerald-200/80 hover:text-white border border-emerald-500/20'
                  }`}
                >
                  {cat === 'All' && isBn ? 'সব' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredEvents.map((event) => {
              const displayTitle = isBn && event.title_bn ? event.title_bn : event.title;
              const displayDate = isBn && event.date_bn ? event.date_bn : event.date;
              const displayLocation = isBn && event.location_bn ? event.location_bn : event.location;
              const displayShort = isBn && event.shortDescription_bn ? event.shortDescription_bn : event.shortDescription;
              const displayTicket = isBn && event.ticketInfo_bn ? event.ticketInfo_bn : event.ticketInfo;

              return (
                <motion.div
                  key={event.id}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate(`/events/${event.id}`)}
                  className="glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-emerald-500/20 hover:border-amber-500/40"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={event.image}
                      alt={displayTitle}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061917] via-transparent to-transparent" />

                    <div className="absolute top-4 left-4">
                      <div className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shadow-lg flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{displayDate}</span>
                      </div>
                    </div>

                    <div className="absolute bottom-3 left-4">
                      <Badge variant="emerald">{event.category}</Badge>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-serif-heading font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {displayTitle}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-200/70 mt-2 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{displayLocation}</span>
                      </div>
                      <p className="mt-3 text-xs md:text-sm text-emerald-100/70 font-light line-clamp-3 leading-relaxed">
                        {displayShort}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between">
                      <span className="text-xs font-semibold text-amber-400/90">
                        {displayTicket}
                      </span>
                      <span className="text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        <span>{isBn ? 'বিস্তারিত' : 'Details'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
