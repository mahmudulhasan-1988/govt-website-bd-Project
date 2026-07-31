import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Compass, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { PLACES_DATA, CATEGORIES } from '../../data/places';
import { useLanguage } from '../../contexts/LanguageContext';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// ─── Hero slide data with real Bangladesh images ────────────────────────────
const HERO_SLIDES = [
  {
    placeId: 'coxs-bazar',
    title: { en: "Experience The World's Longest Natural Beach", bn: 'বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্র সৈকত অনুভব করুন' },
    subtitle: { en: '120 km of unbroken golden sand, rolling tides, and breathtaking sunsets.', bn: '১২০ কিলোমিটার নিরবচ্ছিন্ন সোনালি বালি, ঢেউ এবং অসাধারণ সূর্যাস্ত।' },
    tag: { en: "Cox's Bazar Sea Beach", bn: 'কক্সবাজার সমুদ্র সৈকত' },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85',
    accent: '#1e8c6e',
  },
  {
    placeId: 'sundarbans',
    title: { en: 'Unveil The Mysteries Of The Mangrove Kingdom', bn: 'ম্যানগ্রোভ রাজ্যের রহস্য উন্মোচন করুন' },
    subtitle: { en: 'Navigate serene river channels in the sanctuary of the Royal Bengal Tiger.', bn: 'রয়েল বেঙ্গল টাইগারের অভয়ারণ্যে শান্ত নদীখালে ভ্রমণ করুন।' },
    tag: { en: 'Sundarbans World Heritage', bn: 'সুন্দরবন বিশ্ব ঐতিহ্য' },
    image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=2000&q=85',
    accent: '#2d6a4f',
  },
  {
    placeId: 'sajek-valley',
    title: { en: 'Touch The Clouds In The Kingdom of Sajek', bn: 'সাজেকের মেঘের রাজ্যে মেঘ ছুঁয়ে দেখুন' },
    subtitle: { en: 'Wake up to oceans of morning fog drifting through lush mountain heights.', bn: 'সবুজ পাহাড়ের উপর দিয়ে ভেসে চলা কুয়াশার সমুদ্রে জেগে উঠুন।' },
    tag: { en: 'Sajek Valley Peak', bn: 'সাজেক উপত্যকা চূড়া' },
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85',
    accent: '#4a7c59',
  },
  {
    placeId: 'srimangal',
    title: { en: 'Wander Through Endless Emerald Tea Valleys', bn: 'অন্তহীন পান্না সবুজ চা উপত্যকায় হেঁটে বেড়ান' },
    subtitle: { en: 'Savor authentic 7-layer tea amidst rainforest canopies and tranquil lakes.', bn: 'বনভূমির ছাউনি ও শান্ত হ্রদের মাঝে বিখ্যাত ৭-স্তরের চায়ের স্বাদ নিন।' },
    tag: { en: 'Srimangal Tea Estate', bn: 'শ্রীমঙ্গল চা বাগান' },
    image: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=2000&q=85',
    accent: '#386641',
  },
  {
    placeId: 'saint-martins',
    title: { en: "Discover Bangladesh's Only Coral Island", bn: 'বাংলাদেশের একমাত্র প্রবাল দ্বীপ আবিষ্কার করুন' },
    subtitle: { en: 'Crystal clear turquoise waters, coconut groves, and vibrant coral reefs.', bn: 'স্ফটিক স্বচ্ছ নীল জল, নারকেল বাগান এবং প্রাণবন্ত প্রবাল প্রাচীর।' },
    tag: { en: "Saint Martin's Island", bn: 'সেন্ট মার্টিন দ্বীপ' },
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=2000&q=85',
    accent: '#0f7090',
  },
];

