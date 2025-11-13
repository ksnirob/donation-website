'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'Jamia Islamia Madrasa\nLocal Area, District\nCountry',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+123 456 7890\n+123 456 7891',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'info@jamiaislamia.org\nadmin@jamiaislamia.org',
      color: 'from-teal-500 to-emerald-500',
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
              Have questions or want to support our mission? We'd love to hear from you.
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
                <p className="text-slate-600 text-center whitespace-pre-line text-sm leading-relaxed">
                  {info.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="w-full py-20 bg-slate-50">
        <div className="w-full max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div>
              <div className="glass p-8 md:p-10 rounded-3xl">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-3">
                  Send us a <span className="gradient-text">Message</span>
                </h2>
                <p className="text-slate-600 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                {isSubmitted ? (
                  <div className="py-12 text-center animate-scale-in">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h3>
                    <p className="text-slate-600">
                      Your message has been received. We'll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                          placeholder="+123 456 7890"
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                        >
                          <option value="">Select a subject</option>
                          <option value="donation">Donation Inquiry</option>
                          <option value="admission">Admission</option>
                          <option value="general">General Inquiry</option>
                          <option value="volunteer">Volunteer</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-950 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-6">
                  Location
                </h3>
                <div className="w-full h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="relative z-10 text-center space-y-4">
                    <MapPin className="w-16 h-16 text-blue-900 mx-auto" />
                    <div>
                      <p className="text-slate-700 font-semibold text-lg">Jamia Islamia Madrasa</p>
                      <p className="text-slate-600">Local Area, District, Country</p>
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

              {/* Donation Info */}
              <div className="glass p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-4">
                  Support Our Mission
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Your generous donations help us provide quality education to students 
                  in need and maintain our facilities. Every contribution makes a difference.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong>Note:</strong> Please contact us directly for donation information 
                  and payment details. We accept various payment methods and provide proper 
                  receipts for all donations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

