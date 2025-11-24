'use client';

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const galleryImages = [
  { src: '/images/students-group-1.jpg', title: { en: 'Students Group Photo', bn: 'শিক্ষার্থীদের গ্রুপ ছবি' }, category: 'community' },
  { src: '/images/students-group-2.jpg', title: { en: 'Student Gathering', bn: 'শিক্ষার্থীদের সমাবেশ' }, category: 'community' },
  { src: '/images/students-group-3.jpg', title: { en: 'Group of Students', bn: 'শিক্ষার্থী দল' }, category: 'community' },
  { src: '/images/students-activity-1.jpg', title: { en: 'Student Activities', bn: 'সহপাঠ কার্যক্রম' }, category: 'events' },
  { src: '/images/students-activity-2.jpg', title: { en: 'Campus Activities', bn: 'ক্যাম্পাস কার্যক্রম' }, category: 'events' },
  { src: '/images/students-activity-3.jpg', title: { en: 'Student Engagement', bn: 'শিক্ষার্থীদের অংশগ্রহণ' }, category: 'events' },
  { src: '/images/students-learning-1.jpg', title: { en: 'Learning Session', bn: 'পাঠদান পর্ব' }, category: 'education' },
  { src: '/images/students-learning-2.jpg', title: { en: 'Educational Activities', bn: 'শিক্ষামূলক কার্যক্রম' }, category: 'education' },
  { src: '/images/campus-life-1.jpg', title: { en: 'Campus Life', bn: 'ক্যাম্পাস জীবন' }, category: 'campus' },
  { src: '/images/campus-life-2.jpg', title: { en: 'Daily Campus Life', bn: 'দৈনন্দিন ক্যাম্পাস জীবন' }, category: 'campus' },
  { src: '/images/community-event-1.jpg', title: { en: 'Community Event', bn: 'সম্প্রদায়িক অনুষ্ঠান' }, category: 'events' },
  { src: '/images/mosque-interior.jpg', title: { en: 'Beautiful Mosque Interior', bn: 'মসজিদের সুন্দর অভ্যন্তর' }, category: 'facilities' },
  { src: '/images/classroom-learning.jpg', title: { en: 'Students Learning', bn: 'শিক্ষার্থীদের পাঠ' }, category: 'education' },
  { src: '/images/community-gathering.jpg', title: { en: 'Community Gathering', bn: 'সম্প্রদায়িক সমাবেশ' }, category: 'events' },
  { src: '/images/students-with-teacher-1.jpg', title: { en: 'Students with Teacher', bn: 'শিক্ষকের সাথে শিক্ষার্থীরা' }, category: 'community' },
  { src: '/images/students-with-teacher-2.jpg', title: { en: 'Group Photo', bn: 'গ্রুপ ছবি' }, category: 'community' },
  { src: '/images/students-building.jpg', title: { en: 'Students at Building', bn: 'ভবনে শিক্ষার্থীরা' }, category: 'campus' },
  { src: '/images/students-outdoor.jpg', title: { en: 'Outdoor Activities', bn: 'বহিরাঙ্গন কার্যক্রম' }, category: 'campus' },
  { src: '/images/building-exterior.jpg', title: { en: 'Campus Building', bn: 'ক্যাম্পাস ভবন' }, category: 'facilities' },
];

const categories = [
  { key: 'all', label: { en: 'All', bn: 'সব' } },
  { key: 'facilities', label: { en: 'Facilities', bn: 'সুবিধাসমূহ' } },
  { key: 'education', label: { en: 'Education', bn: 'শিক্ষা' } },
  { key: 'events', label: { en: 'Events', bn: 'ইভেন্ট' } },
  { key: 'community', label: { en: 'Community', bn: 'সম্প্রদায়' } },
  { key: 'campus', label: { en: 'Campus', bn: 'ক্যাম্পাস' } },
];

