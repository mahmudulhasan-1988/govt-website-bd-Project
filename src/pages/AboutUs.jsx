import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ShieldCheck, Compass, HeartHandshake, Trees,
  Phone, Mail, MapPin, Send, CheckCircle2,
  Globe, BookOpen, Leaf, Award, Users, Building2
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StatsSection } from '../components/home/StatsSection';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from '../lib/animations';
import { useLanguage } from '../contexts/LanguageContext';

const contactSchema = z.object({
  name:    z.string().min(2, 'Name must be at least 2 characters'),
  email:   z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export function AboutUs() {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = () => setSubmitted(true);

  const TEAM_MEMBERS = [
    {
      name: 'ড. রফিকুল ইসলাম',
      role: isBn ? 'সচিব, বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয়' : 'Secretary, Ministry of Civil Aviation & Tourism',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: isBn ? 'জাতীয় পর্যটন নীতি, আন্তর্জাতিক আতিথেয়তা সম্মেলন এবং টেকসই ইকো-উন্নয়নে ২৫ বছরের অভিজ্ঞতা।' : 'Over 25 years of experience in national tourism policy and sustainable eco-development.'
    },
    {
      name: 'নাসরীন বেগম',
      role: isBn ? 'মহাপরিচালক, জাতীয় পর্যটন বোর্ড' : 'Director General, National Tourism Board',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      bio: isBn ? 'ইকো-ট্যুরিজম ও কমিউনিটি নির্ভর ভ্রমণ কর্মসূচির পথিকৃৎ, স্থানীয় ঐতিহ্য সুরক্ষায় নিবেদিত।' : 'Champion of eco-tourism and community-based travel programs.'
    },
    {
      name: 'মোঃ জাহাঙ্গীর আলম',
      role: isBn ? 'পরিচালক, ঐতিহ্য ও সংরক্ষণ বিভাগ' : 'Director, Heritage & Conservation Division',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      bio: isBn ? 'ইউনেস্কো বিশ্ব ঐতিহ্য মনোনয়ন এবং সুন্দরবন ও আহসান মঞ্জিল সংরক্ষণে নেতৃত্বদানকারী।' : 'Leading UNESCO heritage nomination processes and managing conservation.'
    },
    {
      name: 'তহমিনা চৌধুরী',
      role: isBn ? 'প্রধান, ডিজিটাল পর্যটন ও বিপণন' : 'Head of Digital Tourism & Marketing',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
      bio: isBn ? 'ডিজিটাল পর্যটন ক্যাম্পেইন এবং আন্তর্জাতিক পর্যটক সংযোগের দায়িত্বপ্রাপ্ত কর্মকর্তা।' : 'Driving digital-first tourism campaigns and international visitor outreach.'
    },
  ];

  const CORE_VALUES = [
    {
      icon: Trees,
      color: 'emerald',
      title: isBn ? 'পরিবেশ সংরক্ষণ' : 'Eco Conservation',
      description: isBn ? 'সুন্দরবন ম্যানগ্রোভ এবং সেন্ট মার্টিন প্রবাল প্রাচীর সুরক্ষায় কঠোর জিরো-প্লাস্টিক নীতি নির্দেশিকা।' : 'Protecting fragile ecosystems like the Sundarbans mangroves and Saint Martin\'s coral reefs.',
    },
    {
      icon: ShieldCheck,
      color: 'amber',
      title: isBn ? 'নিরাপত্তা ও বিশ্বাস' : 'Safety & Trust',
      description: isBn ? '২৪/৭ পর্যটক হেল্পলাইন, নিবন্ধিত গাইড, ডিজিটাল পারমিট এবং তাৎক্ষণিক তথ্য সুবিধা।' : 'Providing 24/7 tourist helpline support, certified guides, and digitized travel permits.',
    },
    {
      icon: HeartHandshake,
      color: 'sky',
      title: isBn ? 'সাংস্কৃতিক ঐতিহ্য' : 'Cultural Heritage',
      description: isBn ? 'ইউনেস্কো স্বীকৃত ঐতিহাসিক নিদর্শন এবং লোকজ সংস্কৃতি উদযাপন ও সংরক্ষণ।' : 'Celebrating UNESCO-listed monuments and indigenous cultural festivals for future generations.',
    },
    {
      icon: Globe,
      color: 'violet',
      title: isBn ? 'সর্বজনীন পর্যটন' : 'Inclusive Tourism',
      description: isBn ? 'সকলের জন্য সুগম ও বাধা-মুক্ত ভ্রমণ পরিকাঠামো এবং বহুভাষিক সহায়তা সুবিধা।' : 'Ensuring accessible travel experiences for visitors of all abilities.',
    },
    {
      icon: Leaf,
      color: 'green',
      title: isBn ? 'টেকসই সমৃদ্ধি' : 'Sustainable Growth',
      description: isBn ? 'পরিবেশের ক্ষতি না করে স্থানীয় জনগোষ্ঠীর উন্নয়ন ও পরিবেশ-বান্ধব ট্যুরিজম।' : 'Balancing economic growth with environmental preservation.',
    },
    {
      icon: BookOpen,
      color: 'rose',
      title: isBn ? 'শিক্ষা ও প্রচার' : 'Education & Outreach',
      description: isBn ? 'জাতীয় পর্যটন সচেতনতা বৃদ্ধি এবং তরুণ প্রজন্মের জন্য হেরিটেজ ট্যুর পরিচালনা।' : 'Running national tourism literacy programs and school heritage tours.',
    },
  ];

  const colorMap = {
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    amber:   'bg-amber-500/20  text-amber-400  border-amber-500/40',
    sky:     'bg-sky-500/20    text-sky-400    border-sky-500/40',
    violet:  'bg-violet-500/20 text-violet-400 border-violet-500/40',
    green:   'bg-green-500/20  text-green-400  border-green-500/40',
    rose:    'bg-rose-500/20   text-rose-400   border-rose-500/40',
  };

  return (
    <>
      <Helmet>
        <title>{isBn ? 'আমাদের সম্পর্কে — বেসামরিক বিমান চলাচল ও পর্যটন বোর্ড' : 'About Us — Ministry of Civil Aviation & Tourism Board'}</title>
        <meta
          name="description"
          content="Learn about our mission, heritage conservation initiatives, eco-tourism vision, official leadership, and how to contact the Tourism Board."
        />
      </Helmet>

      <PageHero
        title={t('about.mission')}
        subtitle={isBn ? 'প্রাকৃতিক বিস্ময় সুরক্ষা, সমৃদ্ধ ঐতিহ্য প্রচার এবং বিশ্বমানের আতিথেয়তা প্রদান।' : 'Preserving natural wonders, promoting rich cultural heritage, and delivering world-class hospitality.'}
        breadcrumbs={[{ label: t('nav.about') }]}
        bgImage="https://images.unsplash.com/photo-1588691891512-c2e0b5f1a566?auto=format&fit=crop&w=1600&q=80"
      />

      {/* ── Mission & Vision ── */}
      <section className="py-20 md:py-28 bg-[#061917] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden h-[480px] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                  alt="Cox's Bazar"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061917]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-panel p-4 rounded-2xl border border-amber-500/30">
                    <p className="text-xs text-amber-300 font-bold uppercase tracking-widest mb-1">{isBn ? 'প্রতিষ্ঠিত' : 'Established'}</p>
                    <p className="text-2xl font-serif-heading font-extrabold text-white">{isBn ? '১৯৭২ সাল থেকে' : 'Since 1972'}</p>
                    <p className="text-xs text-emerald-200/80 mt-1">{isBn ? '৬৪ জেলা জুড়ে পর্যটন সেবা' : 'Serving travelers across 64 districts'}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {t('about.mission')}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif-heading font-extrabold text-slate-50 leading-tight">
                {isBn ? 'বিশ্বের কাছে আমাদের প্রাকৃতিক বিস্ময় প্রকাশ' : 'Connecting the World to Our Natural Wonders'}
              </h2>
              <p className="text-base text-emerald-100/85 font-light leading-relaxed">
                {isBn
                  ? 'বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয়ের অধীনে পরিচালিত বাংলাদেশ পর্যটন বোর্ড আমাদের প্রাকৃতিক ঐতিহ্য সুরক্ষা, পরিবেশ-বান্ধব ইকো-ট্যুরিজম নিশ্চিতকরণ এবং দেশী-বিদেশী পর্যটকদের জন্য নিরাপদ ভ্রমণ অভিজ্ঞতা প্রদান করে।'
                  : 'The Government Tourism Board operates under the Ministry of Civil Aviation and Tourism. Our mandate is to promote sustainable eco-tourism and safe travel experiences.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Animated Stats ── */}
      <StatsSection />

      {/* ── Core Values Grid ── */}
      <section className="py-20 md:py-28 bg-[#041210] border-t border-emerald-500/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isBn ? 'মূলনীতি' : 'Our Principles'}
            title={t('about.coreValues')}
            subtitle={isBn ? 'পর্যটন বোর্ডের প্রতিটি কার্যক্রম পরিচালনায় যে নীতিগুলি আমাদের পরিচালিত করে।' : 'Six core pillars that guide every policy, program, and partnership.'}
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map(({ icon: Icon, color, title, description }) => (
              <motion.div key={title} variants={fadeUp} className="glass-card p-7 rounded-2xl border border-emerald-500/20 hover:border-amber-500/40 group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${colorMap[color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-emerald-200/70 leading-relaxed font-light">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Leadership Team ── */}
      <section className="py-20 md:py-28 bg-[#061917] border-t border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isBn ? 'নেতৃত্ব' : 'Official Leadership'}
            title={t('about.leadership')}
            subtitle={isBn ? 'দেশের টেকসই পর্যটন এবং ঐতিহ্য সংরক্ষণে নিয়োজিত কর্মকর্তা।' : 'The dedicated officials driving sustainable tourism development.'}
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <motion.div key={member.name} variants={fadeUp} className="glass-card rounded-2xl overflow-hidden border border-emerald-500/20 hover:border-amber-500/40 group text-center">
                <div className="relative h-52 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061917] via-transparent to-transparent" />
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{member.name}</h4>
                  <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wide">{member.role}</p>
                  <p className="text-xs text-emerald-200/70 font-light leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="py-20 md:py-28 bg-[#041210] border-t border-emerald-500/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge={isBn ? 'যোগাযোগ' : 'Get In Touch'}
            title={t('about.contact')}
            subtitle={isBn ? 'ভ্রমণ সহায়তা, তথ্য এবং অফিশিয়াল বার্তার জন্য আমাদের সাথে যোগাযোগ করুন।' : 'Reach our official tourism officers for travel guidance and support.'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-2 space-y-5">
              {[
                { icon: Phone, label: isBn ? '২৪/৭ হেল্পলাইন' : '24/7 Tourist Helpline', value: '16333', sub: isBn ? 'বিনামূল্যে পর্যটক সাহায্য' : 'Free emergency support', color: 'amber' },
                { icon: Mail, label: isBn ? 'অফিশিয়াল ইমেইল' : 'Official Email', value: 'info@tourismboard.gov.bd', sub: 'Response within 2 business days', color: 'sky' },
                { icon: MapPin, label: isBn ? 'প্রধান কার্যালয়' : 'Head Office', value: isBn ? 'পর্যটন ভবন, আগারগাঁও' : 'Parjatan Bhaban, Agargaon', sub: 'Dhaka – 1207, Bangladesh', color: 'emerald' },
              ].map(({ icon: Icon, label, value, sub, color }) => (
                <motion.div key={label} variants={fadeUp} className="glass-card p-5 rounded-2xl border border-emerald-500/20 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${colorMap[color]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-200/60 uppercase tracking-wider font-semibold">{label}</p>
                    <p className="text-sm font-bold text-white">{value}</p>
                    <p className="text-[11px] text-emerald-200/60">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-3">
              <div className="glass-panel p-8 rounded-3xl border border-amber-500/20 shadow-2xl">
                <h3 className="text-2xl font-serif-heading font-bold text-white mb-6">
                  {t('about.sendEnquiry')}
                </h3>

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-white">{t('about.successTitle')}</h4>
                    <p className="text-sm text-emerald-200/80 max-w-sm mx-auto">{t('about.successMsg')}</p>
                    <Button variant="secondary" size="md" onClick={() => setSubmitted(false)}>
                      {t('about.sendAnother')}
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-amber-300 mb-1.5">{t('about.name')} *</label>
                        <input type="text" {...register('name')} placeholder={isBn ? 'আপনার পুরো নাম' : 'Your full name'} className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400" />
                        {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-amber-300 mb-1.5">{t('about.email')} *</label>
                        <input type="email" {...register('email')} placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400" />
                        {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-amber-300 mb-1.5">{t('about.subject')} *</label>
                      <input type="text" {...register('subject')} placeholder={isBn ? 'বিষয় লিখুন…' : 'e.g. Group tour inquiry'} className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400" />
                      {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-amber-300 mb-1.5">{t('about.message')} *</label>
                      <textarea rows={5} {...register('message')} placeholder={isBn ? 'আপনার বার্তা লিখুন…' : 'Describe your query…'} className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400 resize-none" />
                      {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full font-bold" icon={Send} iconPosition="right" disabled={isSubmitting}>
                      {t('about.submit')}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
