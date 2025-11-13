'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Users, Heart, Award, GraduationCap, Building, Sparkles, ArrowRight } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    icon: BookOpen,
    title: 'Quality Education',
    description: 'Comprehensive Islamic curriculum with modern teaching methods',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Experienced Teachers',
    description: 'Dedicated scholars committed to student success',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: GraduationCap,
    title: 'Holistic Development',
    description: 'Focus on spiritual, moral, and academic growth',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Building,
    title: 'Modern Facilities',
    description: 'Well-equipped classrooms and learning environment',
    color: 'from-orange-500 to-red-500',
  },
];

const stats = [
  { number: '500+', label: 'Students Enrolled', icon: Users },
  { number: '30+', label: 'Qualified Teachers', icon: Award },
  { number: '15+', label: 'Years of Excellence', icon: Sparkles },
  { number: '95%', label: 'Success Rate', icon: GraduationCap },
];

export default function Home() {
  useScrollAnimation();

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Welcome Section */}
      <section className="relative py-20 pb-16 w-full bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center scroll-animate">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
              About <span className="gradient-text">Jamia Islamia</span>
            </h2>
            <p className="text-2xl md:text-3xl font-arabic text-blue-900 mb-6 arabic-text">
              جامعة إسلامية - نور العلم والإيمان
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Nurturing faith and building futures through quality Islamic education. 
              We are committed to empowering the next generation with knowledge, 
              wisdom, and strong moral values rooted in Islamic teachings.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16 bg-gradient-to-br from-blue-900 to-blue-950 relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
             {stats.map((stat, index) => (
               <div
                 key={index}
                 className="text-center hover:scale-110 transition-transform duration-300 scroll-animate"
                 style={{ transitionDelay: `${index * 100}ms` }}
               >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-heading">
                  {stat.number}
                </h3>
                 <p className="text-blue-200 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-4">
              Why Choose <span className="gradient-text">Jamia Islamia</span>?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We provide a comprehensive education that combines traditional Islamic teachings 
              with modern pedagogical approaches.
            </p>
          </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {features.map((feature, index) => (
               <div
                 key={index}
                 className="group glass p-8 rounded-2xl hover-lift cursor-pointer scroll-animate"
                 style={{ transitionDelay: `${index * 100}ms` }}
               >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-4">
              Our <span className="gradient-text">Campus Life</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Take a glimpse into the vibrant life at Jamia Islamia
            </p>
          </div>

           <div className="grid md:grid-cols-3 gap-6">
             <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift group scroll-animate">
              <Image
                src="/images/classroom-learning.jpg"
                alt="Classroom"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                <p className="text-white font-semibold text-xl p-6">Learning Sessions</p>
              </div>
            </div>
             
             <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift group scroll-animate" style={{ transitionDelay: '100ms' }}>
               <Image
                 src="/images/students-with-teacher-1.jpg"
                alt="Community"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                <p className="text-white font-semibold text-xl p-6">Community Events</p>
              </div>
            </div>
             
             <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover-lift group scroll-animate" style={{ transitionDelay: '200ms' }}>
               <Image
                 src="/images/students-outdoor.jpg"
                alt="Students"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                <p className="text-white font-semibold text-xl p-6">Student Life</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
               className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-950 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 scroll-animate"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 bg-gradient-to-br from-blue-900 to-blue-950 relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
              Support Our Mission
            </h2>
             <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              Your generous donations help us provide quality education to deserving students 
              and maintain our facilities. Every contribution makes a difference in shaping 
              the future of our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                 className="group px-8 py-4 bg-white text-blue-900 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5" />
                <span>Make a Donation</span>
              </Link>
              <Link
                href="/about"
                className="group px-8 py-4 bg-white/10 backdrop-blur-lg text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Learn About Us</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

