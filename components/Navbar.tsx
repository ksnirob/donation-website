'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

const navLinks = [
  { key: 'home', label: { en: 'Home', bn: 'হোম' }, path: '/' },
  { key: 'about', label: { en: 'About Us', bn: 'আমাদের সম্পর্কে' }, path: '/about' },
  { key: 'gallery', label: { en: 'Gallery', bn: 'গ্যালারী' }, path: '/gallery' },
  { key: 'contact', label: { en: 'Contact', bn: 'যোগাযোগ' }, path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-4'
          : 'bg-white shadow-md py-4'
      }`}
    >
      <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden">
              <Image
                src="/images/logo.png"
                alt="Jamia Islamia Logo"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[0.9rem] md:text-xl font-heading font-bold text-slate-900">
                {language === 'bn' ? 'জামিয়া ইসলামিয়া মাদ্রাসা' : 'Jamia Islamia Madrasha'}
              </span>
              <span className="text-xs text-slate-600 font-medium">
                {language === 'bn' ? 'ইসলামী শিক্ষা কেন্দ্র' : 'Islamic Education Center'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative px-4 py-2 font-bold text-[15px] transition-all duration-300 group ${
                    pathname === link.path
                      ? 'text-[#00592f]'
                      : 'text-slate-700 hover:text-[#008e48]'
                  }`}
                >
                  {link.label[language]}
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-[#008e48] to-[#00592f] rounded-full transform origin-left transition-transform duration-300 ${
                      pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  ></span>
                </Link>
              ))}
            </div>
            <div className="flex items-center space-x-3">
              <div className="inline-flex items-center bg-white border border-[#d6f5e3] rounded-full p-1">
                {(['en', 'bn'] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => setLanguage(option)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                      language === option
                        ? 'bg-gradient-to-r from-[#008e48] to-[#00592f] text-white shadow'
                        : 'text-slate-700 hover:text-[#008e48]'
                    }`}
                  >
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 bg-gradient-to-r from-[#008e48] to-[#00592f] text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <Heart className="w-4 h-4" />
              <span>{language === 'bn' ? 'আমাদের সহায়তা করুন' : 'Support Us'}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-xl p-4 animate-slide-down space-y-4">
            <div className="inline-flex items-center bg-white/80 border border-[#d6f5e3] rounded-full p-1 w-full justify-center">
              {(['en', 'bn'] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setLanguage(option)}
                  className={`px-4 py-1 text-sm font-semibold rounded-full transition-all ${
                    language === option
                      ? 'bg-gradient-to-r from-[#008e48] to-[#00592f] text-white shadow'
                      : 'text-slate-700 hover:text-[#008e48]'
                  }`}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    pathname === link.path
                      ? 'bg-gradient-to-r from-[#008e48] to-[#00592f] text-white shadow-lg'
                      : 'text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {link.label[language]}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 bg-gradient-to-r from-[#008e48] to-[#00592f] text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Heart className="w-4 h-4" />
                <span>{language === 'bn' ? 'আমাদের সহায়তা করুন' : 'Support Us'}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

