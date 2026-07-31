import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Building2, ShieldCheck, Globe, BookOpen, Users, Award,
  Phone, Mail, MapPin, Download, ExternalLink, ChevronDown,
  ChevronUp, Landmark, ScrollText, BadgeCheck, Briefcase,
  FileText, HeartHandshake, ArrowRight, Newspaper, Scale
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from '../lib/animations';
import { useLanguage } from '../contexts/LanguageContext';

// ─── Data ───────────────────────────────────────────────────
const MINISTERS = [
  {
    name: 'মোঃ ফারুক খান',
    name_en: 'Md. Faruk Khan',
    role_bn: 'মন্ত্রী, বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয়',
    role_en: 'Minister, Ministry of Civil Aviation & Tourism',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    bio_bn: 'দীর্ঘ রাজনৈতিক ও প্রশাসনিক অভিজ্ঞতাসম্পন্ন ফারুক খান বাংলাদেশের পর্যটন খাতকে আন্তর্জাতিক মঞ্চে তুলে ধরতে নিরলস কাজ করে যাচ্ছেন। তাঁর নেতৃত্বে দেশে পর্যটক সংখ্যা উল্লেখযোগ্য হারে বৃদ্ধি পেয়েছে।',
    bio_en: 'With extensive political and administrative experience, Md. Faruk Khan is leading the vision to position Bangladesh as a premier South Asian tourism destination. Under his guidance, the sector has seen remarkable growth.'
  },
  {
    name: 'ড. শাহরিয়ার আলম',
    name_en: 'Dr. Shahriar Alam',
    role_bn: 'প্রতিমন্ত্রী, পর্যটন বিভাগ',
    role_en: 'State Minister, Tourism Division',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80',
    bio_bn: 'পর্যটন অবকাঠামো উন্নয়ন ও আন্তর্জাতিক চুক্তি স্বাক্ষরে গুরুত্বপূর্ণ ভূমিকা রাখছেন। বিশেষত ইকো-ট্যুরিজম ও সামুদ্রিক পর্যটন খাতে তাঁর উদ্যোগ প্রশংসনীয়।',
    bio_en: 'Playing a pivotal role in infrastructure development and international tourism agreements. His initiatives on eco-tourism and coastal tourism have been widely recognized.'
  },
  {
    name: 'ড. রফিকুল ইসলাম',
    name_en: 'Dr. Rafiqul Islam',
    role_bn: 'সচিব, বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয়',
    role_en: 'Secretary, Ministry of Civil Aviation & Tourism',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
    bio_bn: 'জাতীয় পর্যটন নীতি, আন্তর্জাতিক আতিথেয়তা সম্মেলন এবং টেকসই ইকো-উন্নয়নে ২৫ বছরের অভিজ্ঞতাসম্পন্ন প্রশাসনিক কর্মকর্তা।',
    bio_en: 'Over 25 years of experience in national tourism policy, international hospitality conferences, and sustainable eco-development initiatives.'
  },
];

