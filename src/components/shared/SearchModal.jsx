import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { PLACES_DATA } from '../../data/places';
import { useLanguage } from '../../contexts/LanguageContext';

export function SearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  const [query, setQuery] = useState('');

  const results = query.trim() === ''
    ? PLACES_DATA.slice(0, 4)
    : PLACES_DATA.filter((p) => {
        const displayName = isBn && p.name_bn ? p.name_bn : p.name;
        return (
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          (p.name_bn && p.name_bn.includes(query)) ||
          displayName.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.region.toLowerCase().includes(query.toLowerCase())
        );
      });

  const handleSelect = (placeId) => {
    onClose();
    navigate(`/place/${placeId}`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isBn ? 'গন্তব্য ও আকর্ষণ অনুসন্ধান' : 'Search Destinations & Attractions'}>
      <div className="space-y-6">
        {/* Search Input Bar */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('places.searchPlaceholder')}
            autoFocus
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-emerald-950/80 border border-amber-500/40 text-white placeholder-emerald-200/40 text-base focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="w-5 h-5 text-amber-400 absolute left-4 top-3.5" />
        </div>

        {/* Results Heading */}
        <div className="flex items-center justify-between text-xs text-amber-300 font-semibold uppercase tracking-wider">
          <span>{query ? (isBn ? 'অনুসন্ধান ফলাফল' : 'Search Results') : (isBn ? 'জনপ্রিয় সুপারিশসমূহ' : 'Recommended Popular Places')}</span>
          <span>{results.length} {isBn ? 'টি স্থান' : 'destinations'}</span>
        </div>

        {/* Results List */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <div className="py-8 text-center text-emerald-200/60 text-sm">
              {isBn ? `"${query}" সম্পর্কিত কোনো স্থান পাওয়া যায়নি।` : `No destinations found matching "${query}".`}
            </div>
          ) : (
            results.map((place) => {
              const displayName = isBn && place.name_bn ? place.name_bn : place.name;
              return (
                <div
                  key={place.id}
                  onClick={() => handleSelect(place.id)}
                  className="flex items-center justify-between p-3 rounded-xl bg-emerald-900/30 hover:bg-emerald-800/60 border border-emerald-500/15 hover:border-amber-500/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={place.bannerImage}
                      alt={displayName}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                        {displayName}
                      </h5>
                      <div className="flex items-center gap-2 text-xs text-emerald-200/70">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          {place.region}
                        </span>
                        <span>•</span>
                        <span className="text-amber-400">{place.category}</span>
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </div>
              );
            })
          )}
        </div>
      </div>
    </Modal>
  );
}
