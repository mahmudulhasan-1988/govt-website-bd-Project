import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, LayoutGrid, List, Filter, ArrowRight, X } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { PLACES_DATA, CATEGORIES, REGIONS } from '../data/places';
import { staggerContainer, fadeUp } from '../lib/animations';
import { useLanguage } from '../contexts/LanguageContext';

export function PlacesToVisit() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  // Filters from URL or state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || 'All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const filteredPlaces = useMemo(() => {
    return PLACES_DATA.filter((place) => {
      const displayName = isBn && place.name_bn ? place.name_bn : place.name;
      const displayDesc = isBn && place.shortDescription_bn ? place.shortDescription_bn : place.shortDescription;

      const matchesSearch =
        searchQuery.trim() === '' ||
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (place.name_bn && place.name_bn.includes(searchQuery)) ||
        displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        displayDesc.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || place.category === selectedCategory;

      const matchesRegion =
        selectedRegion === 'All' || place.region === selectedRegion;

      return matchesSearch && matchesCategory && matchesRegion;
    });
  }, [searchQuery, selectedCategory, selectedRegion, isBn]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedRegion('All');
    setSearchParams({});
  };

  return (
    <>
      <Helmet>
        <title>{isBn ? 'গন্তব্যস্থলসমূহ — সরকারি পর্যটন পোর্টাল' : 'Explore Places to Visit — Government Tourism Portal'}</title>
        <meta
          name="description"
          content="Browse our comprehensive catalog of coastal beaches, ancient fortresses, tea valleys, and mangrove wildernesses."
        />
      </Helmet>

      <PageHero
        title={t('nav.places')}
        subtitle={isBn ? 'দেশের নয়নাভিরাম প্রাকৃতিক সৌন্দর্য, প্রত্নতাত্ত্বিক ঐতিহ্য ও বন্যপ্রাণী অভয়ারণ্য আবিষ্কার করুন।' : 'Discover breathtaking landscapes, historic heritage sites, and wild sanctuaries across the nation.'}
        breadcrumbs={[{ label: t('nav.places') }]}
        bgImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-16 md:py-24 bg-[#061917] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filter Control Bar */}
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/20 mb-12 shadow-xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('places.searchPlaceholder')}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400"
                />
                <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Dropdown */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="All">{t('places.allCategories')}</option>
                  {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Region Dropdown */}
              <div>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="All">{t('places.allRegions')}</option>
                  {REGIONS.filter((r) => r !== 'All').map((reg) => (
                    <option key={reg} value={reg}>{reg}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* View Switcher & Result Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-emerald-500/15 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-emerald-200/80 font-medium">
                  {isBn ? 'প্রদর্শিত হচ্ছে' : 'Showing'} <strong className="text-amber-300 font-bold">{filteredPlaces.length}</strong> {isBn ? 'টি গন্তব্য' : 'destinations'}
                </span>
                {(searchQuery || selectedCategory !== 'All' || selectedRegion !== 'All') && (
                  <button
                    onClick={resetFilters}
                    className="text-amber-400 hover:underline font-semibold cursor-pointer"
                  >
                    {isBn ? 'ফিল্টার মুছুন' : 'Reset Filters'}
                  </button>
                )}
              </div>

              {/* Grid / List Mode */}
              <div className="flex items-center gap-1 bg-emerald-950/60 p-1 rounded-lg border border-emerald-500/20">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results View */}
          {filteredPlaces.length === 0 ? (
            <div className="py-20 text-center glass-panel rounded-3xl p-12 border border-emerald-500/20">
              <Filter className="w-12 h-12 text-amber-400/50 mx-auto mb-4" />
              <h3 className="text-2xl font-serif-heading font-bold text-white">
                {t('places.noResults')}
              </h3>
              <Button variant="primary" size="md" onClick={resetFilters} className="mt-6">
                {isBn ? 'ফিল্টার পরিষ্কার করুন' : 'Clear Filters'}
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPlaces.map((place) => {
                const displayName = isBn && place.name_bn ? place.name_bn : place.name;
                const displayDesc = isBn && place.shortDescription_bn ? place.shortDescription_bn : place.shortDescription;
                const displayDuration = isBn && place.idealDuration_bn ? place.idealDuration_bn : place.idealDuration;

                return (
                  <motion.div
                    key={place.id}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    onClick={() => navigate(`/place/${place.id}`)}
                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-emerald-500/20 hover:border-amber-500/40"
                  >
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

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-xs text-amber-400 font-medium mb-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{place.region} {t('common.region')}</span>
                        </div>
                        <h3 className="text-xl font-serif-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                          {displayName}
                        </h3>
                        <p className="mt-2 text-xs md:text-sm text-emerald-100/70 font-light line-clamp-3 leading-relaxed">
                          {displayDesc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between">
                        <span className="text-xs text-emerald-300/80 font-medium">
                          {t('common.duration')}: {displayDuration}
                        </span>
                        <span className="text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                          <span>{t('places.viewDetails')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* List Mode */
            <div className="space-y-4">
              {filteredPlaces.map((place) => {
                const displayName = isBn && place.name_bn ? place.name_bn : place.name;
                const displayDesc = isBn && place.shortDescription_bn ? place.shortDescription_bn : place.shortDescription;
                const displayDuration = isBn && place.idealDuration_bn ? place.idealDuration_bn : place.idealDuration;

                return (
                  <motion.div
                    key={place.id}
                    whileHover={{ x: 4 }}
                    onClick={() => navigate(`/place/${place.id}`)}
                    className="glass-card rounded-2xl p-4 sm:p-6 cursor-pointer flex flex-col sm:flex-row items-center gap-6 border border-emerald-500/20 hover:border-amber-500/40 group"
                  >
                    <img
                      src={place.bannerImage}
                      alt={displayName}
                      className="w-full sm:w-48 h-36 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="emerald">{place.category}</Badge>
                          <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {place.region}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-amber-300 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{place.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-serif-heading font-bold text-white group-hover:text-amber-300 transition-colors mt-2">
                        {displayName}
                      </h3>
                      <p className="text-xs md:text-sm text-emerald-100/70 font-light mt-1 line-clamp-2">
                        {displayDesc}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-xs text-emerald-200/60">
                        <span>{t('common.duration')}: {displayDuration}</span>
                        <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>{t('places.viewDetails')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