const DEPARTMENTS = [
  {
    icon: Landmark,
    title_bn: 'পর্যটন বোর্ড',
    title_en: 'Bangladesh Tourism Board',
    desc_bn: 'দেশের পর্যটন শিল্পের প্রচার, উন্নয়ন ও নিয়ন্ত্রণের জন্য দায়িত্বপ্রাপ্ত সরকারি সংস্থা।',
    desc_en: 'The primary government body responsible for promotion, development and regulation of tourism in Bangladesh.',
    link: 'https://tourismboard.gov.bd',
    color: 'emerald',
  },
  {
    icon: Building2,
    title_bn: 'বাংলাদেশ পর্যটন কর্পোরেশন',
    title_en: 'Bangladesh Tourism Corporation',
    desc_bn: 'সরকারি হোটেল, মোটেল, রেস্ট হাউস পরিচালনা ও পর্যটন অবকাঠামো উন্নয়নে নিয়োজিত।',
    desc_en: 'Manages state-owned hotels, motels, rest houses, and oversees tourism infrastructure across the country.',
    link: 'https://btc.gov.bd',
    color: 'amber',
  },
  {
    icon: Globe,
    title_bn: 'আন্তর্জাতিক পর্যটন সম্পর্ক বিভাগ',
    title_en: 'International Tourism Relations',
    desc_bn: 'বিদেশী পর্যটন সংস্থা, দূতাবাস ও UNWTO এর সাথে কূটনৈতিক সম্পর্ক রক্ষাকারী বিভাগ।',
    desc_en: 'Manages diplomatic relationships with foreign tourism agencies, embassies, and the UNWTO.',
    link: '#',
    color: 'sky',
  },
  {
    icon: ScrollText,
    title_bn: 'ঐতিহ্য ও সংস্কৃতি সংরক্ষণ',
    title_en: 'Heritage & Culture Preservation',
    desc_bn: 'জাতীয় ঐতিহ্যবাহী স্থান, প্রত্নতাত্ত্বিক নিদর্শন এবং সাংস্কৃতিক ঐতিহ্য রক্ষায় নিবেদিত।',
    desc_en: 'Dedicated to protecting national heritage sites, archaeological artifacts, and intangible cultural assets.',
    link: '#',
    color: 'rose',
  },
  {
    icon: Briefcase,
    title_bn: 'পর্যটন লাইসেন্স ও নিবন্ধন',
    title_en: 'Tourism Licensing & Registration',
    desc_bn: 'ট্যুর অপারেটর, গাইড, হোটেল ও ভ্রমণ সংস্থার লাইসেন্স প্রদান ও নবায়নের দায়িত্বে।',
    desc_en: 'Issues and renews licenses for tour operators, certified guides, hotels, and travel agencies.',
    link: '#',
    color: 'violet',
  },
  {
    icon: HeartHandshake,
    title_bn: 'কমিউনিটি ও ইকো-ট্যুরিজম',
    title_en: 'Community & Eco-Tourism',
    desc_bn: 'স্থানীয় জনগোষ্ঠীভিত্তিক পর্যটন উদ্যোগ, সবুজ ভ্রমণ নীতি ও পরিবেশ সংরক্ষণে নিবেদিত।',
    desc_en: 'Advancing community-based tourism, sustainable travel policies, and environmental conservation.',
    link: '#',
    color: 'teal',
  },
];

const POLICIES = [
  {
    icon: FileText,
    title_bn: 'জাতীয় পর্যটন নীতি ২০২৩',
    title_en: 'National Tourism Policy 2023',
    desc_bn: 'দেশের পর্যটন শিল্পের দীর্ঘমেয়াদী উন্নয়নের রূপরেখা।',
    desc_en: "The government's long-term roadmap for sustainable tourism growth.",
    badge_bn: 'সর্বশেষ',
    badge_en: 'Latest',
    color: 'amber',
  },
  {
    icon: Scale,
    title_bn: 'পর্যটন আইন ২০১০ (সংশোধিত)',
    title_en: 'Tourism Act 2010 (Amended)',
    desc_bn: 'পর্যটন সংক্রান্ত যাবতীয় আইনি বিধান ও সংস্থার কার্যক্ষমতা নির্ধারণী আইন।',
    desc_en: 'Legal provisions governing tourism operations and authority mandates.',
    badge_bn: 'আইন',
    badge_en: 'Act',
    color: 'sky',
  },
  {
    icon: BadgeCheck,
    title_bn: 'ইকো-ট্যুরিজম গাইডলাইন',
    title_en: 'Eco-Tourism Guidelines',
    desc_bn: 'পরিবেশ বান্ধব পর্যটনের মানদণ্ড ও সেরা অনুশীলনের নির্দেশনা।',
    desc_en: 'Standards and best practices for environmentally responsible tourism.',
    badge_bn: 'নীতিমালা',
    badge_en: 'Policy',
    color: 'emerald',
  },
  {
    icon: Newspaper,
    title_bn: 'ট্যুর অপারেটর বিধিমালা',
    title_en: 'Tour Operator Regulations',
    desc_bn: 'লাইসেন্সপ্রাপ্ত ট্যুর অপারেটরদের আচরণবিধি ও মান নিয়ন্ত্রণ নিয়ম।',
    desc_en: 'Conduct code and quality standards for licensed tour operators.',
    badge_bn: 'বিধিমালা',
    badge_en: 'Rules',
    color: 'violet',
  },
];

