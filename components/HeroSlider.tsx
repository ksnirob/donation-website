'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Heart, BookOpen } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

type Slide = {
  image: string;
  link: string;
  icon: 'heart' | 'book';
  title: { en: string; bn: string };
  subtitle: { en: string; bn: string };
  description: { en: string; bn: string };
  cta: { en: string; bn: string };
};

const slides: Slide[] = [
  {
    image: '/images/students-group-1.jpg',
    link: '/about',
    icon: 'book',
    title: {
      en: 'Welcome to Jamia Islamia',
      bn: 'জামিয়া ইসলামিয়ায় আপনাকে স্বাগতম',
    },
    subtitle: {
      en: 'Nurturing Faith, Building Future',
      bn: 'ঈমান গড়ি, ভবিষ্যৎ নির্মাণ করি',
    },
    description: {
      en: 'Quality Islamic education with modern teaching methods.',
      bn: 'আধুনিক পদ্ধতিতে মানসম্মত ইসলামী শিক্ষা প্রদান করি।',
    },
    cta: {
      en: 'Explore More',
      bn: 'আরও জানুন',
    },
  },
  {
    image: '/images/students-learning-1.jpg',
    link: '/about',
    icon: 'book',
    title: {
      en: 'Excellence in Education',
      bn: 'শিক্ষায় উৎকর্ষতা',
    },
    subtitle: {
      en: '15+ Years of Dedication',
      bn: '১৫ বছরেরও বেশি সেবার অঙ্গীকার',
    },
    description: {
      en: 'Empowering students with knowledge and moral values.',
      bn: 'জ্ঞান ও নৈতিক মূল্যবোধে শিক্ষার্থীদের সমৃদ্ধ করি।',
    },
    cta: {
      en: 'Learn More',
      bn: 'বিস্তারিত জানুন',
    },
  },
  {
    image: '/images/community-event-1.jpg',
    link: '/contact',
    icon: 'heart',
    title: {
      en: 'Support Our Mission',
      bn: 'আমাদের মিশনে অংশ নিন',
    },
    subtitle: {
      en: 'Make a Difference Today',
      bn: 'আজই পরিবর্তনের অংশ হোন',
    },
    description: {
      en: 'Your donation helps provide quality education to deserving students.',
      bn: 'আপনার অনুদান মেধাবী ও অভাবী শিক্ষার্থীদের মানসম্মত শিক্ষা নিশ্চিত করে।',
    },
    cta: {
      en: 'Donate Now',
      bn: 'এখনই অনুদান দিন',
    },
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const changeSlide = (direction: 'next' | 'prev') => {
    setCurrentSlide((prev) => {
      if (direction === 'next') {
        return (prev + 1) % slides.length;
      }
      return (prev - 1 + slides.length) % slides.length;
    });
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative w-full h-[650px] md:h-[750px] overflow-hidden bg-gradient-to-br from-[#012812] via-[#01391c] to-[#001509]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-16 right-16 w-80 h-80 bg-emerald-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 left-16 w-80 h-80 bg-lime-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title[language]}
              fill
              className={`object-cover transition-transform duration-[8000ms] ${
                index === currentSlide ? 'scale-110' : 'scale-100'
              }`}
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-emerald-950/60 to-slate-900/60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
          </div>

          <div className="relative h-full flex items-center">
            <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <div
                  className={`inline-block mb-6 transition-all duration-700 delay-300 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                >
                  <span className="px-5 py-2.5 bg-gradient-to-r from-emerald-400/20 to-lime-400/20 backdrop-blur-md text-emerald-100 rounded-full text-sm font-bold tracking-wide">
                    ✨ {slide.subtitle[language]}
                  </span>
                </div>

                <h1
                  className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white mb-6 leading-tight transition-all duration-700 delay-500 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-white drop-shadow-2xl">
                    {slide.title[language]}
                  </span>
                </h1>

                <p
                  className={`text-lg md:text-xl text-emerald-100 mb-10 max-w-2xl leading-relaxed transition-all duration-700 delay-700 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                >
                  {slide.description[language]}
                </p>

                <div
                  className={`flex items-center space-x-4 transition-all duration-700 delay-900 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                >
                  <Link
                    href={slide.link}
                    className="group relative inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#00b760] to-[#008746] text-white rounded-xl font-bold shadow-2xl hover:shadow-emerald-500/50 overflow-hidden transition-all duration-300 hover:scale-105"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#00e27d] to-[#00a257] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center space-x-2">
                      {slide.icon === 'heart' ? <Heart className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                      <span>{slide.cta[language]}</span>
                    </span>
                  </Link>

                  {index === currentSlide && (
                    <div className="hidden md:flex items-center text-emerald-100 text-sm animate-bounce">
                      <span className="mr-2">{language === 'bn' ? 'আরও দেখতে নিচে স্ক্রল করুন' : 'Scroll to explore'}</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={() => changeSlide('prev')}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 hover:from-emerald-500/40 hover:to-emerald-700/40 backdrop-blur-md border border-emerald-300/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-emerald-500/50 z-10 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7 text-white group-hover:text-emerald-100 transition-colors" />
      </button>

      <button
        onClick={() => changeSlide('next')}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 hover:from-emerald-500/40 hover:to-emerald-700/40 backdrop-blur-md border border-emerald-300/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-emerald-500/50 z-10 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7 text-white group-hover:text-emerald-100 transition-colors" />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-full px-4 py-3 shadow-xl z-10">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125 shadow-lg shadow-emerald-400/50' : 'bg-white/40 hover:bg-white/70'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
