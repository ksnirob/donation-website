'use client';

import Link from 'next/link';
import { Facebook, Mail, MapPin, Phone, Heart, Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const footerContent = {
  en: {
    aboutTitle: 'Jamia Islamia',
    aboutSubtitle: 'Islamic Education',
    aboutDescription:
      'Dedicated to providing quality Islamic education and nurturing minds and souls with knowledge, faith, and moral values.',
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Info',
    supportTitle: 'Support Our Mission',
    supportText: 'Your generous donations help us provide quality education to students in need.',
    donateNow: 'Donate Now',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    built: 'Built with love for education.',
  },
  bn: {
    aboutTitle: 'জামিয়া ইসলামিয়া',
    aboutSubtitle: 'ইসলামী শিক্ষা প্রতিষ্ঠান',
    aboutDescription:
      'মানসম্মত ইসলামী শিক্ষা প্রদানে নিবেদিত এবং জ্ঞান, ঈমান ও নৈতিকতায় সমৃদ্ধ প্রজন্ম গড়ে তুলি।',
    quickLinks: 'দ্রুত লিংক',
    contactInfo: 'যোগাযোগের তথ্য',
    supportTitle: 'আমাদের মিশনে সহায়তা করুন',
    supportText: 'আপনার অনুদান অভাবী শিক্ষার্থীদের মানসম্মত শিক্ষা পেতে সহায়তা করে।',
    donateNow: 'অনুদান দিন',
    privacy: 'গোপনীয়তা নীতি',
    terms: 'সেবার শর্তাবলী',
    built: 'শিক্ষার প্রতি ভালোবাসা থেকে নির্মিত।',
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const t = footerContent[language];
  const isBangla = language === 'bn';

  return (
    <footer className="w-full bg-gradient-to-br from-[#012d17] via-[#00361c] to-[#001107] text-white">
      <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00b760] to-[#00592f] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">JI</span>
              </div>
              <div>
                <h3 className={`text-xl font-heading font-bold ${isBangla ? 'bangla-font' : ''}`}>{t.aboutTitle}</h3>
                <p className={`text-sm text-slate-200 font-medium ${isBangla ? 'bangla-font' : ''}`}>{t.aboutSubtitle}</p>
              </div>
            </div>
            <p className={`text-slate-200 text-sm leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
              {t.aboutDescription}
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-blue-700 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-blue-700 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-blue-700 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 font-heading ${isBangla ? 'bangla-font' : ''}`}>{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-300 hover:text-blue-300 transition-colors duration-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span className={isBangla ? 'bangla-font' : ''}>{language === 'bn' ? 'হোম' : 'Home'}</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-blue-300 transition-colors duration-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-slate-300 hover:text-blue-300 transition-colors duration-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span>Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-blue-300 transition-colors duration-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 font-heading ${isBangla ? 'bangla-font' : ''}`}>{t.contactInfo}</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-slate-300">
                <MapPin className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <span className={`text-sm ${isBangla ? 'bangla-font' : ''}`}>Notun Bazar, Companiganj, Noakhali</span>
              </li>
              <li className="flex flex-col space-y-2">
                <div className="flex items-center space-x-3 text-slate-300">
                  <Phone className="w-5 h-5 text-blue-300 flex-shrink-0" />
                  <a href="tel:+8801833497791" className="text-sm hover:text-blue-300 transition-colors">
                    +880 1833 497791
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-slate-300 ml-8">
                  <a href="tel:+8801711815942" className="text-sm hover:text-blue-300 transition-colors">
                    +880 1711 815942
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-slate-300">
                <Mail className="w-5 h-5 text-blue-300 flex-shrink-0" />
                <a href="mailto:jamiaislamia@gmail.com" className="text-sm hover:text-blue-300 transition-colors">
                  jamiaislamia@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 font-heading ${isBangla ? 'bangla-font' : ''}`}>{t.supportTitle}</h4>
            <p className={`text-slate-200 text-sm mb-4 ${isBangla ? 'bangla-font' : ''}`}>
              {t.supportText}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#00b760] to-[#008746] text-white rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-4 h-4" />
              <span className={isBangla ? 'bangla-font' : ''}>{t.donateNow}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className={`text-slate-300 text-sm text-center md:text-left ${isBangla ? 'bangla-font' : ''}`}>
              © {currentYear} Jamia Islamia. {t.built} Developed by{' '}
              <a 
                href="https://ksnirob.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors font-semibold"
              >
                Khaled Saifullah
              </a>
            </p>
            <div className="flex space-x-6 text-sm text-slate-300">
              <a href="#" className="hover:text-blue-300 transition-colors">{t.privacy}</a>
              <a href="#" className="hover:text-blue-300 transition-colors">{t.terms}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

