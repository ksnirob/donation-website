'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const GOOGLE_MAP_LINK = 'https://maps.app.goo.gl/A2aRaH88wx7QPdXJA?g_st=iw';

const languageContent = {
  en: {
    heroTitle: 'Get in',
    heroHighlight: 'Touch',
    heroSubtitle: "Have questions or want to support our mission? We'd love to hear from you.",
    supportIntro:
      'Your generous donations help us provide quality Islamic education to deserving students and maintain our facilities. Every contribution makes a lasting difference in shaping the future of our community.',
    supportList: [
      'Provide scholarships for underprivileged students',
      'Improve educational facilities and resources',
      'Support teachers and staff development',
      'Organize community programs and events',
      'Maintain and expand our infrastructure',
    ],
    hadith: '"The best charity is that given in Ramadan." - Prophet Muhammad (ﷺ)',
    hadithNote: 'Every donation is a sadaqah jariyah (ongoing charity) that benefits you even after this life.',
    note:
      'Note: Please contact us directly for donation information and payment details. We accept various payment methods and provide proper receipts for all donations. May Allah reward your generosity.',
    contactButton: 'Contact Us to Donate',
    bankTitle: 'Bank Transfer Details',
    bankFields: [
      { label: 'A/C Name', value: 'Jamia Islamia Madrasa and Yatimkhana' },
      { label: 'A/C No.', value: '0781120086319' },
      { label: 'Bank', value: 'AL-Arafa Islami Bank PLC' },
      { label: 'Branch', value: 'Basurhat, Noakhali, Bangladesh' },
    ],
    missionHeading: 'Support Our Mission',
    howHelps: 'How Your Support Helps:',
    mapHeading: 'Our Location',
    mapCta: 'Open in Google Maps',
    impactHeading: 'How Your Support Helps',
    contactInfo: [
      {
        icon: MapPin,
        title: 'Visit Us',
        content: 'Notun Bazar\nCompaniganj, Noakhali',
        color: 'from-[#00a860] to-[#006c38]',
      },
      {
        icon: Phone,
        title: 'Call Us',
        content: '+880 1833 497791\n+880 1711 815942',
        color: 'from-[#00c471] to-[#008e48]',
        link1: 'tel:+8801833497791',
        link2: 'tel:+8801711815942',
      },
      {
        icon: Mail,
        title: 'Email Us',
        content: 'jamiaislamia@gmail.com',
        color: 'from-[#4dd693] to-[#00a257]',
        link1: 'mailto:jamiaislamia@gmail.com',
      },
      {
        icon: Clock,
        title: 'Working Hours',
        content: 'Saturday - Thursday\n8:00 AM - 5:00 PM',
        color: 'from-[#00a257] to-[#00592f]',
      },
    ],
  },
  bn: {
    heroTitle: 'যোগাযোগ',
    heroHighlight: 'করুন',
    heroSubtitle:
      'যেকোনো প্রশ্ন বা আমাদের মিশনের পাশে দাঁড়াতে চাইলে এখনই যোগাযোগ করুন। আমরা আপনাদের অপেক্ষায় আছি।',
    supportIntro:
      'আপনাদের অনুদান দরিদ্র শিক্ষার্থীদের জন্য মানসম্মত ইসলামী শিক্ষা ও আমাদের পরিবেশ রক্ষায় বিশাল অবদান রাখে। প্রতিটি অনুদান আমাদের কমিউনিটির ভবিষ্যৎ গড়তে সহায়তা করে।',
    supportList: [
      'অসহায় শিক্ষার্থীদের জন্য বৃত্তি প্রদান',
      'পাঠদানের সরঞ্জাম ও অবকাঠামো উন্নয়ন',
      'শিক্ষক ও কর্মীদের প্রশিক্ষণ সহায়তা',
      'কমিউনিটি ভিত্তিক কার্যক্রম ও অনুষ্ঠান পরিচালনা',
      'মাদ্রাসার অবকাঠামো সংরক্ষণ ও সম্প্রসারণ',
    ],
    hadith: '“সর্বোত্তম দান হলো রমজানে প্রদত্ত দান।” - রাসুলুল্লাহ (সা.)',
    hadithNote: 'প্রতিটি অনুদান সদকায়ে জারিয়াহ, যা দাতার জন্য মৃত্যুর পরেও সাওয়াব বয়ে আনে।',
    note:
      'নোট: অনুদান সংক্রান্ত তথ্য ও পরিশোধের বিস্তারিত জানতে সরাসরি আমাদের সঙ্গে যোগাযোগ করুন। আমরা বিভিন্ন পেমেন্ট পদ্ধতি গ্রহণ করি এবং প্রতিটি অনুদানের রসিদ প্রদান করি। আল্লাহ আপনার দানে বরকত দান করুন।',
    contactButton: 'অনুদানের জন্য কল করুন',
    bankTitle: 'ব্যাংক তথ্য',
    bankFields: [
      { label: 'হিসাবের নাম', value: 'জামিয়া ইসলামিয়া মাদ্রাসা ও এতিমখানা' },
      { label: 'হিসাব নম্বর', value: '০৭৮১১২০০৮৬৩১৯' },
      { label: 'ব্যাংক', value: 'আল-আরাফা ইসলামী ব্যাংক পিএলসি' },
      { label: 'শাখা', value: 'বাসুরহাট, নোয়াখালী, বাংলাদেশ' },
    ],
    missionHeading: 'আমাদের মিশনকে সহায়তা করুন',
    howHelps: 'আপনার অনুদানে যা সম্ভব:',
    mapHeading: 'আমাদের অবস্থান',
    mapCta: 'গুগল ম্যাপে দেখুন',
    impactHeading: 'আপনার অনুদানে যা সম্ভব',
    contactInfo: [
      {
        icon: MapPin,
        title: 'আমাদের ঠিকানা',
        content: 'নতুন বাজার\nকোম্পানীগঞ্জ, নোয়াখালী',
        color: 'from-[#00a860] to-[#006c38]',
      },
      {
        icon: Phone,
        title: 'কল করুন',
        content: '+৮৮০ ১৮৩৩ ৪৯৭৭৯১\n+৮৮০ ১৭১১ ৮১৫৯৪২',
        color: 'from-[#00c471] to-[#008e48]',
        link1: 'tel:+8801833497791',
        link2: 'tel:+8801711815942',
      },
      {
        icon: Mail,
        title: 'ইমেইল পাঠান',
        content: 'jamiaislamia@gmail.com',
        color: 'from-[#4dd693] to-[#00a257]',
        link1: 'mailto:jamiaislamia@gmail.com',
      },
      {
        icon: Clock,
        title: 'কার্য সময়',
        content: 'শনিবার - বৃহস্পতিবার\nসকাল ৮টা - বিকেল ৫টা',
        color: 'from-[#00a257] to-[#00592f]',
      },
    ],
  },
};

