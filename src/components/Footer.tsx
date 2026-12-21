import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F0F10] border-t border-[#2A2A2D] text-[#A5A5A5] pt-16 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 pb-16 border-b border-[#2A2A2D]">
        {/* Brand Info */}
        <div className="space-y-4 md:col-span-1">
          <h2 className="text-2xl font-bold text-white tracking-tighter uppercase">AVENOR</h2>
          <p className="text-xs leading-relaxed text-[#A5A5A5]">
            Redefining luxury essentialism. Crafted with architectural silhouettes, pure double-faced cashmere, and fine Italian leather.
          </p>
          <div className="pt-2 text-xs text-[#D4AF37] font-medium tracking-wide uppercase">
            Designed in Paris — Tailored Worldwide
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Navigation</h3>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onNavigate('catalog')}
                className="hover:text-white transition-colors"
              >
                All Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('catalog', { filter: 'new' })}
                className="hover:text-white transition-colors"
              >
                New Arrivals
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('about')}
                className="hover:text-white transition-colors"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('faq')}
                className="hover:text-white transition-colors"
              >
                Sizing &amp; FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Client Services */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Client Concierge</h3>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate('contacts')} className="hover:text-white transition-colors">
                Contact Concierge
              </button>
            </li>
            <li>
              <a href="mailto:concierge@avenor.com" className="hover:text-white transition-colors">
                concierge@avenor.com
              </a>
            </li>
            <li>
              <a href="tel:+33140506070" className="hover:text-white transition-colors">
                +33 1 40 50 60 70
              </a>
            </li>
            <li>Mon – Sat: 09:00 – 20:00 CET</li>
          </ul>
        </div>

        {/* Social & Connect */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Social Channels</h3>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                Instagram <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                Telegram Concierge <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                TikTok Studio <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Security */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left text-[11px] gap-4">
        <div>&copy; {new Date().getFullYear()} AVENOR House of Fashion. All Rights Reserved.</div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-[#A5A5A5]">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Preferences</span>
          <span className="text-white">Encrypted 256-Bit Payment Gateway</span>
        </div>
      </div>
    </footer>
  );
};
