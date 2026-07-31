import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, AlertTriangle, Info, ArrowRight, Bell } from 'lucide-react';
import { TRAVEL_UPDATES } from '../../data/updates';
import { useLanguage } from '../../contexts/LanguageContext';

export function TravelAdvisoryTicker() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-sky-400 shrink-0" />;
    }
  };

  return (
    <div className="bg-emerald-950/90 border-y border-emerald-500/20 py-3 relative z-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        {/* Label */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1">
            <Bell className="w-3.5 h-3.5" />
            <span>{t('sections.advisory.title')}</span>
          </span>
        </div>

        {/* Ticker Content */}
        <div className="overflow-hidden flex-1 w-full">
          <div className="flex items-center gap-4 text-xs md:text-sm text-slate-200">
            {TRAVEL_UPDATES.slice(0, 1).map((update) => {
              const displayTitle = isBn && update.title_bn ? update.title_bn : update.title;
              const displaySummary = isBn && update.summary_bn ? update.summary_bn : update.summary;

              return (
                <div key={update.id} className="flex items-center gap-2 truncate">
                  {getSeverityIcon(update.severity)}
                  <span className="font-semibold text-white">{displayTitle}:</span>
                  <span className="text-emerald-200/80 truncate hidden sm:inline">{displaySummary}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Link */}
        <button
          onClick={() => navigate('/updates')}
          className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
        >
          <span>{isBn ? 'সব আপডেট দেখুন' : 'View All Updates'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