export default function ContactPage() {
  const { language } = useLanguage();
  const t = languageContent[language];
  const isBangla = language === 'bn';

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-[#008e48] to-[#00592f] overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight ${isBangla ? 'bangla-font' : ''}`}>
              {t.heroTitle}{' '}
              <span className="text-[#c1f1d7]">{t.heroHighlight}</span>
            </h1>
            <p className="text-3xl font-arabic text-emerald-100 mb-2 arabic-text">
              تواصل معنا - نحن هنا لمساعدتك
            </p>
            <p className={`text-xl text-emerald-50 leading-relaxed max-w-3xl mx-auto ${isBangla ? 'bangla-font' : ''}`}>
              {t.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-10">
            {t.contactInfo.map((info, index) => (
              <div
                key={index}
                className="glass p-8 rounded-2xl hover-lift"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className={`text-xl font-bold text-slate-800 mb-3 text-center font-display ${isBangla ? 'bangla-font' : ''}`}>
                  {info.title}
                </h3>
                {info.link1 ? (
                  <div className="text-center space-y-2">
                    <a 
                      href={info.link1} 
                      className={`block text-slate-600 hover:text-[#00592f] text-sm leading-relaxed transition-colors ${isBangla ? 'bangla-font' : ''}`}
                    >
                      {info.content.split('\n')[0]}
                    </a>
                    {info.link2 && (
                      <a 
                        href={info.link2} 
                        className={`block text-slate-600 hover:text-[#00592f] text-sm leading-relaxed transition-colors ${isBangla ? 'bangla-font' : ''}`}
                      >
                        {info.content.split('\n')[1]}
                      </a>
                    )}
                  </div>
                ) : (
                  <p className={`text-slate-600 text-center whitespace-pre-line text-sm leading-relaxed ${isBangla ? 'bangla-font' : ''}`}>
                    {info.content}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Details & Social Media */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Left Column - Support Mission */}
            <div className="space-y-8">
              {/* Support Mission Card */}
              <div className="glass p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[#f0fff7] to-[#e4ffef]">
                <h3 className={`text-3xl font-display font-bold text-slate-800 mb-6 ${isBangla ? 'bangla-font' : ''}`}>
                  {t.missionHeading}
                </h3>
                
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border border-[#c6f1da]">
                    <h4 className={`font-bold text-slate-800 text-xl mb-4 ${isBangla ? 'bangla-font' : ''}`}>{t.bankTitle}</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {t.bankFields.map((field, idx) => (
                        <div key={idx} className="space-y-1">
                          <p className={`text-sm uppercase tracking-wide text-slate-500 ${isBangla ? 'bangla-font' : ''}`}>
                            {field.label}
                          </p>
                          <p className={`text-base font-semibold text-slate-800 ${isBangla ? 'bangla-font' : ''}`}>{field.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#008e48] to-[#00592f] p-6 rounded-2xl text-white">
                    <p className={`text-center text-lg font-semibold mb-4 ${isBangla ? 'bangla-font' : ''}`}>
                      {t.hadith}
                    </p>
                    <p className={`text-center text-emerald-100 text-sm ${isBangla ? 'bangla-font' : ''}`}>
                      {t.hadithNote}
                    </p>
                  </div>

                  <p className={`text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-xl ${isBangla ? 'bangla-font' : ''}`}>
                    {t.note}
                  </p>

                  {/* Contact Button */}
                  <div className="pt-2">
                    <a 
                      href="tel:+8801833497791"
                      className="w-full px-8 py-4 bg-gradient-to-r from-[#00a257] to-[#00592f] text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-5 h-5" />
                      <span className={isBangla ? 'bangla-font' : ''}>{t.contactButton}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-8">
              <div className="glass p-8 rounded-3xl bg-white">
                <h3 className={`text-2xl font-display font-bold text-slate-800 mb-6 ${isBangla ? 'bangla-font' : ''}`}>
                  {t.impactHeading}
                </h3>
                <p className={`text-lg text-slate-700 leading-relaxed mb-4 ${isBangla ? 'bangla-font' : ''}`}>
                  {t.supportIntro}
                </p>
                <div className="space-y-3">
                  {t.supportList.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-[#008e48] rounded-full mt-2 flex-shrink-0"></div>
                      <p className={`text-slate-600 ${isBangla ? 'bangla-font' : ''}`}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map / Location */}
              <div className="glass p-8 rounded-3xl">
                <h3 className={`text-2xl font-display font-bold text-slate-800 mb-6 ${isBangla ? 'bangla-font' : ''}`}>
                  {t.mapHeading}
                </h3>
                <div className="w-full h-80 rounded-2xl overflow-hidden border border-emerald-100">
                  <iframe
                    src="https://www.google.com/maps?q=Jamia+Islamia+Madrasa+and+Yatimkhana&output=embed"
                    className="w-full h-full"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Jamia Islamia Madrasa Location"
                  ></iframe>
                </div>
                <a
                  href={GOOGLE_MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-4 inline-flex items-center text-[#008e48] font-semibold hover:text-[#00592f] ${isBangla ? 'bangla-font' : ''}`}
                >
                  {t.mapCta}
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

