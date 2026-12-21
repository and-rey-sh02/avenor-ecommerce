import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Newsletter } from '../components/Newsletter';
import { Product } from '../types';

interface HomeViewProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onSelectProduct }) => {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <div className="space-y-20 pt-16 md:pt-[72px]">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0F0F10]">
        {/* Editorial Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmTG3qrZNQeluwHmSN_FnS77JJbbx3JttSuwVm8T3CsslimHwRr5V_LJmTOzEPTXzewxcZRGnwXNWelSUw2gpehZk4LlaaaZq8i96LHMMoH6Sq01UBwVBk2QkqVZQA_keCsyA0dg70SEHf0lGTRVqv2n0smZMDU2gCrDjlE06Dwo5WqBrYjfA886rAkphu0CXf4jBFsah8HUpwrns-ErOYCNbabmM4PCdsbCb7eSMIDRCK9EcHmH42Iw"
            alt="AVENOR Hero Coat"
            className="w-full h-full object-cover object-top opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/60 to-transparent" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6 pt-12">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold border border-[#D4AF37]/30 px-4 py-1.5 backdrop-blur-md bg-[#0F0F10]/50">
            <Sparkles className="w-3.5 h-3.5" /> Collection 2026 / Edition I
          </span>

          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white uppercase leading-none">
            AVENOR
          </h1>

          <p className="text-sm md:text-lg text-[#A5A5A5] max-w-2xl mx-auto leading-relaxed font-normal">
            Redefining essentialism with architectural silhouettes, pure Italian double-faced cashmere, and fine tailored footwear.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('catalog')}
              className="px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2 shadow-2xl"
            >
              Shop Collection <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-4 bg-[#18181A] border border-[#2A2A2D] text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-colors"
            >
              Atelier Philosophy
            </button>
          </div>
        </div>
      </section>

      {/* Value Pillars Banner */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 py-8 border-y border-[#2A2A2D]">
        <div className="flex items-center gap-4 p-4 bg-[#18181A] border border-[#2A2A2D]">
          <Truck className="w-6 h-6 text-[#D4AF37] shrink-0" />
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Complimentary Worldwide Express
            </h3>
            <p className="text-[11px] text-[#A5A5A5] mt-0.5">Free shipping on all orders over $500.</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-[#18181A] border border-[#2A2A2D]">
          <ShieldCheck className="w-6 h-6 text-[#D4AF37] shrink-0" />
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Italian Handcrafted Quality
            </h3>
            <p className="text-[11px] text-[#A5A5A5] mt-0.5">Sourced from Biella, Tuscany, and Lyon ateliers.</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-[#18181A] border border-[#2A2A2D]">
          <RefreshCw className="w-6 h-6 text-[#D4AF37] shrink-0" />
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              30-Day Concierge Returns
            </h3>
            <p className="text-[11px] text-[#A5A5A5] mt-0.5">Seamless white-glove exchange service.</p>
          </div>
        </div>
      </section>

      {/* Featured Categories Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-8">
        <div className="flex justify-between items-end border-b border-[#2A2A2D] pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              Curated Departments
            </span>
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Explore Categories</h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.slice(0, 4).map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('catalog', { category: cat.slug })}
              className="group cursor-pointer relative h-80 bg-[#18181A] border border-[#2A2A2D] overflow-hidden flex flex-col justify-end p-6"
            >
              <img
                src={
                  idx === 0
                    ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEkE4ccmjO5R_nOz9ZxUt3JsQT8OW2SwA9BbTWogXfbwURWWNI5Je3GduV5aCc7pvdUlkM_0IdQUKgB9bbwuwhNp_lZcAeKNlkmDazI2mgltySOESxq8vCHlsMaOFVQUxna4r5ytcEsjSvwcpY4rSEs9_enD-1EZHJgoTQCeezOfUwfrW4QNbsmYmzPYcbPyfiu23p2sxsrAKIcKw6BjwtEWj0Y9Z3LW0CjDbfCgdaYJDJl-Bdq_c6dg'
                    : idx === 1
                    ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1zktpX01sjsMMUnB_XAcUweDxJp-20GMjCJD_gIvtKvzxl2nxM6zlYnxuVt1nO8bH_Y-WgA6m_HtiPc9Hic-x21g0AFVMkbInMoG0i8GWA0N3wRjjX1ScMuAV2S-BViKwhG8mo-PyNIfkaXmZo55RT_PA_Z6NWpzwPW9R9nOZKsykpfM8uMbInjq74MiznUDT00Gr1t7j424wldEt6I2EAx8S6GYDwY3luuwS2JdRFbWSitXIGk_-Mg'
                    : idx === 2
                    ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsQQas7hr3LGj_E5D0D31Ar3gc50etm4tSj2PnWIPFWNnFrFsTwCVoKHSvaDV50epy7qADfFm4w7-LmkE7aLRBP1fBtoR4c-QZzqEZNMTHZ6SsdomDkxH2Qj-XQiR8F5dbY-fw1OU28gWWj_F7rVqXMJbJIl5T05ymTBwgFbHPT5f607D-_9NNyp6LqmkRx5mSItrhQCmuivE_Jg-Y494GRV3_-JRgHMAizk4y-AI52i8NdIn47f_o5Q'
                    : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzphA_qBUKAvLtDddS-1TMPtDTNoJa7dGRhNdMkvjsjzjRYT4kaWr1hTnQzp5CD6Ssdu2VxjDIVlwsrqnMxvrcQXEWUEy6iKgltLjvivLb0E12e28BDqKNrmQYnoVHfzxDbutvvCvh46FYwrLMOl-RhLoI4RsJGxt78fh48Z8MeayrX8ZtaWEMV9YV60a6wjc_uidgKYi_kaRAq6DHR6aM6zptsmytnSfcmXNj60gkRs0AQAryWyfqPA'
                }
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-black/20 to-transparent" />
              <div className="relative z-10 space-y-1">
                <h3 className="text-lg font-bold text-white uppercase group-hover:text-[#D4AF37] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-xs text-[#A5A5A5] flex items-center gap-1">
                  Discover Drop <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-8">
        <div className="flex justify-between items-end border-b border-[#2A2A2D] pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              Fresh Off Atelier
            </span>
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight">New Arrivals</h2>
          </div>
          <button
            onClick={() => onNavigate('catalog', { filter: 'new' })}
            className="text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors flex items-center gap-1"
          >
            Explore All New <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      </section>

      {/* Editorial Philosophy Statement Banner */}
      <section className="bg-[#18181A] border-y border-[#2A2A2D] py-24 px-6 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            The AVENOR Manifesto
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
            "True luxury requires no excess. Only perfection in cut, raw materials, and quiet restraint."
          </h2>
          <p className="text-xs md:text-sm text-[#A5A5A5] leading-relaxed max-w-2xl mx-auto">
            Every piece in our collection is conceived through architectural lines and meticulously tailored in small artisanal runs. Designed for individuals who appreciate uncompromised craftsmanship.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-3 bg-[#0F0F10] border border-[#2A2A2D] text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-colors"
            >
              Read Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-8">
        <div className="flex justify-between items-end border-b border-[#2A2A2D] pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              Most Coveted Silhouettes
            </span>
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Iconic Bestsellers</h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors flex items-center gap-1"
          >
            Catalog <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
};
