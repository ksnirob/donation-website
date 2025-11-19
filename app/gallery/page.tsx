'use client';

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: '/images/students-group-1.jpg',
    title: 'Students Group Photo',
    category: 'Community',
  },
  {
    src: '/images/students-group-2.jpg',
    title: 'Student Gathering',
    category: 'Community',
  },
  {
    src: '/images/students-group-3.jpg',
    title: 'Group of Students',
    category: 'Community',
  },
  {
    src: '/images/students-activity-1.jpg',
    title: 'Student Activities',
    category: 'Events',
  },
  {
    src: '/images/students-activity-2.jpg',
    title: 'Campus Activities',
    category: 'Events',
  },
  {
    src: '/images/students-activity-3.jpg',
    title: 'Student Engagement',
    category: 'Events',
  },
  {
    src: '/images/students-learning-1.jpg',
    title: 'Learning Session',
    category: 'Education',
  },
  {
    src: '/images/students-learning-2.jpg',
    title: 'Educational Activities',
    category: 'Education',
  },
  {
    src: '/images/campus-life-1.jpg',
    title: 'Campus Life',
    category: 'Campus',
  },
  {
    src: '/images/campus-life-2.jpg',
    title: 'Daily Campus Life',
    category: 'Campus',
  },
  {
    src: '/images/community-event-1.jpg',
    title: 'Community Event',
    category: 'Events',
  },
  {
    src: '/images/mosque-interior.jpg',
    title: 'Beautiful Mosque Interior',
    category: 'Facilities',
  },
  {
    src: '/images/classroom-learning.jpg',
    title: 'Students Learning',
    category: 'Education',
  },
  {
    src: '/images/community-gathering.jpg',
    title: 'Community Gathering',
    category: 'Events',
  },
  {
    src: '/images/students-with-teacher-1.jpg',
    title: 'Students with Teacher',
    category: 'Community',
  },
  {
    src: '/images/students-with-teacher-2.jpg',
    title: 'Group Photo',
    category: 'Community',
  },
  {
    src: '/images/students-building.jpg',
    title: 'Students at Building',
    category: 'Campus',
  },
  {
    src: '/images/students-outdoor.jpg',
    title: 'Outdoor Activities',
    category: 'Campus',
  },
  {
    src: '/images/building-exterior.jpg',
    title: 'Campus Building',
    category: 'Facilities',
  },
];

const categories = ['All', 'Facilities', 'Education', 'Events', 'Community', 'Campus'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);


  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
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
      {/* Hero Section */}
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-blue-900 to-blue-950 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
              Our <span className="text-blue-200">Gallery</span>
            </h1>
            <p className="text-3xl font-arabic text-blue-100 mb-2 arabic-text">
              معرض الصور - لحظات من حياتنا
            </p>
            <p className="text-xl text-blue-50 leading-relaxed max-w-3xl mx-auto">
              Capturing moments of learning, growth, and community at Jamia Islamia
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="w-full py-12 bg-white sticky top-20 z-40 shadow-md">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-900 to-blue-950 text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-blue-800 text-white text-xs font-semibold rounded-full">
                        {image.category}
                      </span>
                      <ZoomIn className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-lg">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-slate-600 font-display">
                No images found in this category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Previous Button */}
          <button
            onClick={prevImage}
            className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image Container */}
          <div className="relative w-full h-full max-w-7xl max-h-[90vh] mx-auto p-4 flex flex-col items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={filteredImages[selectedImageIndex].src}
                alt={filteredImages[selectedImageIndex].title}
                fill
                className="object-contain"
              />
            </div>
            
            {/* Image Info */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass px-8 py-4 rounded-2xl max-w-2xl text-center">
              <h3 className="text-white font-semibold text-xl mb-2">
                {filteredImages[selectedImageIndex].title}
              </h3>
              <span className="px-4 py-1 bg-blue-800 text-white text-sm font-semibold rounded-full">
                {filteredImages[selectedImageIndex].category}
              </span>
              <p className="text-white/70 text-sm mt-2">
                {selectedImageIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="w-full py-20 bg-gradient-to-br from-blue-900 to-blue-950 relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              Want to Visit Us?
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Come and see our facilities in person. We&apos;d love to show you around 
              and discuss how you can be part of our mission.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

