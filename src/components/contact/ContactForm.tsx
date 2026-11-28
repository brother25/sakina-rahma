'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';

const contactSchema = z.object({
  firstName: z.string().min(2, { message: 'Prénom requis' }),
  lastName: z.string().min(2, { message: 'Nom requis' }),
  email: z.string().email({ message: 'Email invalide' }),
  phone: z.string().optional(),
  subject: z.string().min(1, { message: 'Sujet requis' }),
  message: z.string().min(10, { message: 'Message trop court (min 10 caractères)' }),
  privacy: z.boolean().refine((val) => val === true, { message: 'Vous devez accepter la politique de confidentialité' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm({ locale }: { locale: string }) {
  const t = useTranslations('contact.form');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      reset();
    } catch {
      setSubmitStatus('error');
    }
  };

  const subjects = [
    { value: 'retreat', label: t('subjects.retreat') },
    { value: 'private', label: t('subjects.private') },
    { value: 'villa', label: t('subjects.villa') },
    { value: 'virtual-tour', label: t('subjects.virtualTour') },
    { value: 'other', label: t('subjects.other') },
  ];

  return (
    <div className="card-elevated p-6 lg:p-8">
      <h2 className="heading-h3 mb-6">{t('title')}</h2>

      <AnimatePresence mode="wait">
        {submitStatus === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-oasis-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-oasis-600" />
            </div>
            <h3 className="heading-h4 mb-2">{t('success.title')}</h3>
            <p className="text-body text-sahara-600 mb-6">{t('success.message')}</p>
            <button
              onClick={() => setSubmitStatus('idle')}
              className="btn-secondary"
            >
              {t('success.newMessage')}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="firstName" className="label-base">
                  {t('fields.firstName')} <span className="text-terracotta-600">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  {...register('firstName')}
                  className="input-base"
                  placeholder={t('placeholders.firstName')}
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="mt-1.5 text-body-sm text-terracotta-600" role="alert">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="label-base">
                  {t('fields.lastName')} <span className="text-terracotta-600">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  {...register('lastName')}
                  className="input-base"
                  placeholder={t('placeholders.lastName')}
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="mt-1.5 text-body-sm text-terracotta-600" role="alert">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="label-base">
                {t('fields.email')} <span className="text-terracotta-600">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sahara-400" aria-hidden="true" />
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="input-base pl-11"
                  placeholder={t('placeholders.email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-body-sm text-terracotta-600" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="label-base">
                {t('fields.phone')}
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sahara-400" aria-hidden="true" />
                <input
                  id="phone"
                  type="tel"
                  {...register('phone')}
                  className="input-base pl-11"
                  placeholder={t('placeholders.phone')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="label-base">
                {t('fields.subject')} <span className="text-terracotta-600">*</span>
              </label>
              <select
                id="subject"
                {...register('subject')}
                className="input-base appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-right-4 bg-center"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              >
                <option value="">{t('placeholders.subject')}</option>
                {subjects.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p id="subject-error" className="mt-1.5 text-body-sm text-terracotta-600" role="alert">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="label-base">
                {t('fields.message')} <span className="text-terracotta-600">*</span>
              </label>
              <textarea
                id="message"
                {...register('message')}
                rows={5}
                className="input-base resize-y min-h-[120px]"
                placeholder={t('placeholders.message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-body-sm text-terracotta-600" role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="privacy"
                {...register('privacy')}
                className="mt-1 w-4 h-4 rounded border-sahara-300 text-terracotta-600 focus:ring-terracotta-500"
                aria-invalid={!!errors.privacy}
                aria-describedby={errors.privacy ? 'privacy-error' : undefined}
              />
              <label htmlFor="privacy" className="text-body-sm text-sahara-700 cursor-pointer">
                {t('fields.privacy.1')}
                <a href={`/${locale}/politique-confidentialite`} className="text-terracotta-600 underline hover:text-terracotta-700">
                  {t('fields.privacy.2')}
                </a>
                {t('fields.privacy.3')}
              </label>
            </div>
            {errors.privacy && (
              <p id="privacy-error" className="text-body-sm text-terracotta-600" role="alert">
                {errors.privacy.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full lg:w-auto group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t('submitting')}
                  </>
                ) : (
                  <>
                    {t('submit')}
                    <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}