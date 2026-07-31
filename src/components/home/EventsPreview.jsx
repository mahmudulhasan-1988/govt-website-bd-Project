import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { EVENTS_DATA } from '../../data/events';
import { staggerContainer, fadeUp } from '../../lib/animations';
import { useLanguage } from '../../contexts/LanguageContext';

export function EventsPreview() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  return (
    <section className="py-20 md:py-28 bg-[#061917] relative overflow-hidden border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('sections.events.badge')}
          title={t('sections.events.title')}
          subtitle={t('sections.events.subtitle')}
        />

        {/* Events Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {EVENTS_DATA.slice(0, 3).map((event) => {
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
                {/* Image & Date Badge */}
                <div className="relative h-52 overflow-hidden">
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

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-serif-heading font-bold group-hover:text-amber-300 transition-colors leading-snug" style={{ color: 'var(--text-heading)' }}>
                      {displayTitle}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs mt-2 font-medium" style={{ color: 'var(--text-muted)' }}>
                      <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent-amber)' }} />
                      <span>{displayLocation}</span>
                    </div>
                    <p className="mt-3 text-xs md:text-sm font-light line-clamp-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {displayShort}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between">
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent-amber)' }}>
                      {displayTicket}
                    </span>
                    <span className="text-xs font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1" style={{ color: 'var(--accent-amber)' }}>
                      <span>{isBn ? 'বিস্তারিত' : 'Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View Calendar Button */}
        <div className="mt-12 text-center">
          <Button
            variant="secondary"
            size="lg"
            icon={Calendar}
            onClick={() => navigate('/events')}
          >
            {t('sections.events.viewAll')}
          </Button>
        </div>
      </div>
    </section>
  );
}
