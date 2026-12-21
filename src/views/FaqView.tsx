import React, { useState } from 'react';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';

interface FaqViewProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
}

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FaqView: React.FC<FaqViewProps> = ({ onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const faqs: FaqItem[] = [
    {
      category: 'Shipping',
      question: 'What are AVENOR shipping times and costs?',
      answer:
        'We offer complimentary worldwide express courier shipping on all orders over $500. Standard express shipping is $25. Orders placed before 14:00 CET are dispatched the same day via DHL Express or FedEx, arriving within 2–4 business days worldwide.',
    },
    {
      category: 'Shipping',
      question: 'Do you cover customs duties and import taxes?',
      answer:
        'Yes. All prices displayed on AVENOR include full international customs duties, taxes, and import tariffs (DDP - Delivered Duty Paid). You will never incur additional charges upon delivery.',
    },
    {
      category: 'Returns',
      question: 'What is your return and exchange policy?',
      answer:
        'We offer a 30-day complimentary concierge return and exchange window. Items must be unworn, unwashed, with all original silk security ribbons and tags attached. You can initiate a return through our Concierge page or by emailing concierge@avenor.com.',
    },
    {
      category: 'Sizing',
      question: 'How do AVENOR coats and trousers fit?',
      answer:
        'Our outerwear features a relaxed architectural silhouette with tailored chest canvas structuring. We recommend selecting your true size for a contemporary drape, or sizing down for a closer fit. Check individual product descriptions for exact shoulder and chest measurements in centimeters.',
    },
    {
      category: 'Care',
      question: 'How should I care for my cashmere overcoat?',
      answer:
        'Store your cashmere overcoat on a broad cedar hanger in a breathable cotton garment sleeve. Allow 24 hours between wears to preserve fiber elasticity. Dry clean only by specialist luxury garment dry cleaners.',
    },
    {
      category: 'Payments',
      question: 'Which payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, Mastercard, American Express), Apple Pay, Google Pay, and encrypted wire transfers for orders over $5,000.',
    },
  ];

  const filteredFaqs =
    activeCategory === 'all' ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-[#2A2A2D] pb-8">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold flex items-center justify-center gap-1.5">
          <HelpCircle className="w-4 h-4" /> Client Concierge Knowledgebase
        </span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-[#A5A5A5] max-w-lg mx-auto">
          Find instant answers regarding express delivery, sizing specifications, luxury cashmere care, and private client returns.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex justify-center flex-wrap gap-2">
        {['all', 'Shipping', 'Returns', 'Sizing', 'Care', 'Payments'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
              activeCategory === cat
                ? 'bg-white text-black border-white'
                : 'bg-[#18181A] text-[#A5A5A5] border-[#2A2A2D] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="bg-[#18181A] border border-[#2A2A2D]">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 flex justify-between items-center text-left text-sm font-bold text-white uppercase tracking-wider hover:text-[#D4AF37] transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A5A5A5] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-white' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="p-5 pt-0 text-xs text-[#A5A5A5] leading-relaxed border-t border-[#2A2A2D]/50 space-y-2">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still need help CTA */}
      <div className="bg-[#18181A] border border-[#2A2A2D] p-8 text-center space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Need Personalized Assistance?
        </h3>
        <p className="text-xs text-[#A5A5A5]">
          Our private client advisors are available 6 days a week to answer tailored questions.
        </p>
        <button
          onClick={() => onNavigate('contacts')}
          className="px-6 py-3 bg-[#0F0F10] border border-[#2A2A2D] text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-colors inline-flex items-center gap-2"
        >
          Contact Concierge <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