export function HeroSlider() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const swiperRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (selectedDuration !== 'All') params.set('duration', selectedDuration);
    navigate(`/places?${params.toString()}`);
  };

  const currentSlide = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  return (
    <section className="hero-banner relative w-full h-screen min-h-[620px] overflow-hidden" style={{ backgroundColor: '#0a1a18' }}>

      {/* ── Full-height Swiper ── */}
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1400}
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop={true}
        pagination={false}
        navigation={false}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onSlideChange={(swiper) => setActiveIdx(swiper.realIndex)}
        style={{ width: '100%', height: '100%' }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <SwiperSlide key={idx} style={{ height: '100%' }}>
            <div className="relative w-full h-full">

              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.tag[lang] ?? slide.tag.en}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading={idx === 0 ? 'eager' : 'lazy'}
                style={{ display: 'block' }}
              />

              {/*
                ────────────────────────────────────────────────────────
                ALWAYS-DARK gradient overlays — inline styles with fixed
                rgba values so light-mode CSS can NEVER override them.
                ────────────────────────────────────────────────────────
              */}
              {/* Bottom-to-top deep dark gradient for text readability */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, rgba(4,12,10,0.95) 0%, rgba(4,12,10,0.65) 45%, rgba(4,12,10,0.20) 75%, rgba(4,12,10,0.05) 100%)',
                  zIndex: 1
                }}
              />
              {/* Left-to-right subtle vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to right, rgba(4,12,10,0.75) 0%, rgba(4,12,10,0.25) 55%, transparent 100%)',
                  zIndex: 2
                }}
              />

              {/* Slide Content */}
              <div
                className="absolute inset-0 flex items-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-52 md:pb-60 left-0 right-0"
                style={{ zIndex: 10 }}
              >
                <div className="max-w-3xl">

                  {/* Tag Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider backdrop-blur-md mb-6"
                    style={{
                      backgroundColor: 'rgba(245,158,11,0.18)',
                      borderColor: 'rgba(245,158,11,0.45)',
                      color: '#fcd34d',
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} />
                    <span>{slide.tag[lang] ?? slide.tag.en}</span>
                  </motion.div>

                  {/* Title */}
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-4xl sm:text-6xl lg:text-7xl font-serif-heading font-extrabold leading-[1.08] tracking-tight"
                    style={{
                      color: '#ffffff',
                      textShadow: '0 2px 24px rgba(0,0,0,0.55)',
                      WebkitTextFillColor: '#ffffff',
                    }}
                  >
                    {slide.title[lang] ?? slide.title.en}
                  </motion.h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-6 text-lg sm:text-xl font-light leading-relaxed max-w-2xl"
                    style={{ color: 'rgba(209,250,229,0.90)', textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}
                  >
                    {slide.subtitle[lang] ?? slide.subtitle.en}
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-8 flex flex-wrap items-center gap-4"
                  >
                    <Button
                      variant="primary" size="lg"
                      icon={ArrowRight} iconPosition="right"
                      onClick={() => navigate(`/place/${slide.placeId}`)}
                    >
                      {t('hero.exploreDestination')}
                    </Button>
                    <Button
                      variant="secondary" size="lg"
                      icon={Compass}
                      onClick={() => navigate('/places')}
                    >
                      {t('hero.allAttractions')}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Custom Slide Controls (always visible, above hero image) ── */}

      {/* Prev / Next arrows */}
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer"
        style={{
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.25)',
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,0.75)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer"
        style={{
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.25)',
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,0.75)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Custom Dot Pagination with slide title preview */}
      <div
        className="absolute bottom-40 md:bottom-48 left-4 sm:left-6 lg:left-8 z-30 flex items-center gap-2"
        style={{ maxWidth: 'calc(100% - 32px)' }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={idx}
              onClick={() => swiperRef.current?.slideToLoop(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.tag.en}`}
              title={slide.tag[lang] ?? slide.tag.en}
              className="relative flex items-center justify-center transition-all duration-400 cursor-pointer"
              style={{ outline: 'none' }}
            >
              <span
                style={{
                  display: 'block',
                  width: isActive ? '36px' : '10px',
                  height: '10px',
                  borderRadius: '6px',
                  backgroundColor: isActive ? '#f59e0b' : 'rgba(255,255,255,0.45)',
                  boxShadow: isActive ? '0 0 10px rgba(245,158,11,0.6)' : 'none',
                  transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                  border: isActive ? 'none' : '1px solid rgba(255,255,255,0.3)',
                }}
              />
            </button>
          );
        })}

        {/* Slide counter */}
        <span
          className="ml-2 text-xs font-bold tabular-nums"
          style={{
            color: 'rgba(255,255,255,0.7)',
            textShadow: '0 1px 6px rgba(0,0,0,0.5)',
          }}
        >
          {String(activeIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
        </span>
      </div>

      {/* Progress bar — shows autoplay progress */}
      <div
        className="absolute bottom-0 left-0 right-0 z-30"
        style={{ height: '3px', backgroundColor: 'rgba(255,255,255,0.1)' }}
      >
        <div
          key={activeIdx}
          style={{
            height: '100%',
            backgroundColor: '#f59e0b',
            width: '100%',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
            animation: 'heroProgress 6s linear forwards',
          }}
        />
      </div>

      {/* ── Floating Search Bar — absolutely positioned at bottom ── */}
      <div className="absolute bottom-6 md:bottom-10 left-0 right-0 z-30 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="rounded-2xl md:rounded-3xl border shadow-2xl p-4 md:p-5"
            style={{
              background: 'rgba(4,12,10,0.82)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderColor: 'rgba(245,158,11,0.35)',
            }}
          >
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
            >
              {/* Destination */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold flex items-center gap-1.5" style={{ color: '#fcd34d' }}>
                  <MapPin className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} />
                  {t('hero.destination')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t('hero.destinationPlaceholder')}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm focus:outline-none"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: '#ffffff',
                    }}
                  />
                  <Search className="w-4 h-4 absolute left-3 top-3" style={{ color: '#6ee7b7' }} />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold flex items-center gap-1.5" style={{ color: '#fcd34d' }}>
                  <Compass className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} />
                  {t('hero.category')}
                </label>
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm focus:outline-none cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#ffffff',
                  }}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} style={{ backgroundColor: '#061917', color: '#ffffff' }}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Duration */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold flex items-center gap-1.5" style={{ color: '#fcd34d' }}>
                  <Calendar className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} />
                  {t('hero.duration')}
                </label>
                <select
                  value={selectedDuration}
                  onChange={e => setSelectedDuration(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm focus:outline-none cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#ffffff',
                  }}
                >
                  <option value="All" style={{ backgroundColor: '#061917' }}>{t('hero.anyDuration')}</option>
                  <option value="1-2 Days" style={{ backgroundColor: '#061917' }}>{t('hero.dur1')}</option>
                  <option value="3-4 Days" style={{ backgroundColor: '#061917' }}>{t('hero.dur2')}</option>
                  <option value="5+ Days"  style={{ backgroundColor: '#061917' }}>{t('hero.dur3')}</option>
                </select>
              </div>

              {/* Submit */}
              <div>
                <Button type="submit" variant="primary" size="md" className="w-full font-bold" icon={Search}>
                  {t('hero.findPlaces')}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Keyframe for progress bar */}
      <style>{`
        @keyframes heroProgress {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
