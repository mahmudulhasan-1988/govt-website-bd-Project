import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, MapPin, Ticket, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import { EVENTS_DATA } from '../data/events';
import { PageHero } from '../components/shared/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../contexts/LanguageContext';

export function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [registered, setRegistered] = useState(false);

  const event = EVENTS_DATA.find((e) => e.id === id) || EVENTS_DATA[0];

  const isBn = lang === 'bn';
  const displayTitle = isBn && event.title_bn ? event.title_bn : event.title;
  const displayDate = isBn && event.date_bn ? event.date_bn : event.date;
  const displayLocation = isBn && event.location_bn ? event.location_bn : event.location;
  const displayShort = isBn && event.shortDescription_bn ? event.shortDescription_bn : event.shortDescription;
  const displayTicket = isBn && event.ticketInfo_bn ? event.ticketInfo_bn : event.ticketInfo;

  return (
    <>
      <Helmet>
        <title>{displayTitle} — Official Event Guide</title>
        <meta name="description" content={displayShort} />
      </Helmet>

      <PageHero
        title={displayTitle}
        subtitle={`${isBn ? 'আয়োজক' : 'Organized by'}: ${event.organizer}`}
        category={event.category}
        breadcrumbs={[
          { label: t('nav.events'), path: '/events' },
          { label: displayTitle }
        ]}
        bgImage={event.image}
      />

      <section className="py-16 md:py-24 bg-[#061917] relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-3xl overflow-hidden glass-panel border border-emerald-500/20 shadow-2xl h-96">
                <img src={event.image} alt={displayTitle} className="w-full h-full object-cover" />
              </div>

              <div className="glass-panel p-8 rounded-3xl border border-emerald-500/20 space-y-6">
                <Badge variant="gold">{event.category}</Badge>
                <h2 className="text-3xl font-serif-heading font-bold text-white">{displayTitle}</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/15">
                    <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-emerald-200/60 block">{isBn ? 'তারিখ' : 'Event Date'}</span>
                      <span className="text-white font-semibold">{displayDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/15">
                    <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-emerald-200/60 block">{isBn ? 'স্থান' : 'Venue Location'}</span>
                      <span className="text-white font-semibold">{displayLocation}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-emerald-500/15 space-y-4">
                  <h3 className="text-xl font-serif-heading font-bold text-white">
                    {isBn ? 'বিবরণ' : 'About This Event'}
                  </h3>
                  <p className="text-emerald-100/80 text-sm leading-relaxed font-light whitespace-pre-line">
                    {event.fullDescription || displayShort}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 space-y-6 sticky top-28 shadow-2xl">
                <h3 className="text-lg font-serif-heading font-bold text-white border-b border-emerald-500/15 pb-3">
                  {isBn ? 'টিকিট ও প্রবেশাধিকার' : 'Ticket & Entry Info'}
                </h3>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
                  <Ticket className="w-5 h-5 shrink-0" />
                  <span>{displayTicket}</span>
                </div>

                {registered ? (
                  <div className="p-4 rounded-xl bg-emerald-900/60 border border-emerald-400/40 text-emerald-200 text-center space-y-2">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-white">{isBn ? 'নিবন্ধন সফল হয়েছে!' : 'Pass Registered!'}</p>
                    <p className="text-[11px] text-emerald-200/70">{isBn ? 'অনুষ্ঠানের জন্য প্রবেশ পাস নিশ্চিত করা হয়েছে।' : 'Entry pass confirmed for this official event.'}</p>
                  </div>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full font-bold"
                    onClick={() => setRegistered(true)}
                  >
                    {isBn ? 'ফ্রি পাস পাস পান' : 'Get Official Entry Pass'}
                  </Button>
                )}

                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  icon={ArrowLeft}
                  onClick={() => navigate('/events')}
                >
                  {isBn ? 'সব অনুষ্ঠানে ফিরুন' : 'Back to All Events'}
                </Button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-emerald-200/50 pt-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>{isBn ? 'অনুমোদিত সরকারি আয়োজন' : 'Ministry Sanctioned Event'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