const FAQS = [
  {
    q_bn: 'বাংলাদেশে ভ্রমণের জন্য কোন ভিসা দরকার?',
    q_en: 'Do I need a visa to visit Bangladesh?',
    a_bn: 'অধিকাংশ দেশের নাগরিকদের বাংলাদেশ ভ্রমণে আগমনী ভিসা (Visa on Arrival) পাওয়ার সুবিধা রয়েছে। তবে নির্দিষ্ট দেশের নাগরিকদের জন্য আগে থেকে অনলাইন ই-ভিসার আবেদন করতে হয়।',
    a_en: 'Most nationals can obtain a Visa on Arrival at Hazrat Shahjalal International Airport. However, some nationalities must apply for an e-Visa in advance through the official portal.',
  },
  {
    q_bn: 'সরকারি পর্যটন সার্ভিসের সাথে যোগাযোগ কীভাবে করব?',
    q_en: 'How do I contact the government tourism helpline?',
    a_bn: 'আপনি আমাদের ২৪/৭ পর্যটন হেল্পলাইন নম্বর ১০০ বা +৮৮০-২-৯৫৫০০৬৪ তে ফোন করতে পারেন। এছাড়া tourism@bd.gov তে ইমেইলও করতে পারেন।',
    a_en: 'You can call our 24/7 helpline at 100 or +880-2-9550064. Email enquiries can be directed to tourism@bd.gov for prompt assistance.',
  },
  {
    q_bn: 'ট্যুর গাইড লাইসেন্স কীভাবে পাওয়া যাবে?',
    q_en: 'How can I get a certified tour guide license?',
    a_bn: 'পর্যটন মন্ত্রণালয় পরিচালিত ন্যাশনাল ট্যুর গাইড সার্টিফিকেশন প্রোগ্রামে আবেদন করুন। প্রশিক্ষণ ও পরীক্ষায় উত্তীর্ণ হলে লাইসেন্স প্রদান করা হয়।',
    a_en: 'Apply for the National Tour Guide Certification Programme conducted by the Ministry. Candidates who complete training and pass the examination receive an official license.',
  },
  {
    q_bn: 'পর্যটন ব্যবসা শুরু করতে কী কী লাগবে?',
    q_en: 'What do I need to start a tourism business?',
    a_bn: 'ট্রেড লাইসেন্স, বাংলাদেশ পর্যটন বোর্ডের নিবন্ধন, ট্যাক্স পরিচিতি নম্বর এবং প্রয়োজনে পরিবেশ ছাড়পত্র প্রয়োজন। বিস্তারিত তথ্যের জন্য মন্ত্রণালয়ের হেল্পডেস্কে যোগাযোগ করুন।',
    a_en: 'You will need a Trade License, Bangladesh Tourism Board registration, TIN certificate, and environmental clearance where applicable. Contact our Ministry helpdesk for detailed guidance.',
  },
];

// ─── FAQ Item ────────────────────────────────────────────────
function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      className="glass-card rounded-2xl overflow-hidden border border-emerald-500/20 hover:border-amber-500/30 transition-all duration-300"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4 cursor-pointer"
      >
        <span className="text-sm md:text-base font-semibold leading-snug" style={{ color: 'var(--text-heading)' }}>
          {q}
        </span>
        <span
          className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300"
          style={{
            borderColor: open ? 'rgba(245,158,11,0.5)' : 'rgba(16,185,129,0.25)',
            backgroundColor: open ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.08)',
            color: open ? '#f59e0b' : 'var(--text-muted)',
          }}
        >
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>
      {open && (
        <div className="px-5 md:px-6 pb-5 md:pb-6 border-t border-emerald-500/10">
          <p className="mt-4 text-sm leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
            {a}
          </p>
        </div>
      )}
    </motion.div>
  );
}

// ─── Color helpers ───────────────────────────────────────────
const COLOR_MAP = {
  emerald: { bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)', text: '#059669' },
  amber:   { bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)', text: '#d97706' },
  sky:     { bg: 'rgba(14,165,233,0.12)', border: 'rgba(14,165,233,0.3)', text: '#0284c7' },
  rose:    { bg: 'rgba(244,63,94,0.12)',  border: 'rgba(244,63,94,0.3)',  text: '#e11d48' },
  violet:  { bg: 'rgba(139,92,246,0.12)', border: 'rgba(139,92,246,0.3)', text: '#7c3aed' },
  teal:    { bg: 'rgba(20,184,166,0.12)', border: 'rgba(20,184,166,0.3)', text: '#0f766e' },
};

