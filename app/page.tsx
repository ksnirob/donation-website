'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Users, Heart, Award, GraduationCap, Building, Sparkles, ArrowRight } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/context/LanguageContext';

const features = [
  {
    icon: BookOpen,
    title: { en: 'Quality Education', bn: 'মানসম্মত শিক্ষা' },
    description: {
      en: 'Comprehensive Islamic curriculum with modern teaching methods.',
      bn: 'আধুনিক পদ্ধতিতে সমৃদ্ধ পূর্ণাঙ্গ ইসলামী পাঠ্যক্রম।',
    },
    color: 'from-[#00c471] to-[#008e48]',
  },
  {
    icon: Users,
    title: { en: 'Experienced Teachers', bn: 'অভিজ্ঞ শিক্ষকবৃন্দ' },
    description: {
      en: 'Dedicated scholars committed to student success.',
      bn: 'শিক্ষার্থীদের সাফল্যে নিবেদিত যোগ্য আলেমগণ।',
    },
    color: 'from-[#00a257] to-[#006c37]',
  },
  {
    icon: GraduationCap,
    title: { en: 'Holistic Development', bn: 'সমগ্রিক বিকাশ' },
    description: {
      en: 'Focus on spiritual, moral, and academic growth.',
      bn: 'আত্মিক, নৈতিক ও একাডেমিক উন্নয়নে গুরুত্ব।',
    },
    color: 'from-[#32d399] to-[#14b089]',
  },
  {
    icon: Building,
    title: { en: 'Modern Facilities', bn: 'আধুনিক সুবিধা' },
    description: {
      en: 'Well-equipped classrooms and inspiring learning spaces.',
      bn: 'সুসজ্জিত শ্রেণিকক্ষ ও অনুপ্রেরণাদায়ক শিক্ষার পরিবেশ।',
    },
    color: 'from-[#00e27d] to-[#00a257]',
  },
];

const stats = [
  { number: '500+', label: { en: 'Students Enrolled', bn: 'ভর্তি শিক্ষার্থী' }, icon: Users },
  { number: '30+', label: { en: 'Qualified Teachers', bn: 'যোগ্য শিক্ষক' }, icon: Award },
  { number: '15+', label: { en: 'Years of Excellence', bn: 'উৎকর্ষের বছর' }, icon: Sparkles },
  { number: '95%', label: { en: 'Success Rate', bn: 'সাফল্যের হার' }, icon: GraduationCap },
];

const galleryCards = [
  {
    image: '/images/classroom-learning.jpg',
    title: { en: 'Learning Sessions', bn: 'শিক্ষণ পর্ব' },
  },
  {
    image: '/images/students-with-teacher-1.jpg',
    title: { en: 'Community Events', bn: 'সম্প্রদায়িক আয়োজন' },
  },
  {
    image: '/images/students-outdoor.jpg',
    title: { en: 'Student Life', bn: 'শিক্ষার্থীদের জীবন' },
  },
];

const homeContent = {
  en: {
    aboutTitle: 'About',
    aboutHighlight: 'Jamia Islamia',
    aboutParagraph:
      'Nurturing faith and building futures through quality Islamic education. We empower the next generation with knowledge, wisdom, and moral values rooted in Islamic teachings.',
    featuresIntro:
      'We provide a comprehensive education that combines traditional Islamic teachings with modern pedagogical approaches.',
    galleryHeading: 'Our',
    galleryHighlight: 'Campus Life',
    galleryIntro: 'Take a glimpse into the vibrant life at Jamia Islamia.',
    ctaTitle: 'Support Our Mission',
    ctaParagraph:
      'Your generous donations help us provide quality education to deserving students and maintain our facilities. Every contribution makes a lasting difference.',
    donateCta: 'Make a Donation',
    learnCta: 'Learn About Us',
    galleryButton: 'View Full Gallery',
  },
  bn: {
    aboutTitle: 'আমাদের সম্পর্কে',
    aboutHighlight: 'জামিয়া ইসলামিয়া',
    aboutParagraph:
      'মানসম্মত ইসলামী শিক্ষার মাধ্যমে ঈমান গড়ে তুলি এবং ভবিষ্যৎ নির্মাণ করি। জ্ঞান, প্রজ্ঞা ও ইসলামী নৈতিকতার সমন্বয়ে নতুন প্রজন্মকে শক্তিশালী করি।',
    featuresIntro:
      'আমরা ঐতিহ্যবাহী ইসলামী শিক্ষা ও আধুনিক শিক্ষণ পদ্ধতির সমন্বিত পাঠদান করে থাকি।',
    galleryHeading: 'আমাদের',
    galleryHighlight: 'ক্যাম্পাস জীবন',
    galleryIntro: 'জামিয়া ইসলামিয়ার প্রাণবন্ত মুহূর্তগুলোর এক ঝলক দেখুন।',
    ctaTitle: 'আমাদের মিশনে অংশ নিন',
    ctaParagraph:
      'আপনার অনুদান গরিব-অসহায় শিক্ষার্থীদের মানসম্মত শিক্ষা ও প্রতিষ্ঠানের উন্নয়নে সহায়ক হয়। প্রতিটি অবদান আমাদের ভবিষ্যৎকে গড়ে তোলে।',
    donateCta: 'অনুদান দিন',
    learnCta: 'আমাদের সম্পর্কে জানুন',
    galleryButton: 'সম্পূর্ণ গ্যালারি দেখুন',
  },
};

