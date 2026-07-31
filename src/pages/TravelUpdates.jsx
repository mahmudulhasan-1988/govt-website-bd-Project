import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldAlert, AlertTriangle, Info, Clock, ChevronDown, PhoneCall, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { Badge } from '../components/ui/Badge';
import { TRAVEL_UPDATES } from '../data/updates';
import { useLanguage } from '../contexts/LanguageContext';

export function TravelUpdates() {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(TRAVEL_UPDATES[0]?.id || null);

  const filteredUpdates = activeFilter === 'All'
    ? TRAVEL_UPDATES
    : TRAVEL_UPDATES.filter((u) => u.category === activeFilter || u.severity === activeFilter.toLowerCase());

  return (
    <>
      <Helmet>
        <title>{isBn ? 'সরকারি ভ্রমণ আপডেট ও সতর্কতা — পর্যটন বিভাগ' : 'Official Travel Updates & Advisories — Government Tourism'}</title>
        <meta name="description" content="Verified entry guidelines, visa policies, weather alerts, and safety notifications for travelers." />
      </Helmet>

      <PageHero
        title={t('updates.title')}
        subtitle={t('updates.subtitle')}
        breadcrumbs={[{ label: t('nav.updates') }]}
        bgImage="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-16 md:py-24 bg-[#061917] relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Emergency Hotline Banner */}
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40 shrink-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-serif-heading font-bold text-white">
                  {t('updates.emergencyHotline')}
                </h4>
                <p className="text-xs text-emerald-200/70">
                  {isBn ? 'ইমিগ্রেশন, জরুরি সাহায্য এবং ভ্রমণ নির্দেশিকার জন্য ২৪ ঘণ্টা সেবা।' : 'Multilingual support for immigration, emergency response, and travel guidance.'}
                </p>
              </div>
            </div>
            <div className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-base shadow-lg shrink-0">
              {isBn ? 'ডায়াল করুন ১৬৩৩৩' : 'Dial 16333'}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {['All', 'Visa & Entry', 'Advisory', 'Safety Alert'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-emerald-950/60 text-emerald-200 hover:text-white border border-emerald-500/20'
                }`}
              >
                {cat === 'All' && isBn ? 'সব' : cat}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {filteredUpdates.map((item) => {
              const isExpanded = expandedId === item.id;
              const displayTitle = isBn && item.title_bn ? item.title_bn : item.title;
              const displayDate = isBn && item.date_bn ? item.date_bn : item.date;
              const displayAuthor = isBn && item.author_bn ? item.author_bn : item.author;
              const displaySummary = isBn && item.summary_bn ? item.summary_bn : item.summary;

              return (
                <div
                  key={item.id}
                  className={`glass-panel rounded-2xl overflow-hidden border transition-all ${
                    isExpanded ? 'border-amber-500/40 bg-emerald-950/50 shadow-xl' : 'border-emerald-500/15 hover:border-emerald-500/30'
                  }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        {item.severity === 'critical' && <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0" />}
                        {item.severity === 'warning' && <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />}
                        {item.severity === 'info' && <Info className="w-6 h-6 text-sky-400 shrink-0" />}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant={item.severity === 'critical' ? 'rose' : item.severity === 'warning' ? 'gold' : 'sky'}>
                            {item.category}
                          </Badge>
                          <span className="text-xs text-emerald-200/60 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {displayDate}
                          </span>
                        </div>

                        <h3 className="text-lg md:text-xl font-serif-heading font-bold text-white">
                          {displayTitle}
                        </h3>

                        <p className="text-xs text-amber-400/90 font-medium">
                          {isBn ? 'উৎস' : 'Source'}: {displayAuthor}
                        </p>
                      </div>
                    </div>

                    <div className={`p-2 rounded-lg bg-emerald-900/40 text-emerald-200 transition-transform ${isExpanded ? 'rotate-180 text-amber-300' : ''}`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-emerald-500/10 text-sm text-emerald-100/80 leading-relaxed font-light space-y-3">
                      <p className="font-medium text-white">{displaySummary}</p>
                      <p>{item.content}</p>
                      <div className="flex items-center gap-2 text-xs text-amber-400 pt-2 font-semibold">
                        <ShieldCheck className="w-4 h-4" />
                        <span>{isBn ? 'সংশ্লিষ্ট বিভাগের অনুমোদিত নোটিশ' : 'Verified Official Notice'}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
