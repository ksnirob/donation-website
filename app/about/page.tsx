'use client';

import Image from 'next/image';
import { Target, Eye, Heart, BookOpen, Users, Award, Lightbulb, Globe } from 'lucide-react';
import { useEffect } from 'react';

const values = [
  {
    icon: Heart,
    title: 'Faith & Spirituality',
    description: 'Nurturing strong Islamic faith and spiritual growth in every student.',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: BookOpen,
    title: 'Quality Education',
    description: 'Providing comprehensive and authentic Islamic knowledge with excellence.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Community Service',
    description: 'Encouraging students to serve and contribute to the community.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Combining traditional wisdom with modern teaching methodologies.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Striving for the highest standards in education and character building.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Preparing students to be responsible global citizens.',
    color: 'from-green-500 to-teal-500',
  },
];

const milestones = [
  { year: '2008', title: 'Foundation', description: 'Jamia Islamia was established with a vision to provide quality Islamic education.' },
  { year: '2012', title: 'Expansion', description: 'Expanded facilities to accommodate more students and introduce new programs.' },
  { year: '2018', title: 'Recognition', description: 'Received official recognition and accreditation for academic excellence.' },
  { year: '2024', title: 'Modern Era', description: 'Integrated modern technology while maintaining traditional Islamic values.' },
];

export default function AboutPage() {

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-blue-900 to-blue-950 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
              About <span className="text-blue-200">Jamia Islamia</span>
            </h1>
            <p className="text-3xl font-arabic text-blue-100 mb-2 arabic-text">
              جامعة إسلامية - رسالتنا ورؤيتنا
            </p>
            <p className="text-xl text-blue-50 leading-relaxed max-w-3xl mx-auto">
              A beacon of Islamic knowledge and moral excellence, dedicated to shaping 
              the minds and hearts of future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-800">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  Jamia Islamia was founded with a noble vision to provide quality Islamic 
                  education that combines traditional teachings with modern pedagogical approaches. 
                  Our institution has been a pillar of the community for over 15 years.
                </p>
                <p>
                  We believe that education is not just about acquiring knowledge, but about 
                  building character, fostering moral values, and creating responsible members 
                  of society who can contribute positively to their communities.
                </p>
                <p>
                  Through dedication, perseverance, and the grace of Allah, we have grown from 
                  a small local madrasa to a respected institution serving hundreds of students 
                  from diverse backgrounds.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl hover-lift">
                <Image
                  src="/images/community-gathering.jpg"
                  alt="Community"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl hover-lift mt-8">
                <Image
                  src="/images/students-building.jpg"
                  alt="Students"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="glass p-10 rounded-3xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-800 to-blue-950 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-display font-bold text-slate-800 mb-6">Our Mission</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  To provide comprehensive Islamic education that nurtures faith, develops 
                  character, and equips students with knowledge and skills to excel in both 
                  spiritual and worldly pursuits.
                </p>
                <p>
                  We aim to create an environment where students can grow intellectually, 
                  spiritually, and morally, becoming exemplary members of society who uphold 
                  Islamic values and contribute positively to humanity.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="glass p-10 rounded-3xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-display font-bold text-slate-800 mb-6">Our Vision</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  To be a leading Islamic educational institution recognized for excellence 
                  in teaching, character building, and community service, producing graduates 
                  who are knowledgeable, pious, and beneficial to society.
                </p>
                <p>
                  We envision a future where our students become ambassadors of Islam, 
                  spreading peace, knowledge, and compassion wherever they go, while 
                  maintaining strong connection with their faith and heritage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              The principles that guide our institution and shape our educational approach
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group glass p-8 rounded-2xl hover-lift"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 font-display">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Key milestones in our history of educational excellence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-800 to-blue-950"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="relative pl-20 pb-12"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-2 w-5 h-5 bg-gradient-to-br from-blue-800 to-blue-950 rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="glass p-6 rounded-2xl hover-lift">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-2xl font-bold text-blue-900 font-display">
                        {milestone.year}
                      </span>
                      <span className="text-xl font-bold text-slate-800">
                        {milestone.title}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover-lift">
              <Image
                src="/images/mosque-interior.jpg"
                alt="Mosque Interior"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover-lift">
              <Image
                src="/images/classroom-learning.jpg"
                alt="Classroom"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover-lift">
              <Image
                src="/images/students-outdoor.jpg"
                alt="Students"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 bg-gradient-to-br from-blue-900 to-blue-950 relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              Join Us in Our Mission
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Your support helps us continue providing quality education and shaping 
              the future of our students. Together, we can make a lasting impact.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-5 h-5" />
              <span>Support Our Cause</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

