import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { 
  MapPin, Star, Calendar, Clock, DollarSign, CheckCircle2, 
  Share2, Compass, ArrowLeft, Send, Sparkles, Navigation 
} from 'lucide-react';
import { PLACES_DATA } from '../data/places';
import { PageHero } from '../components/shared/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { PlanTripModal } from '../components/shared/PlanTripModal';
import { useLanguage } from '../contexts/LanguageContext';

export function PlaceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [planModalOpen, setPlanModalOpen] = useState(false);

  const place = PLACES_DATA.find((p) => p.id === id) || PLACES_DATA[0];
  const relatedPlaces = PLACES_DATA.filter((p) => p.id !== place.id && p.category === place.category).slice(0, 3);

  const [activeImage, setActiveImage] = useState(place.bannerImage);

  const isBn = lang === 'bn';
  const displayName = isBn && place.name_bn ? place.name_bn : place.name;
  const displayTitle = isBn && place.title_bn ? place.title_bn : (place.title || place.tagline);
  const displayDesc = isBn && place.shortDescription_bn ? place.shortDescription_bn : (place.fullDescription || place.shortDescription);
  const displayHighlights = isBn && place.highlights_bn ? place.highlights_bn : place.highlights;
  const displayBestTime = isBn && place.bestTimeToVisit_bn ? place.bestTimeToVisit_bn : place.bestTimeToVisit;
  const displayDuration = isBn && place.idealDuration_bn ? place.idealDuration_bn : place.idealDuration;
  const displayFee = isBn && place.entryFee_bn ? place.entryFee_bn : place.entryFee;

  return (
    <>
      <Helmet>
        <title>{displayName} — Official Tourism Guide</title>
        <meta name="description" content={displayDesc} />
      </Helmet>

      <PageHero
        title={displayName}
        subtitle={displayTitle}
        category={place.category}
        breadcrumbs={[
          { label: t('nav.places'), path: '/places' },
          { label: displayName }
        ]}
        bgImage={place.bannerImage}
      />

      <section className="py-16 md:py-24 bg-[#061917] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Gallery & Details */}
            <div className="lg:col-span-8 space-y-10">
              {/* Image Lightbox Showcase */}
              <div className="space-y-4">
                <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden glass-panel border border-amber-500/20 shadow-2xl">
                  <img
                    src={activeImage}
                    alt={displayName}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <button
                      onClick={() => navigator.clipboard.writeText(window.location.href)}
                      className="p-2.5 rounded-full bg-slate-950/70 backdrop-blur-md text-amber-300 hover:text-white border border-amber-500/30 transition-colors cursor-pointer"
                      title="Share link"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Thumbnails */}
                {place.images && place.images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-2">
                    {place.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                          activeImage === img ? 'border-amber-400 scale-105 shadow-md' : 'border-emerald-500/20 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Overview & Description */}
              <div className="glass-panel p-8 rounded-3xl border border-emerald-500/20 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4 border-b border-emerald-500/15 pb-6">
                  <div className="flex items-center gap-2">
                    <Badge variant="emerald">{place.category}</Badge>
                    <Badge variant="gold">{place.region} Region</Badge>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span>{place.rating}</span>
                    </div>
                    <span className="text-xs text-emerald-200/60">({place.reviewsCount} {isBn ? 'পর্যটকের মত' : 'reviews'})</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-serif-heading font-bold text-white mb-3">
                    {isBn ? 'বিবরণ ও বিবরণী' : 'Overview'}
                  </h3>
                  <p className="text-emerald-100/80 text-sm md:text-base leading-relaxed font-light whitespace-pre-line">
                    {displayDesc}
                  </p>
                </div>
              </div>

              {/* Highlights Checklist */}
              {displayHighlights && (
                <div className="glass-panel p-8 rounded-3xl border border-emerald-500/20 space-y-6">
                  <h3 className="text-2xl font-serif-heading font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>{t('places.highlights')}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {displayHighlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/15">
                        <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-emerald-100/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Travel Essentials Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 space-y-6 sticky top-28 shadow-2xl">
                <h3 className="text-xl font-serif-heading font-bold text-white border-b border-emerald-500/15 pb-4">
                  {t('places.travelEssentials')}
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-emerald-200/60 text-xs block">{t('common.bestTime')}</span>
                      <span className="text-white font-semibold">{displayBestTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-emerald-200/60 text-xs block">{t('common.idealDuration')}</span>
                      <span className="text-white font-semibold">{displayDuration}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0 border border-sky-500/30">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-emerald-200/60 text-xs block">{t('places.entryFee')}</span>
                      <span className="text-white font-semibold">{displayFee}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center shrink-0 border border-violet-500/30">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-emerald-200/60 text-xs block">{t('places.coordinates')}</span>
                      <span className="text-white font-semibold">{place.coordinates.lat}° N, {place.coordinates.lng}° E</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-emerald-500/15 space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full font-bold"
                    icon={Send}
                    onClick={() => setPlanModalOpen(true)}
                  >
                    {t('nav.planTrip')}
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full"
                    icon={ArrowLeft}
                    onClick={() => navigate('/places')}
                  >
                    {isBn ? 'সব গন্তব্যে ফিরুন' : 'Back to All Places'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlanTripModal
        isOpen={planModalOpen}
        onClose={() => setPlanModalOpen(false)}
        initialDestination={displayName}
      />
    </>
  );
}
