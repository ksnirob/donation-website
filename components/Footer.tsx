'use client';

import Link from 'next/link';
import { Facebook, Mail, MapPin, Phone, Heart, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white">
      <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">JI</span>
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold">Jamia Islamia</h3>
                <p className="text-sm text-slate-400 font-medium">Islamic Education</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Dedicated to providing quality Islamic education and nurturing the minds and souls of our students with knowledge, faith, and moral values.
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
            <h4 className="text-lg font-semibold mb-4 font-heading">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-300 hover:text-blue-300 transition-colors duration-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                  <span>Home</span>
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
            <h4 className="text-lg font-semibold mb-4 font-heading">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-slate-300">
                <MapPin className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Notun Bazar, Companiganj, Noakhali</span>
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
            <h4 className="text-lg font-semibold mb-4 font-heading">Support Our Mission</h4>
            <p className="text-slate-300 text-sm mb-4">
              Your generous donations help us provide quality education to students in need.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-4 h-4" />
              <span>Donate Now</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} Jamia Islamia. All rights reserved. Built with{' '}
              <Heart className="inline w-4 h-4 text-red-500" /> for education. Developed by{' '}
              <a 
                href="https://ksnirob.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors font-semibold"
              >
                Khaled Saifullah
              </a>
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-blue-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