export default function Home() {
  useScrollAnimation();
  const { language } = useLanguage();
  const t = homeContent[language];
  const isBangla = language === 'bn';

  return (
    <div className="w-full overflow-x-hidden">
      <HeroSlider />

      <section className="relative py-20 pb-16 w-full bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center scroll-animate">
            <h2 className={`text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6 ${isBangla ? 'bangla-font' : ''}`}>
              {t.aboutTitle}{' '}
              <span className="gradient-text">{t.aboutHighlight}</span>
            </h2>
            <p className="text-2xl md:text-3xl font-arabic text-blue-900 mb-6 arabic-text">
              جامعة إسلامية - نور العلم والإيمان
            </p>
            <p className={`text-lg text-slate-600 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
              {t.aboutParagraph}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-gradient-to-br from-[#00592f] to-[#002718] relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.number}
                className="text-center hover:scale-110 transition-transform duration-300 scroll-animate"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-heading">{stat.number}</h3>
                <p className={`text-emerald-100 font-medium ${isBangla ? 'bangla-font' : ''}`}>{stat.label[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-4 ${isBangla ? 'bangla-font' : ''}`}>
              {language === 'bn' ? 'কেন বেছে নেবেন' : 'Why Choose'}{' '}
              <span className="gradient-text">{language === 'bn' ? 'জামিয়া ইসলামিয়া' : 'Jamia Islamia'}</span>?
            </h2>
            <p className={`text-lg text-slate-600 max-w-2xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {t.featuresIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title.en}
                className="group glass p-8 rounded-2xl hover-lift cursor-pointer scroll-animate"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-slate-900 mb-3 font-heading ${isBangla ? 'bangla-font' : ''}`}>
                  {feature.title[language]}
                </h3>
                <p className={`text-slate-600 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
                  {feature.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-4 ${isBangla ? 'bangla-font' : ''}`}>
              {t.galleryHeading}{' '}
              <span className="gradient-text">{t.galleryHighlight}</span>
            </h2>
            <p className={`text-lg text-slate-600 max-w-2xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {t.galleryIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {galleryCards.map((card, idx) => (
              <div
                key={card.image}
                className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift group scroll-animate"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <Image
                  src={card.image}
                  alt={card.title.en}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                  <p className={`text-white font-semibold text-xl p-6 ${isBangla ? 'bangla-font' : ''}`}>
                    {card.title[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#008e48] to-[#00592f] text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate"
            >
              <span className={isBangla ? 'bangla-font' : ''}>{t.galleryButton}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-gradient-to-br from-[#008e48] to-[#00361c] relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className={`text-4xl md:text-5xl font-heading font-bold text-white ${isBangla ? 'bangla-font' : ''}`}>
              {t.ctaTitle}
            </h2>
            <p className={`text-xl text-emerald-100 leading-relaxed max-w-2xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {t.ctaParagraph}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-white text-[#00592f] rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5" />
                <span className={isBangla ? 'bangla-font' : ''}>{t.donateCta}</span>
              </Link>
              <Link
                href="/about"
                className="group px-8 py-4 bg-white/10 backdrop-blur-lg text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span className={isBangla ? 'bangla-font' : ''}>{t.learnCta}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
