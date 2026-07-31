import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function PlanTripModal({ isOpen, onClose }) {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: "Cox's Bazar Sea Beach",
    travelers: '2',
    date: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={resetAndClose} title={isBn ? 'সরকারি ভ্রমণ পরিকল্পনা সহকারী' : 'Official Tourist Itinerary Assistant'}>
      {submitted ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-2xl font-serif-heading font-bold text-white">{isBn ? 'পরিকল্পনা আবেদন গৃহী হয়েছে!' : 'Itinerary Request Received!'}</h4>
          <p className="text-sm text-emerald-200/80 max-w-md mx-auto">
            {isBn ? 'আমাদের প্রত্যয়িত পর্যটন প্রতিনিধি দ্রুত আপনার ইমেইলে ভ্রমণ পরিকল্পনা পাঠাবেন।' : 'Our certified tourism advisors will send a customized itinerary to your email shortly.'}
          </p>
          <Button variant="primary" onClick={resetAndClose} className="mt-4">
            {isBn ? 'সম্পন্ন' : 'Done'}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-emerald-200/70 mb-4">
            {isBn ? 'আপনার পছন্দ অনুযায়ী ভ্রমণ সহায়তা এবং অনলাইন পারমিট সুবিধা পেতে ফরমটি পূরণ করুন।' : 'Fill out your trip preferences to receive official government tourism assistance.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'পুরো নাম' : 'Full Name'}</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={isBn ? 'আপনার নাম' : 'John Doe'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'ইমেইল ঠিকানা' : 'Email Address'}</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'পছন্দের গন্তব্য' : 'Preferred Destination'}</label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="Cox's Bazar Sea Beach">{isBn ? 'কক্সবাজার সমুদ্র সৈকত' : "Cox's Bazar Sea Beach"}</option>
                <option value="Sundarbans Wilderness">{isBn ? 'সুন্দরবন ম্যানগ্রোভ' : 'Sundarbans Wilderness'}</option>
                <option value="Srimangal Tea Valley">{isBn ? 'শ্রীমঙ্গল চা বাগান' : 'Srimangal Tea Valley'}</option>
                <option value="Sajek Cloud Kingdom">{isBn ? 'সাজেক মেঘের উপত্যকা' : 'Sajek Cloud Kingdom'}</option>
                <option value="Saint Martin's Island">{isBn ? 'সেন্ট মার্টিন প্রবাল দ্বীপ' : "Saint Martin's Island"}</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'ভ্রমণকারীর সংখ্যা' : 'Travelers'}</label>
              <select
                value={formData.travelers}
                onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="1">{isBn ? '১ জন (একাকী)' : '1 Person (Solo)'}</option>
                <option value="2">{isBn ? '২ জন (দম্পতি/জোড়া)' : '2 People (Couple)'}</option>
                <option value="3-5">{isBn ? '৩-৫ জন (পরিবার)' : '3 - 5 People (Family)'}</option>
                <option value="6+">{isBn ? '৬+ জন (বড় দল)' : '6+ People (Group)'}</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'সম্ভাব্য তারিখ' : 'Target Date'}</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-amber-300 block mb-1">{isBn ? 'বিশেষ কোনো অনুরোধ বা নোট' : 'Special Notes'}</label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder={isBn ? 'আপনার কোনো বিশেষ চাহিদা থাকলে লিখুন…' : 'Mention special hotel preferences or guide requests...'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full font-bold" icon={Send} iconPosition="right">
            {isBn ? 'ভ্রমণ সহায়তার আবেদন পাঠান' : 'Submit Itinerary Request'}
          </Button>
        </form>
      )}
    </Modal>
  );
}
