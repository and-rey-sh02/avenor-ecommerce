import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowUpRight, ChevronDown } from 'lucide-react';

export const ContactsView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Private Styling Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-16">
      {/* Header */}
      <div className="max-w-2xl border-b border-[#2A2A2D] pb-6 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
          AVENOR Client Concierge
        </span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">
          Contact Atelier
        </h1>
        <p className="text-xs text-[#A5A5A5] leading-relaxed">
          For private appointments, bespoke fitting requests, sizing guidance, or press inquiries, connect with our Parisian team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Contact Form */}
        <div className="lg:col-span-7 bg-[#18181A] border border-[#2A2A2D] p-8 space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white border-b border-[#2A2A2D] pb-3">
            Send Message
          </h2>

          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
              <h3 className="text-lg font-bold text-white uppercase">Message Dispatched</h3>
              <p className="text-xs text-[#A5A5A5] max-w-md mx-auto">
                Thank you, {formData.name}. An AVENOR concierge advisor will respond to your inquiry within 4 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alexander Vance"
                    className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2.5 text-xs text-white outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alexander@domain.com"
                    className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2.5 text-xs text-white outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="inquiry-subject"
                  className="text-[11px] text-[#A5A5A5] uppercase font-semibold block"
                >
                  Inquiry Subject
                </label>
                <div className="relative">
                  <select
                    id="inquiry-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="appearance-none rounded-none w-full bg-[#0F0F10] border border-[#2A2A2D] pl-3 pr-12 py-2.5 text-xs text-white outline-none focus:border-white cursor-pointer"
                  >
                    <option value="Private Styling Inquiry">Private Styling & Sizing Inquiry</option>
                    <option value="Bespoke Trunk Show">Bespoke Fitting Appointment</option>
                    <option value="Order Tracking">Order & Dispatch Status</option>
                    <option value="Press & Media">Press & Media Relations</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-[18px] h-[18px] text-[#A5A5A5] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How may our concierge assist you today?"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] p-3 text-xs text-white outline-none focus:border-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2"
              >
                Dispatch Inquiry <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Right Info & Map Placeholder */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#18181A] border border-[#2A2A2D] p-6 space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-white border-b border-[#2A2A2D] pb-3">
              Concierge Direct Channels
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase">Place Vendôme Flagship</span>
                  <p className="text-[#A5A5A5]">28 Place Vendôme, 75001 Paris, France</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase">Direct Email</span>
                  <a href="mailto:concierge@avenor.com" className="text-[#A5A5A5] hover:text-white transition-colors">
                    concierge@avenor.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase">Telephone Hotlines</span>
                  <p className="text-[#A5A5A5]">+33 1 40 50 60 70 (Europe)</p>
                  <p className="text-[#A5A5A5]">+1 (800) 492-8366 (Americas)</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2A2D] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white block">
                Social Concierge
              </span>
              <div className="flex gap-4 text-xs text-[#A5A5A5]">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  Instagram <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href="https://t.me" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  Telegram <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  TikTok <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Map Visual Box */}
          <div className="bg-[#18181A] border border-[#2A2A2D] p-4 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white block">
              Paris Atelier Location
            </span>
            <div className="relative h-48 bg-[#0F0F10] border border-[#2A2A2D] overflow-hidden flex items-center justify-center">
              <iframe
                title="AVENOR Paris Flagship Map"
                src="https://maps.google.com/maps?q=28%20Place%20Vend%C3%B4me,%2075001%20Paris&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