const galleryContent = {
  en: {
    heroTitle: 'Our Gallery',
    heroSubtitle: 'معرض الصور - لحظات من حياتنا',
    heroParagraph: 'Capturing moments of learning, growth, and community at Jamia Islamia.',
    visitHeading: 'Want to Visit Us?',
    visitParagraph:
      "Come and see our facilities in person. We'd love to show you around and discuss how you can be part of our mission.",
    visitButton: 'Get in Touch',
  },
  bn: {
    heroTitle: 'আমাদের গ্যালারি',
    heroSubtitle: 'معرض الصور - لحظات من حياتنا',
    heroParagraph: 'জামিয়া ইসলামিয়ার শিক্ষা, বিকাশ ও সম্প্রদায় জীবনের মুহূর্তগুলো দেখুন।',
    visitHeading: 'আমাদের দেখতে চান?',
    visitParagraph: 'আমাদের ক্যাম্পাসে এসে সরাসরি দেখুন। আপনাকে স্বাগত ও আমাদের মিশনে অংশ নিতে আগ্রহী।',
    visitButton: 'যোগাযোগ করুন',
  },
};

export default function GalleryPage() {
  const { language } = useLanguage();
  const isBangla = language === 'bn';
  const content = galleryContent[language];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedCategory);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen]);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    setSelectedImageIndex((prev) => (prev + 1) % filteredImages.length);
  }, [filteredImages.length]);

  const prevImage = useCallback(() => {
    setSelectedImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  }, [filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, nextImage, prevImage, closeLightbox]);

  return (
    <div className="w-full overflow-x-hidden">
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-[#008e48] to-[#00361c] overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight ${isBangla ? 'bangla-font' : ''}`}>
              {content.heroTitle}
            </h1>
            <p className="text-3xl font-arabic text-emerald-100 mb-2 arabic-text">{content.heroSubtitle}</p>
            <p className={`text-xl text-emerald-50 leading-relaxed max-w-3xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {content.heroParagraph}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 bg-white sticky top-20 z-40 shadow-md">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.key
                    ? 'bg-gradient-to-r from-[#008e48] to-[#00592f] text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105'
                } ${isBangla ? 'bangla-font' : ''}`}
              >
                {category.label[language]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.title[language]}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-[#00592f] text-white text-xs font-semibold rounded-full">
                        {categories.find((cat) => cat.key === image.category)?.label[language]}
                      </span>
                      <ZoomIn className="w-6 h-6 text-white" />
                    </div>
                    <h3 className={`text-white font-semibold text-lg ${isBangla ? 'bangla-font' : ''}`}>
                      {image.title[language]}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <p className={`text-2xl text-slate-600 font-display ${isBangla ? 'bangla-font' : ''}`}>
                {language === 'bn' ? 'এই বিভাগে কোনও ছবি নেই' : 'No images found in this category'}
              </p>
            </div>
          )}
        </div>
      </section>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="relative w-full h-full max-w-7xl max-h-[90vh] mx-auto p-4 flex flex-col items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={filteredImages[selectedImageIndex].src}
                alt={filteredImages[selectedImageIndex].title[language]}
                fill
                className="object-contain"
              />
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass px-8 py-4 rounded-2xl max-w-2xl text-center">
              <h3 className={`text-white font-semibold text-xl mb-2 ${isBangla ? 'bangla-font' : ''}`}>
                {filteredImages[selectedImageIndex].title[language]}
              </h3>
              <span className="px-4 py-1 bg-[#00592f] text-white text-sm font-semibold rounded-full">
                {categories.find((cat) => cat.key === filteredImages[selectedImageIndex].category)?.label[language]}
              </span>
              <p className="text-white/70 text-sm mt-2">
                {selectedImageIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="w-full py-20 bg-gradient-to-br from-[#008e48] to-[#00361c] relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className={`text-4xl md:text-5xl font-display font-bold text-white ${isBangla ? 'bangla-font' : ''}`}>
              {content.visitHeading}
            </h2>
            <p className={`text-xl text-emerald-100 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
              {content.visitParagraph}
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-[#00592f] rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <span className={isBangla ? 'bangla-font' : ''}>{content.visitButton}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
