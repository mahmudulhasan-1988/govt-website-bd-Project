import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Lock, Image as ImageIcon, LogIn, UserPlus, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth, PRESET_AVATARS } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';

export function AuthModal() {
  const { authModalOpen, closeAuthModal, initialMode, loginUser, registerUser } = useAuth();
  const { lang } = useLanguage();
  const [mode, setMode] = useState(initialMode || 'login');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS[0].url);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [error, setError] = useState('');

  // Sync mode when modal opens
  React.useEffect(() => {
    if (authModalOpen) {
      setMode(initialMode || 'login');
      setError('');
    }
  }, [authModalOpen, initialMode]);

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(lang === 'bn' ? 'অনুগ্রহ করে ইমেইল এবং পাসওয়ার্ড প্রদান করুন' : 'Please provide email and password');
      return;
    }

    if (mode === 'register') {
      if (!name) {
        setError(lang === 'bn' ? 'অনুগ্রহ করে আপনার নাম প্রদান করুন' : 'Please enter your name');
        return;
      }
      const finalAvatar = customAvatarUrl.trim() || selectedAvatar;
      registerUser({ name, email, password, avatar: finalAvatar });
    } else {
      loginUser({ email, password });
    }
  };

  const isBn = lang === 'bn';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md bg-[#061917] glass-panel border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-5 right-5 p-2 rounded-xl bg-emerald-950/60 text-slate-300 hover:text-amber-400 border border-emerald-500/20 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif-heading font-bold text-white">
              {mode === 'login'
                ? (isBn ? 'লগইন করুন' : 'Sign In to Portal')
                : (isBn ? 'নতুন অ্যাকাউন্ট নিবন্ধন করুন' : 'Register New Account')}
            </h3>
            <p className="text-xs text-emerald-200/70 mt-1">
              {isBn
                ? 'সরকারি পর্যটন পোর্টালে আপনার সদস্যতা সুবিধা পান'
                : 'Access official travel perks, permits and custom trip planning'}
            </p>
          </div>

          {/* Switcher Tabs */}
          <div className="flex bg-emerald-950/80 p-1 rounded-xl border border-emerald-500/20 mb-6">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'login'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-emerald-200/70 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isBn ? 'লগইন' : 'Login'}</span>
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'register'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-emerald-200/70 hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{isBn ? 'নিবন্ধন (Register)' : 'Register'}</span>
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs text-center font-medium">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1">
                  {isBn ? 'আপনার পুরো নাম' : 'Full Name'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-emerald-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isBn ? 'উদাহরণ: মোঃ আরিফুল ইসলাম' : 'e.g. Ariful Islam'}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm placeholder-emerald-200/40 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                {isBn ? 'ইমেইল ঠিকানা' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-emerald-400 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isBn ? 'আপনার@ইমেইল.কম' : 'tourist@example.com'}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm placeholder-emerald-200/40 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-300 mb-1">
                {isBn ? 'পাসওয়ার্ড' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-emerald-400 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-sm placeholder-emerald-200/40 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Avatar Selector for Registration */}
            {mode === 'register' && (
              <div className="space-y-2 pt-2 border-t border-emerald-500/20">
                <label className="block text-xs font-semibold text-amber-300">
                  {isBn ? 'প্রোফাইল ছবি নির্বাচন করুন' : 'Select Profile Avatar'}
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {PRESET_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => { setSelectedAvatar(av.url); setCustomAvatarUrl(''); }}
                      className={`relative rounded-full overflow-hidden w-10 h-10 border-2 shrink-0 transition-transform ${
                        selectedAvatar === av.url && !customAvatarUrl
                          ? 'border-amber-400 scale-110 shadow-lg shadow-amber-500/30'
                          : 'border-emerald-500/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                      {selectedAvatar === av.url && !customAvatarUrl && (
                        <div className="absolute inset-0 bg-amber-500/30 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="relative pt-1">
                  <ImageIcon className="w-3.5 h-3.5 text-emerald-400 absolute left-3 top-3.5" />
                  <input
                    type="url"
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    placeholder={isBn ? 'অথবা নিজের ছবির ইমেজ URL দিন…' : 'Or paste custom image URL…'}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white text-xs placeholder-emerald-200/40 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            )}

            <div className="pt-3">
              <Button type="submit" variant="primary" size="lg" className="w-full font-bold">
                {mode === 'login'
                  ? (isBn ? 'প্রবেশ করুন (Login)' : 'Sign In Now')
                  : (isBn ? 'অ্যাকাউন্ট তৈরি করুন (Register)' : 'Complete Registration')}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
