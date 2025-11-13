'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Heart, BookOpen } from 'lucide-react';

const slides = [
  {
    image: '/images/mosque-interior.jpg',
    title: 'Welcome to Jamia Islamia',
    subtitle: 'Nurturing Faith, Building Future',
    description: 'Quality Islamic education with modern teaching methods',
    cta: 'Explore More',
    link: '/about',
  },
  {
    image: '/images/classroom-learning.jpg',
    title: 'Excellence in Education',
    subtitle: '15+ Years of Dedication',
    description: 'Empowering students with knowledge and moral values',
    cta: 'Learn More',
    link: '/about',
  },
  {
    image: '/images/students-with-teacher-1.jpg',
    title: 'Support Our Mission',
    subtitle: 'Make a Difference Today',
    description: 'Your donation helps provide quality education to deserving students',
    cta: 'Donate Now',
    link: '/contact',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative w-full h-[650px] md:h-[750px] overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105'
          }`}
        >
          {/* Background Image with Parallax Effect */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className={`object-cover transition-transform duration-[8000ms] ${
                index === currentSlide ? 'scale-110' : 'scale-100'
              }`}
              priority={index === 0}
            />
            {/* Enhanced Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-blue-950/80 to-slate-900/60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                {/* Decorative Line */}
                <div
                  className={`w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mb-6 transition-all duration-700 delay-100 ${
                    index === currentSlide
                      ? 'translate-x-0 opacity-100'
                      : '-translate-x-10 opacity-0'
                  }`}
                ></div>

                {/* Subtitle */}
                <div
                  className={`inline-block mb-6 transition-all duration-700 delay-300 ${
                    index === currentSlide
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                >
                  <span className="px-5 py-2.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md text-blue-200 rounded-full text-sm font-bold tracking-wide shadow-lg">
                    ✨ {slide.subtitle}
                  </span>
                </div>

                {/* Title */}
                <h1
                  className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white mb-6 leading-tight transition-all duration-700 delay-500 ${
                    index === currentSlide
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-2xl">
                    {slide.title}
                  </span>
                </h1>

                {/* Description */}
                <p
                  className={`text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed transition-all duration-700 delay-700 ${
                    index === currentSlide
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                >
                  {slide.description}
                </p>

                {/* CTA Button */}
                <div
                  className={`flex items-center space-x-4 transition-all duration-700 delay-900 ${
                    index === currentSlide
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                >
                  <Link
                    href={slide.link}
                    className="group relative inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-bold shadow-2xl hover:shadow-blue-600/50 overflow-hidden transition-all duration-300 hover:scale-105"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center space-x-2">
                      {slide.cta === 'Donate Now' ? (
                        <Heart className="w-5 h-5" />
                      ) : (
                        <BookOpen className="w-5 h-5" />
                      )}
                      <span>{slide.cta}</span>
                    </span>
                  </Link>
                  
                  {/* Scroll Indicator */}
                  {index === currentSlide && (
                    <div className="hidden md:flex items-center text-slate-400 text-sm animate-bounce">
                      <span className="mr-2">Scroll to explore</span>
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

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-blue-600/20 to-blue-800/20 hover:from-blue-600/40 hover:to-blue-800/40 backdrop-blur-md border border-blue-400/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/50 z-10 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7 text-white group-hover:text-blue-200 transition-colors" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-blue-600/20 to-blue-800/20 hover:from-blue-600/40 hover:to-blue-800/40 backdrop-blur-md border border-blue-400/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/50 z-10 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7 text-white group-hover:text-blue-200 transition-colors" />
      </button>

      {/* Enhanced Dots Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-full px-4 py-3 shadow-xl z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative transition-all duration-300 rounded-full group ${
              index === currentSlide
                ? 'w-10 h-3'
                : 'w-3 h-3 hover:w-5'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50'
                : 'bg-white/40 group-hover:bg-white/70'
            }`}></div>
          </button>
        ))}
      </div>

      {/* Animated Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-900/50 via-blue-950/50 to-slate-900/50 backdrop-blur-sm z-10">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 shadow-lg shadow-blue-500/50 transition-all duration-300 ease-linear relative overflow-hidden"
          style={{
            width: isAutoPlaying ? '100%' : '0%',
            transition: isAutoPlaying ? 'width 5s linear' : 'none',
          }}
        >
          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}

