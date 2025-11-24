'use client';

import Image from 'next/image';
import { Target, Eye, Heart, BookOpen, Users, Award, Lightbulb, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const values = [
  {
    icon: Heart,
    title: { en: 'Faith & Spirituality', bn: 'ঈমান ও আধ্যাত্মিকতা' },
    description: {
      en: 'Nurturing strong Islamic faith and spiritual growth in every student.',
      bn: 'প্রতিটি শিক্ষার্থীর অন্তরে ঈমান ও আধ্যাত্মিকতার দৃঢ় ভিত্তি গড়ে তুলি।',
    },
    color: 'from-[#00b760] to-[#008746]',
  },
  {
    icon: BookOpen,
    title: { en: 'Quality Education', bn: 'মানসম্মত শিক্ষা' },
    description: {
      en: 'Providing comprehensive and authentic Islamic knowledge with excellence.',
      bn: 'সম্মানিতভাবে পরিপূর্ণ ও খাঁটি ইসলামী জ্ঞান প্রদান করি।',
    },
    color: 'from-[#32d399] to-[#14b089]',
  },
  {
    icon: Users,
    title: { en: 'Community Service', bn: 'সমাজসেবা' },
    description: {
      en: 'Encouraging students to serve and contribute to the community.',
      bn: 'শিক্ষার্থীদের সমাজে ইতিবাচক অবদান রাখতে উৎসাহিত করি।',
    },
    color: 'from-[#00c471] to-[#009450]',
  },
  {
    icon: Lightbulb,
    title: { en: 'Innovation', bn: 'নব উদ্ভাবন' },
    description: {
      en: 'Combining traditional wisdom with modern methodologies.',
      bn: 'ঐতিহ্যবাহী জ্ঞান ও আধুনিক পদ্ধতির সমন্বয় ঘটাই।',
    },
    color: 'from-[#98f7c7] to-[#32d399]',
  },
  {
    icon: Award,
    title: { en: 'Excellence', bn: 'উৎকর্ষতা' },
    description: {
      en: 'Striving for the highest standards in education and character building.',
      bn: 'শিক্ষা ও চরিত্র গঠনে সর্বোচ্চ মান বজায় রাখি।',
    },
    color: 'from-[#00e27d] to-[#00b35a]',
  },
  {
    icon: Globe,
    title: { en: 'Global Perspective', bn: 'বৈশ্বিক দৃষ্টিভঙ্গি' },
    description: {
      en: 'Preparing students to be responsible global citizens.',
      bn: 'শিক্ষার্থীদের দায়িত্বশীল বৈশ্বিক নাগরিক হিসেবে গড়ে তুলি।',
    },
    color: 'from-[#6bf0b0] to-[#0fb46b]',
  },
];

const milestones = [
  {
    year: '2008',
    title: { en: 'Foundation', bn: 'প্রতিষ্ঠা' },
    description: {
      en: 'Jamia Islamia was established with a vision to provide quality Islamic education.',
      bn: 'মানসম্মত ইসলামী শিক্ষা প্রদানের লক্ষ্যে জামিয়া ইসলামিয়া প্রতিষ্ঠিত হয়।',
    },
  },
  {
    year: '2012',
    title: { en: 'Expansion', bn: 'বিস্তার' },
    description: {
      en: 'Expanded facilities to accommodate more students and programs.',
      bn: 'আরও শিক্ষার্থী ও কার্যক্রমের জন্য অবকাঠামো সম্প্রসারণ করা হয়।',
    },
  },
  {
    year: '2018',
    title: { en: 'Recognition', bn: 'স্বীকৃতি' },
    description: {
      en: 'Received recognition and accreditation for academic excellence.',
      bn: 'একাডেমিক উৎকর্ষতার জন্য আনুষ্ঠানিক স্বীকৃতি ও অনুমোদন পায়।',
    },
  },
  {
    year: '2024',
    title: { en: 'Modern Era', bn: 'আধুনিক যুগ' },
    description: {
      en: 'Integrated modern technology while maintaining traditional values.',
      bn: 'ঐতিহ্য অটুট রেখে আধুনিক প্রযুক্তির সমন্বয় ঘটানো হয়েছে।',
    },
  },
];

const aboutContent = {
  en: {
    heroTitle: 'About Jamia Islamia',
    heroSubtitle: 'جامعة إسلامية - رسالتنا ورؤيتنا',
    heroParagraph:
      'A beacon of Islamic knowledge and moral excellence, dedicated to shaping the minds and hearts of future generations.',
    storyHeading: 'Our',
    storyHighlight: 'Story',
    storyParagraphs: [
      'Jamia Islamia was founded with a noble vision to provide quality Islamic education that balances tradition with modern pedagogy.',
      'Education for us means building character, fostering moral values, and developing responsible members of society.',
      'Through dedication and the grace of Allah, we have grown into a respected institution serving hundreds of students.',
    ],
    missionTitle: 'Our Mission',
    missionParagraphs: [
      'To provide comprehensive Islamic education that nurtures faith, develops character, and equips students to excel in both spiritual and worldly pursuits.',
      'We create an environment where students grow intellectually, spiritually, and morally while upholding Islamic values.',
    ],
    visionTitle: 'Our Vision',
    visionParagraphs: [
      'To be a leading Islamic institution recognized for excellence in teaching, character building, and community service.',
      'We envision graduates who become ambassadors of Islam, spreading peace, knowledge, and compassion.',
    ],
    valuesHeading: 'Our Core Values',
    valuesSubtext: 'The principles that guide our institution and shape our educational approach.',
    journeyHeading: 'Our Journey',
    journeySubtext: 'Key milestones in our history of educational excellence.',
    ctaTitle: 'Join Us in Our Mission',
    ctaParagraph:
      'Your support helps us continue providing quality education and shaping the future of our students. Together, we can make a lasting impact.',
    ctaButton: 'Support Our Cause',
  },
  bn: {
    heroTitle: 'জামিয়া ইসলামিয়া সম্পর্কে',
    heroSubtitle: 'جامعة إسلامية - رسالتنا ورؤيتنا',
    heroParagraph:
      'ইসলামী জ্ঞান ও নৈতিক উৎকর্ষতার আলোকবর্তিকা, যা আগামী প্রজন্মের মন ও চরিত্র গঠনে নিবেদিত।',
    storyHeading: 'আমাদের',
    storyHighlight: 'গল্প',
    storyParagraphs: [
      'ঐতিহ্য ও আধুনিক শিক্ষণ পদ্ধতির সমন্বয়ে মানসম্মত ইসলামী শিক্ষা প্রদানের লক্ষ্য নিয়ে জামিয়া ইসলামিয়া প্রতিষ্ঠিত হয়।',
      'আমাদের কাছে শিক্ষা মানে চরিত্র গঠন, নৈতিক মূল্যবোধ সৃষ্টি এবং দায়িত্বশীল নাগরিক তৈরি করা।',
      'আল্লাহর অনুগ্রহ ও নিষ্ঠার মাধ্যমে আমরা একটি সম্মানজনক প্রতিষ্ঠানে পরিণত হয়েছি।',
    ],
    missionTitle: 'আমাদের লক্ষ্য',
    missionParagraphs: [
      'ঈমান, চরিত্র ও দক্ষতায় সমৃদ্ধ এমন শিক্ষার্থী তৈরি করা যারা দুনিয়া ও আখিরাতে সফল হতে পারে।',
      'ইসলামী মূল্যবোধের আলোকে শিক্ষার্থীদের মানসিক, আত্মিক ও নৈতিক বিকাশ নিশ্চিত করা।',
    ],
    visionTitle: 'আমাদের দৃষ্টি',
    visionParagraphs: [
      'শিক্ষা, চরিত্র গঠন ও সমাজসেবায় উৎকর্ষের জন্য স্বীকৃত একটি শীর্ষস্থানীয় ইসলামী প্রতিষ্ঠান হওয়া।',
      'আমরা এমন শিক্ষার্থী চাই যারা শান্তি, জ্ঞান ও দয়ার বার্তা ছড়িয়ে দিতে পারে।',
    ],
    valuesHeading: 'আমাদের মূল মূল্যবোধ',
    valuesSubtext: 'যে নীতিমালা আমাদের শিক্ষা ব্যবস্থা ও পরিচালনাকে পরিচালিত করে।',
    journeyHeading: 'আমাদের পথচলা',
    journeySubtext: 'শিক্ষাগত উৎকর্ষের উল্লেখযোগ্য মাইলফলক।',
    ctaTitle: 'আমাদের মিশনে অংশ নিন',
    ctaParagraph:
      'আপনার সহায়তা আমাদের শিক্ষার্থীদের মানসম্মত শিক্ষা ও উজ্জ্বল ভবিষ্যৎ নিশ্চিত করতে সহায়ক। আসুন, আমরা একসাথে পরিবর্তন গড়ি।',
    ctaButton: 'আমাদের সহায়তা করুন',
  },
};

export default function AboutPage() {
  const { language } = useLanguage();
  const t = aboutContent[language];
  const isBangla = language === 'bn';

  return (
    <div className="w-full overflow-x-hidden">
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-[#008e48] to-[#00361c] overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight ${isBangla ? 'bangla-font' : ''}`}>
              {t.heroTitle}
            </h1>
            <p className="text-3xl font-arabic text-emerald-100 mb-2 arabic-text">
              {t.heroSubtitle}
            </p>
            <p className={`text-xl text-emerald-50 leading-relaxed max-w-3xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {t.heroParagraph}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className={`text-4xl md:text-5xl font-display font-bold text-slate-800 ${isBangla ? 'bangla-font' : ''}`}>
                {t.storyHeading} <span className="gradient-text">{t.storyHighlight}</span>
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                {t.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={isBangla ? 'bangla-font' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl hover-lift">
                <Image src="/images/community-gathering.jpg" alt="Community" fill className="object-cover" />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl hover-lift mt-8">
                <Image src="/images/students-building.jpg" alt="Students" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="glass p-10 rounded-3xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-[#008e48] to-[#00592f] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className={`text-3xl font-display font-bold text-slate-800 mb-6 ${isBangla ? 'bangla-font' : ''}`}>{t.missionTitle}</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {t.missionParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={isBangla ? 'bangla-font' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="glass p-10 rounded-3xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-[#32d399] to-[#009450] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className={`text-3xl font-display font-bold text-slate-800 mb-6 ${isBangla ? 'bangla-font' : ''}`}>{t.visionTitle}</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {t.visionParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={isBangla ? 'bangla-font' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-display font-bold text-slate-800 mb-4 ${isBangla ? 'bangla-font' : ''}`}>{t.valuesHeading}</h2>
            <p className={`text-lg text-slate-600 max-w-2xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>{t.valuesSubtext}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title.en} className="group glass p-8 rounded-2xl hover-lift">
                <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-slate-800 mb-3 font-display ${isBangla ? 'bangla-font' : ''}`}>
                  {value.title[language]}
                </h3>
                <p className={`text-slate-600 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
                  {value.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-display font-bold text-slate-800 mb-4 ${isBangla ? 'bangla-font' : ''}`}>{t.journeyHeading}</h2>
            <p className={`text-lg text-slate-600 max-w-2xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>{t.journeySubtext}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00b760] to-[#006c37]"></div>

              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="relative pl-20 pb-12">
                  <div className="absolute left-6 top-2 w-5 h-5 bg-gradient-to-br from-[#00b760] to-[#006c37] rounded-full border-4 border-white shadow-lg"></div>

                  <div className="glass p-6 rounded-2xl hover-lift">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-2xl font-bold text-[#00592f] font-display">{milestone.year}</span>
                      <span className={`text-xl font-bold text-slate-800 ${isBangla ? 'bangla-font' : ''}`}>
                        {milestone.title[language]}
                      </span>
                    </div>
                    <p className={`text-slate-600 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
                      {milestone.description[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {['/images/mosque-interior.jpg', '/images/classroom-learning.jpg', '/images/students-outdoor.jpg'].map((src) => (
              <div key={src} className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover-lift">
                <Image src={src} alt="Campus" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-gradient-to-br from-[#008e48] to-[#00361c] relative overflow-hidden">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className={`text-4xl md:text-5xl font-display font-bold text-white ${isBangla ? 'bangla-font' : ''}`}>
              {t.ctaTitle}
            </h2>
            <p className={`text-xl text-emerald-100 leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>{t.ctaParagraph}</p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-[#00592f] rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-5 h-5" />
              <span className={isBangla ? 'bangla-font' : ''}>{t.ctaButton}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
