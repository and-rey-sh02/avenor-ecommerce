import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-20">
      {/* Hero Header */}
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold border border-[#D4AF37]/30 px-4 py-1.5 inline-block">
          The House of AVENOR
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white uppercase leading-tight">
          Architectural Essentialism
        </h1>
        <p className="text-xs md:text-sm text-[#A5A5A5] leading-relaxed">
          Founded in 2021 with studios in Paris and Biella, AVENOR was created as an antidote to disposable seasonal fashion. We engineer timeless garments defined by structural clarity and raw material purity.
        </p>
      </div>

      {/* Editorial Image Banner */}
      <div className="relative h-[60vh] bg-[#18181A] border border-[#2A2A2D] overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmTG3qrZNQeluwHmSN_FnS77JJbbx3JttSuwVm8T3CsslimHwRr5V_LJmTOzEPTXzewxcZRGnwXNWelSUw2gpehZk4LlaaaZq8i96LHMMoH6Sq01UBwVBk2QkqVZQA_keCsyA0dg70SEHf0lGTRVqv2n0smZMDU2gCrDjlE06Dwo5WqBrYjfA886rAkphu0CXf4jBFsah8HUpwrns-ErOYCNbabmM4PCdsbCb7eSMIDRCK9EcHmH42Iw"
          alt="Atelier Paris"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-transparent to-transparent" />
      </div>

      {/* Philosophy Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-[#2A2A2D] py-16">
        <div className="space-y-4">
          <span className="text-xl font-bold text-[#D4AF37]">01.</span>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Uncompromising Materials</h3>
          <p className="text-xs text-[#A5A5A5] leading-relaxed">
            We partner exclusively with century-old family mills in Biella for cashmere, Lyon for mulberry silk twill, and Marche for Goodyear-welted leather footwear.
          </p>
        </div>

        <div className="space-y-4">
          <span className="text-xl font-bold text-[#D4AF37]">02.</span>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Monolithic Silhouettes</h3>
          <p className="text-xs text-[#A5A5A5] leading-relaxed">
            Our garments are sculpted with clean drop shoulders, blind-stitched seams, concealed plackets, and precise architectural proportion.
          </p>
        </div>

        <div className="space-y-4">
          <span className="text-xl font-bold text-[#D4AF37]">03.</span>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Limited Artisanal Runs</h3>
          <p className="text-xs text-[#A5A5A5] leading-relaxed">
            To prevent overproduction and preserve rarity, each AVENOR capsule is produced in strictly numbered quantities of 150 pieces or fewer worldwide.
          </p>
        </div>
      </div>

      {/* Atelier Quote Section */}
      <div className="bg-[#18181A] border border-[#2A2A2D] p-12 text-center space-y-6 max-w-4xl mx-auto">
        <Sparkles className="w-6 h-6 text-[#D4AF37] mx-auto" />
        <h2 className="text-2xl font-bold text-white uppercase tracking-tight">
          "We do not design for a season. We build heirlooms designed to be worn for decades."
        </h2>
        <span className="text-xs text-[#A5A5A5] uppercase tracking-widest block font-bold">
          — AVENOR Design Directorate, Paris
        </span>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('catalog')}
            className="px-8 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors inline-flex items-center gap-2"
          >
            Explore Collections <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