export function Ministry() {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  return (
    <>
      <Helmet>
        <title>
          {isBn
            ? 'বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয় — সরকারি পর্যটন পোর্টাল'
            : 'Ministry of Civil Aviation & Tourism — Government Tourism Portal'}
        </title>
        <meta
          name="description"
          content="Official information about the Ministry of Civil Aviation & Tourism, Bangladesh — departments, leadership, policies, and contact details."
        />
      </Helmet>

      {/* ── Hero ── */}
      <PageHero
        title={isBn ? 'পর্যটন মন্ত্রণালয়' : 'Ministry of Tourism'}
        subtitle={isBn
          ? 'বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয়, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার'
          : 'Ministry of Civil Aviation & Tourism, Government of the People\'s Republic of Bangladesh'}
        category={isBn ? 'সরকারি তথ্য' : 'Official Government'}
        breadcrumbs={[{ label: isBn ? 'মন্ত্রণালয়' : 'Ministry' }]}
        bgImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80"
      />

      {/* ── Ministry Overview ── */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left — Text */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-5">
                {isBn ? 'আমাদের পরিচয়' : 'Who We Are'}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif-heading font-bold leading-tight tracking-tight" style={{ color: 'var(--text-heading)' }}>
                {isBn ? 'বাংলাদেশের পর্যটন খাতের পথিকৃৎ' : "Bangladesh's Foremost Tourism Authority"}
              </h2>
              <div className="mt-5 w-20 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full" />

              <p className="mt-6 text-base leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
                {isBn
                  ? 'বেসামরিক বিমান চলাচল ও পর্যটন মন্ত্রণালয় বাংলাদেশের পর্যটন শিল্পের প্রধান নিয়ন্ত্রক ও উন্নয়নকারী সংস্থা। ১৯৭২ সাল থেকে আমরা দেশের প্রাকৃতিক, ঐতিহাসিক এবং সাংস্কৃতিক সম্পদকে বিশ্বের দরবারে তুলে ধরে আসছি।'
                  : 'The Ministry of Civil Aviation & Tourism is the apex body overseeing all tourism-related policy, promotion, and regulation in Bangladesh. Since 1972, we have championed the country\'s natural, historical, and cultural treasures to the global stage.'}
              </p>
              <p className="mt-4 text-base leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
                {isBn
                  ? 'আমাদের লক্ষ্য হলো ২০৩০ সালের মধ্যে বাংলাদেশকে দক্ষিণ এশিয়ার অন্যতম শীর্ষ পর্যটন গন্তব্যে পরিণত করা, একটি টেকসই ও পরিবেশ বান্ধব পর্যটন ইকোসিস্টেম গড়ে তোলার মাধ্যমে।'
                  : 'Our vision is to establish Bangladesh as a top-tier South Asian tourism destination by 2030, building a sustainable and eco-conscious tourism ecosystem that benefits local communities and preserves natural heritage.'}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { num: '1972', label_bn: 'প্রতিষ্ঠিত', label_en: 'Established' },
                  { num: '65+', label_bn: 'সংরক্ষিত অঞ্চল', label_en: 'Protected Areas' },
                  { num: '4.5M+', label_bn: 'বার্ষিক পর্যটক', label_en: 'Annual Tourists' },
                ].map((stat) => (
                  <div
                    key={stat.num}
                    className="glass-card p-4 rounded-2xl text-center border border-emerald-500/20"
                  >
                    <div className="text-xl md:text-2xl font-serif-heading font-extrabold text-gradient-gold">{stat.num}</div>
                    <div className="mt-1 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {isBn ? stat.label_bn : stat.label_en}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Image + badge */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1590005354167-6da97870c757?auto=format&fit=crop&w=900&q=80"
                  alt="Ministry of Tourism Bangladesh"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(6,25,23,0.4) 0%, transparent 60%)' }} />
              </div>
              <div
                className="absolute -bottom-5 -left-5 p-4 rounded-2xl shadow-xl border"
                style={{
                  background: 'rgba(6,25,23,0.88)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(245,158,11,0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-slate-950" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-white">UNWTO Member</div>
                    <div className="text-[10px] text-amber-400 font-medium">Since 1975</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/5 blur-[130px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge={isBn ? 'নেতৃত্ব' : 'Leadership'}
            title={isBn ? 'মন্ত্রণালয়ের নেতৃবৃন্দ' : 'Ministry Leadership'}
            subtitle={isBn
              ? 'আমাদের অভিজ্ঞ নেতৃবৃন্দ বাংলাদেশের পর্যটন শিল্পকে নতুন উচ্চতায় নিয়ে যেতে নিরলসভাবে কাজ করছেন।'
              : 'Our experienced leaders work tirelessly to elevate Bangladesh\'s tourism industry to new heights.'}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {MINISTERS.map((person, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="glass-card rounded-3xl overflow-hidden border border-emerald-500/20 hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={person.image}
                    alt={isBn ? person.name : person.name_en}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,12,10,0.85) 0%, rgba(4,12,10,0.2) 60%, transparent 100%)' }} />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/25 text-amber-300 border border-amber-500/40 backdrop-blur-md uppercase tracking-wider">
                      {isBn ? 'সরকারি কর্মকর্তা' : 'Official'}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-serif-heading font-bold" style={{ color: 'var(--text-heading)' }}>
                    {isBn ? person.name : person.name_en}
                  </h3>
                  <p className="text-xs font-semibold mt-1" style={{ color: 'var(--accent-amber)' }}>
                    {isBn ? person.role_bn : person.role_en}
                  </p>
                  <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {isBn ? person.bio_bn : person.bio_en}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Departments / Units ── */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge={isBn ? 'বিভাগসমূহ' : 'Departments'}
            title={isBn ? 'মন্ত্রণালয়ের অধীনস্থ বিভাগ ও সংস্থা' : 'Departments & Agencies Under the Ministry'}
            subtitle={isBn
              ? 'বিভিন্ন বিশেষায়িত বিভাগ দেশের পর্যটন শিল্পের সামগ্রিক উন্নয়নে কাজ করে যাচ্ছে।'
              : 'Specialized departments working in concert to develop and strengthen the national tourism ecosystem.'}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {DEPARTMENTS.map((dept, idx) => {
              const Icon = dept.icon;
              const colors = COLOR_MAP[dept.color] ?? COLOR_MAP.emerald;
              return (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card p-6 rounded-2xl border border-emerald-500/20 hover:border-amber-500/40 group flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border"
                      style={{ backgroundColor: colors.bg, borderColor: colors.border, color: colors.text }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--text-heading)' }}>
                      {isBn ? dept.title_bn : dept.title_en}
                    </h3>
                    <p className="mt-2 text-sm font-light leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {isBn ? dept.desc_bn : dept.desc_en}
                    </p>
                  </div>
                  {dept.link !== '#' && (
                    <a
                      href={dept.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition-colors"
                      style={{ color: colors.text }}
                    >
                      <span>{isBn ? 'ওয়েবসাইট দেখুন' : 'Visit Website'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Policies & Downloads ── */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge={isBn ? 'নীতিমালা ও আইন' : 'Policies & Acts'}
            title={isBn ? 'সরকারি নীতিমালা ও প্রকাশনা' : 'Official Policies & Publications'}
            subtitle={isBn
              ? 'মন্ত্রণালয়ের প্রকাশিত জাতীয় নীতিমালা, আইন এবং গাইডলাইনসমূহ।'
              : 'National policies, legal acts, and official guidelines published by the Ministry.'}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {POLICIES.map((policy, idx) => {
              const Icon = policy.icon;
              const colors = COLOR_MAP[policy.color] ?? COLOR_MAP.amber;
              return (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="glass-card p-5 md:p-6 rounded-2xl border border-emerald-500/20 hover:border-amber-500/30 flex items-start gap-4 group cursor-pointer transition-all duration-300"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{ backgroundColor: colors.bg, borderColor: colors.border, color: colors.text }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold" style={{ color: 'var(--text-heading)' }}>
                        {isBn ? policy.title_bn : policy.title_en}
                      </h3>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
                      >
                        {isBn ? policy.badge_bn : policy.badge_en}
                      </span>
                    </div>
                    <p className="text-xs font-light leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {isBn ? policy.desc_bn : policy.desc_en}
                    </p>
                  </div>
                  <div className="shrink-0 self-center opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--accent-amber)' }}>
                    <Download className="w-4 h-4" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge={isBn ? 'সাধারণ প্রশ্ন' : 'FAQ'}
            title={isBn ? 'প্রায়শই জিজ্ঞাসিত প্রশ্নসমূহ' : 'Frequently Asked Questions'}
            subtitle={isBn
              ? 'পর্যটন মন্ত্রণালয় সম্পর্কে সাধারণ প্রশ্নের উত্তর এখানে পাবেন।'
              : 'Find answers to common questions about the Ministry and tourism services.'}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="space-y-3"
          >
            {FAQS.map((faq, idx) => (
              <FaqItem
                key={idx}
                index={idx}
                q={isBn ? faq.q_bn : faq.q_en}
                a={isBn ? faq.a_bn : faq.a_en}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="py-20 md:py-28 border-t border-emerald-500/10" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isBn ? 'যোগাযোগ' : 'Contact'}
            title={isBn ? 'আমাদের সাথে যোগাযোগ করুন' : 'Get in Touch'}
            subtitle={isBn
              ? 'পর্যটন সংক্রান্ত যেকোনো তথ্য, সহায়তা বা অভিযোগের জন্য আমাদের সাথে যোগাযোগ করুন।'
              : 'For any tourism enquiry, support request or official correspondence, reach out to us.'}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {[
              {
                icon: Phone,
                label_bn: 'হেল্পলাইন',
                label_en: 'Helpline',
                value: '+880-2-9550064',
                sub_bn: '২৪/৭ পর্যটন হেল্পলাইন',
                sub_en: '24/7 Tourism Helpline',
                color: 'emerald',
              },
              {
                icon: Mail,
                label_bn: 'ইমেইল',
                label_en: 'Email',
                value: 'tourism@bd.gov',
                sub_bn: 'সরকারি যোগাযোগের জন্য',
                sub_en: 'For official correspondence',
                color: 'amber',
              },
              {
                icon: MapPin,
                label_bn: 'ঠিকানা',
                label_en: 'Address',
                value: isBn ? 'বিমান ভবন, মতিঝিল, ঢাকা — ১০০০' : 'Biman Bhaban, Motijheel, Dhaka — 1000',
                sub_bn: 'সোম–বৃহঃ, সকাল ৯টা–বিকেল ৫টা',
                sub_en: 'Mon–Thu, 9 AM – 5 PM',
                color: 'sky',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const colors = COLOR_MAP[item.color] ?? COLOR_MAP.emerald;
              return (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="glass-card p-6 rounded-2xl border border-emerald-500/20 text-center"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border"
                    style={{ backgroundColor: colors.bg, borderColor: colors.border, color: colors.text }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.text }}>
                    {isBn ? item.label_bn : item.label_en}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>{item.value}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {isBn ? item.sub_bn : item.sub_en}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Banner */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="glass-panel p-8 md:p-12 rounded-3xl border border-amber-500/30 text-center relative overflow-hidden"
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-5">
                <ShieldCheck className="w-4 h-4" />
                <span>{isBn ? 'সরকারি সহায়তা' : 'Official Support'}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-serif-heading font-bold mb-4" style={{ color: 'var(--text-heading)' }}>
                {isBn ? 'আপনার পর্যটন যাত্রা শুরু করুন' : 'Start Your Tourism Journey'}
              </h2>
              <p className="text-sm md:text-base font-light max-w-xl mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>
                {isBn
                  ? 'আমাদের অফিসিয়াল পোর্টালে ভ্রমণ পরিকল্পনা করুন, হোটেল বুকিং করুন এবং সরকারি ট্যুর গাইড সেবা নিন।'
                  : 'Plan your trip, book certified hotels, and access official tour guide services through our portal.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
                  {isBn ? 'ট্রিপ পরিকল্পনা করুন' : 'Plan a Trip'}
                </Button>
                <Button variant="secondary" size="lg" icon={ExternalLink}>
                  {isBn ? 'সরকারি পোর্টাল' : 'Official Portal'}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
