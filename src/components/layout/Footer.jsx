import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Mail, Send, Phone, MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useLanguage } from '../../contexts/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const isBn = lang === 'bn';

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError(isBn ? 'একটি সঠিক ইমেইল দিন' : 'Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <footer className="bg-gradient-to-b from-[#061917] via-[#041210] to-[#020b0a] border-t border-emerald-500/15 pt-16 pb-8 text-slate-300 relative overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-500/15">
          {/* Brand & Gov Seal Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Compass className="w-6 h-6 text-slate-950 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white font-serif-heading">GOV TOURISM</span>
                <span className="text-xs text-amber-400 font-medium uppercase tracking-wider">
                  {isBn ? 'জাতীয় পর্যটন বোর্ড' : 'National Tourism Board'}
                </span>
              </div>
            </Link>

            <p className="text-sm text-emerald-200/70 font-light leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/20 max-w-sm">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-xs">
                <span className="text-white font-semibold block">{isBn ? 'সরকারি অফিসিয়াল পোর্টাল' : 'Official Government Portal'}</span>
                <span className="text-emerald-200/60">Ministry of Civil Aviation & Tourism</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">{t('nav.home')}</Link>
              </li>
              <li>
                <Link to="/places" className="hover:text-amber-400 transition-colors">{t('nav.places')}</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-amber-400 transition-colors">{t('nav.events')}</Link>
              </li>
              <li>
                <Link to="/updates" className="hover:text-amber-400 transition-colors">{t('nav.updates')}</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">{t('nav.about')}</Link>
              </li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">{t('footer.exploreTitle')}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/place/coxs-bazar" className="hover:text-amber-400 transition-colors">{isBn ? 'কক্সবাজার সমুদ্র সৈকত' : "Cox's Bazar Beach"}</Link>
              </li>
              <li>
                <Link to="/place/sundarbans" className="hover:text-amber-400 transition-colors">{isBn ? 'সুন্দরবন অরণ্য' : 'Sundarbans Reserve'}</Link>
              </li>
              <li>
                <Link to="/place/srimangal" className="hover:text-amber-400 transition-colors">{isBn ? 'শ্রীমঙ্গল চা বাগান' : 'Srimangal Tea Valley'}</Link>
              </li>
              <li>
                <Link to="/place/sajek-valley" className="hover:text-amber-400 transition-colors">{isBn ? 'সাজেক মেঘের উপত্যকা' : 'Sajek Cloud Valley'}</Link>
              </li>
              <li>
                <Link to="/place/saint-martins" className="hover:text-amber-400 transition-colors">{isBn ? 'সেন্ট মার্টিন দ্বীপ' : "Saint Martin's Island"}</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">{t('footer.subscribe')}</h4>
            <p className="text-xs text-emerald-200/70 mb-3">
              {t('footer.newsletterLabel')}
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-900/40 border border-emerald-500/40 text-emerald-300 text-xs font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{isBn ? 'সাবস্ক্রাইব হয়েছে!' : 'Subscribed! Thank you.'}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('footer.emailPlaceholder')}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 focus:outline-none focus:border-amber-500"
                  />
                  <Mail className="w-4 h-4 text-emerald-400 absolute left-3 top-2.5" />
                </div>
                {error && <p className="text-[11px] text-rose-400">{error}</p>}
                <Button type="submit" variant="primary" size="sm" className="w-full" icon={Send} iconPosition="right">
                  {t('footer.subscribeBtn')}
                </Button>
              </form>
            )}

            <div className="mt-6 space-y-1.5 text-xs text-emerald-200/60">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('footer.helpline')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{isBn ? 'পর্যটন ভবন, আগারগাঁও, ঢাকা' : 'Parjatan Bhaban, Agargaon, Dhaka'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-200/50">
          <div>
            {t('footer.copyright')}
          </div>
          <div className="flex items-center gap-6">
            <a href="https://bangladesh.gov.bd" target="_blank" rel="noreferrer" className="hover:text-amber-300 flex items-center gap-1">
              <span>{t('footer.govPortal')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link to="/updates" className="hover:text-amber-300">{t('footer.privacyPolicy')}</Link>
            <Link to="/updates" className="hover:text-amber-300">{t('footer.terms')}</Link>
            <Link to="/about" className="hover:text-amber-300">{t('footer.accessibility')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
