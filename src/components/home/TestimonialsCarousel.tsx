'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TestimonialsCarouselProps {
  locale: string;
}

interface Testimonial {
  id: string;
  author: { fr: string; en: string; ar: string };
  role: { fr: string; en: string; ar: string };
  content: { fr: string; en: string; ar: string };
  rating: number;
  avatar?: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    author: { fr: 'Marie D.', en: 'Marie D.', ar: 'ماري د.' },
    role: { fr: 'Retraite Hiver 2024', en: 'Winter Retreat 2024', ar: 'خلوة شتاء ٢٠٢٤' },
    content: {
      fr: 'Une expérience transformatrice. Le cadre est magique, l\'accueil chaleureux et les pratiques guidées par Nadia m\'ont permis de me reconnecter à moi-même en profondeur. Je repars le cœur léger et l\'esprit clair.',
      en: 'A transformative experience. The setting is magical, the welcome warm, and the practices guided by Nadia allowed me to reconnect with myself deeply. I leave with a light heart and clear mind.',
      ar: 'تحويلية. المكان سحري، الاستقبال دافئ والممارسات التي وجهتها نادية سمحت لي بالعودة إلى ذاتي بعمق. أغادر بقلب خفيف وعقل صافٍ.',
    },
    rating: 5,
  },
  {
    id: '2',
    author: { fr: 'Sophie L.', en: 'Sophie L.', ar: 'صوفي ل.' },
    role: { fr: 'Retraite Printemps 2024', en: 'Spring Retreat 2024', ar: 'خلوة ربيع ٢٠٢٤' },
    content: {
      fr: 'Le hammam traditionnel est un moment unique, la cuisine est délicieuse et saine, et les chambres sont d\'un confort absolu. Chaque détail est pensé pour le bien-être. Une bulle de douceur hors du temps.',
      en: 'The traditional hammam is a unique moment, the cuisine is delicious and healthy, and the rooms offer absolute comfort. Every detail is designed for well-being. A bubble of softness outside of time.',
      ar: 'الحمام التقليدي لحظة فريدة، الطعام لذيذ وصحي، والغرف مريحة للغاية. كل تفصيل مصمم للرفاهية. فقاعة نعومة خارج الزمن.',
    },
    rating: 5,
  },
  {
    id: '3',
    author: { fr: 'Amélie R.', en: 'Amélie R.', ar: 'أميلي ر.' },
    role: { fr: 'Séjour Privé 2024', en: 'Private Stay 2024', ar: 'إقامة خاصة ٢٠٢٤' },
    content: {
      fr: 'Nous avons privatisé la villa pour un anniversaire entre amies. L\'équipe a tout organisé à la perfection. Vue imprenable sur l\'Atlas, piscine chauffée, cuisine sur mesure... Un souvenir inoubliable partagé.',
      en: 'We privatized the villa for a birthday with friends. The team organized everything perfectly. Breathtaking Atlas view, heated pool, custom cuisine... An unforgettable shared memory.',
      ar: 'خصّصنا الفيلا لعيد ميلاد بين صديقات. الفريق نظم كل شيء بإتقان. إطلالة خلابة على الأطلس، مسبح مدفأ، طعام مخصص... ذكرى لا تُنسى.',
    },
    rating: 5,
  },
];

export function TestimonialsCarousel({ locale }: TestimonialsCarouselProps) {
  const t = useTranslations('home.testimonials');
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentLocale = locale as 'fr' | 'en' | 'ar';

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  }, []);

  const testimonial = testimonials[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="testimonials-title">
      <div className="container-main">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 id="testimonials-title" className="heading-h2 mb-4">
            {t('title')}
          </h2>
          <p className="text-lead text-sahara-600">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="relative"
            >
              <div className="card-base p-8 lg:p-12 relative">
                <Quote className="absolute top-8 left-8 w-16 h-16 text-terracotta-200" aria-hidden="true" />

                <div className="flex gap-1 mb-6" aria-label={`${testimonial.rating} sur 5 étoiles`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating ? 'fill-terracotta-400 text-terracotta-400' : 'text-sahara-200'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="relative z-10">
                  <p className="text-body-lg lg:text-heading-sm text-sahara-700 leading-relaxed mb-8 italic font-display">
                    {testimonial.content[currentLocale]}
                  </p>
                </blockquote>

                <div className="flex items-center gap-4 pt-6 border-t border-sahara-100">
                  <div className="w-12 h-12 rounded-full bg-terracotta-100 flex items-center justify-center text-terracotta-600 font-display text-xl">
                    {testimonial.author[currentLocale].charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sahara-900">{testimonial.author[currentLocale]}</p>
                    <p className="text-body-sm text-sahara-500">{testimonial.role[currentLocale]}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full bg-sahara-100 flex items-center justify-center text-sahara-600 hover:bg-terracotta-50 hover:text-terracotta-600 transition-all duration-200"
              aria-label={t('prevTestimonial')}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label={t('testimonialNavigation')}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? 'bg-terracotta-600 w-10'
                      : 'bg-sahara-300 hover:bg-sahara-400'
                  }`}
                  role="tab"
                  aria-selected={i === currentIndex}
                  aria-label={`${t('testimonial')} ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-sahara-100 flex items-center justify-center text-sahara-600 hover:bg-terracotta-50 hover:text-terracotta-600 transition-all duration-200"
              aria-label={t('nextTestimonial')}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}