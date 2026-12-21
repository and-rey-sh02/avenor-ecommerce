import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="bg-[#18181A] border-y border-[#2A2A2D] py-20 px-4 sm:px-6 md:px-16 text-center">
      <div className="max-w-2xl mx-auto space-y-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
          AVENOR Private Client Gazette
        </span>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white uppercase">
          Subscribe to Private Releases
        </h2>
        <p className="text-xs text-[#A5A5A5] leading-relaxed">
          Receive priority invitations to capsule drops, bespoke trunk shows, and editorial lookbooks.
        </p>

        {subscribed ? (
          <div className="p-4 bg-[#0F0F10] border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold flex items-center justify-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4 shrink-0" /> Welcome to the AVENOR Gazette. A confirmation email has been dispatched.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 min-w-0 bg-[#0F0F10] border border-[#2A2A2D] px-4 py-3 text-xs text-white placeholder:text-[#A5A5A5] outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black font-bold text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              Subscribe <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
