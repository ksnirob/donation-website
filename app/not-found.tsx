import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-teal-50 px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* 404 Number */}
        <div className="relative">
          <h1 className="text-[150px] md:text-[200px] font-display font-bold text-slate-200 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="w-20 h-20 text-teal-600" />
          </div>
        </div>

        {/* Error Message */}
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800">
            Page Not Found
          </h2>
          <p className="text-lg text-slate-600 max-w-lg mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. 
            Let&apos;s get you back on track.
          </p>
        </div>

        {/* Action Button */}
        <Link
          href="/"
          className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <Home className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

        {/* Quick Links */}
        <div className="pt-8">
          <p className="text-sm text-slate-500 mb-4">Or try these pages:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/about" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">
              About Us
            </Link>
            <Link href="/gallery" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">
              Gallery
            </Link>
            <Link href="/contact" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

