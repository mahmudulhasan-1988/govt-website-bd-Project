import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { fadeUp } from '../../lib/animations';
import { useLanguage } from '../../contexts/LanguageContext';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  fullName: z.string().min(2, 'Name must be at least 2 characters')
});

export function Newsletter() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <section className="py-20 md:py-28 bg-[#041210] relative overflow-hidden border-t border-emerald-500/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="glass-panel p-8 md:p-14 rounded-3xl md:rounded-[40px] border border-amber-500/30 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Background Decorative Seals */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-semibold uppercase tracking-wider mb-6">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>{t('sections.newsletter.badge')}</span>
          </div>

          <h3 className="text-3xl md:text-5xl font-serif-heading font-extrabold leading-tight" style={{ color: 'var(--text-heading)' }}>
            {t('sections.newsletter.title')}
          </h3>

          <p className="mt-4 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t('sections.newsletter.subtitle')}
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-8 p-6 rounded-2xl bg-emerald-900/60 border border-emerald-400/40 text-emerald-200 max-w-md mx-auto flex items-center justify-center gap-3"
            >
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div className="text-left text-sm font-medium">
                <span className="block font-bold text-white">{t('sections.newsletter.successMsg')}</span>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 max-w-xl mx-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="text-left">
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder={t('sections.newsletter.namePlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400 font-medium">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="text-left">
                  <input
                    type="email"
                    {...register('email')}
                    placeholder={t('sections.newsletter.emailPlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-white placeholder-emerald-200/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400 font-medium">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full font-bold"
                disabled={isSubmitting}
                icon={Send}
                iconPosition="right"
              >
                {t('sections.newsletter.subscribe')}
              </Button>

              <p className="text-[11px] text-emerald-200/50 mt-2">
                {t('sections.newsletter.secureMsg')}
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
