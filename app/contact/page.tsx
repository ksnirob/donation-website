'use client';

import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'Notun Bazar\nCompaniganj, Noakhali',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+880 1833 497791\n+880 1711 815942',
      color: 'from-blue-500 to-cyan-500',
      link1: 'tel:+8801833497791',
      link2: 'tel:+8801711815942',
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'jamiaislamia@gmail.com',
      color: 'from-teal-500 to-emerald-500',
      link1: 'mailto:jamiaislamia@gmail.com',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      content: 'Saturday - Thursday\n8:00 AM - 5:00 PM',
      color: 'from-purple-500 to-indigo-500',
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full relative py-32 pt-40 bg-gradient-to-br from-blue-900 to-blue-950 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
              Get in <span className="text-blue-200">Touch</span>
            </h1>
            <p className="text-3xl font-arabic text-blue-100 mb-2 arabic-text">
              تواصل معنا - نحن هنا لمساعدتك
            </p>
            <p className="text-xl text-blue-50 leading-relaxed max-w-3xl mx-auto">
              Have questions or want to support our mission? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="w-full py-20 bg-white">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-10">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="glass p-8 rounded-2xl hover-lift"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 text-center font-display">
                  {info.title}
                </h3>
                {info.link1 ? (
                  <div className="text-center space-y-2">
                    <a 
                      href={info.link1} 
                      className="block text-slate-600 hover:text-blue-900 text-sm leading-relaxed transition-colors"
                    >
                      {info.content.split('\n')[0]}
                    </a>
                    {info.link2 && (
                      <a 
                        href={info.link2} 
                        className="block text-slate-600 hover:text-blue-900 text-sm leading-relaxed transition-colors"
                      >
                        {info.content.split('\n')[1]}
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-slate-600 text-center whitespace-pre-line text-sm leading-relaxed">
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
              <div className="glass p-8 md:p-10 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100">
                <h3 className="text-3xl font-display font-bold text-slate-800 mb-6">
                  Support Our <span className="gradient-text">Mission</span>
                </h3>
                
                <div className="space-y-6">
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Your generous donations help us provide quality Islamic education to deserving students 
                    and maintain our facilities. Every contribution makes a lasting difference in shaping 
                    the future of our community.
                  </p>

                  <div className="bg-white p-6 rounded-2xl space-y-4">
                    <h4 className="font-bold text-slate-800 text-xl mb-4">How Your Support Helps:</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">Provide scholarships for underprivileged students</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">Improve educational facilities and resources</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">Support teachers and staff development</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">Organize community programs and events</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">Maintain and expand our infrastructure</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-900 to-blue-950 p-6 rounded-2xl text-white">
                    <p className="text-center text-lg font-semibold mb-4">
                      &quot;The best charity is that given in Ramadan.&quot; - Prophet Muhammad (ﷺ)
                    </p>
                    <p className="text-center text-blue-200 text-sm">
                      Every donation is a sadaqah jariyah (ongoing charity) that benefits you even after this life.
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-xl">
                    <strong>Note:</strong> Please contact us directly for donation information and payment details. 
                    We accept various payment methods and provide proper receipts for all donations. May Allah 
                    reward your generosity.
                  </p>

                  {/* Contact Button */}
                  <div className="pt-2">
                    <a 
                      href="tel:+8801833497791"
                      className="w-full px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-950 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Contact Us to Donate</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-8">
              {/* Map / Location */}
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-6">
                  Our Location
                </h3>
                <div className="w-full h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="relative z-10 text-center space-y-4 p-6">
                    <MapPin className="w-16 h-16 text-blue-900 mx-auto" />
                    <div>
                      <p className="text-slate-800 font-bold text-xl mb-2">Jamia Islamia</p>
                      <p className="text-slate-700 font-semibold">Notun Bazar</p>
                      <p className="text-slate-600">Companiganj, Noakhali</p>
                      <p className="text-slate-600">Bangladesh</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-6">
                  Connect With Us
                </h3>
                <div className="space-y-4">
                  <a
                    href="#"
                    className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center group-hover:bg-white/20">
                      <Facebook className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Facebook</p>
                      <p className="text-sm opacity-70">Follow our page</p>
                    </div>
                  </a>

                  <a
                    href="#"
                    className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-600 hover:text-white transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center group-hover:bg-white/20">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Instagram</p>
                      <p className="text-sm opacity-70">View our stories</p>
                    </div>
                  </a>

                  <a
                    href="#"
                    className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:bg-gradient-to-r hover:from-red-500 hover:to-red-600 hover:text-white transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center group-hover:bg-white/20">
                      <Youtube className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">YouTube</p>
                      <p className="text-sm opacity-70">Watch our videos</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
