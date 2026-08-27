import React from 'react';
import { Truck, ShieldCheck, Clock, MapPin } from 'lucide-react';

export const TopBar: React.FC = () => {
  const marqueeText = "Rs.500/- Advance Required For Order Confirmation • Self Pickup Available For Customers in District Khushab • Support: Sat–Thu (10:30AM – 8PM) • Rs.15,000+ Orders & Self-Collection Require 20% Advance • Shop with Confidence – Easy Returns & Hassle Free Refunds • ";

  return (
    <div id="top-bar" className="bg-black text-white text-[11px] py-1.5 px-4 border-b border-zinc-800 relative z-30 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Badges (Desktop only) */}
        <div className="hidden lg:flex items-center space-x-3 text-zinc-400 text-[11px] shrink-0">
          <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
            <MapPin className="w-3 h-3 text-[#FF6A00]" />
            Khushab, PK
          </span>
          <span className="text-zinc-700">|</span>
          <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
            <Clock className="w-3 h-3 text-[#FF6A00]" />
            Sat–Thu (10:30AM – 8PM)
          </span>
        </div>

        {/* Scrolling text marquee */}
        <div className="overflow-hidden flex-1 mx-2 lg:mx-6 whitespace-nowrap">
          <div className="animate-marquee inline-block text-zinc-200 text-[11px]">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>

        {/* Right Info (Desktop only) */}
        <div className="hidden md:flex items-center space-x-3 text-[11px] text-zinc-300 shrink-0">
          <span className="flex items-center gap-1 bg-zinc-900 px-2 py-0.5 rounded text-zinc-300 border border-zinc-800 font-bold uppercase text-[10px]">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            100% Genuine
          </span>
          <a 
            href="https://wa.me/923000000000?text=Hi%20CM%20Shop%20Support" 
            target="_blank" 
            rel="noreferrer"
            className="text-[#FF6A00] hover:underline font-bold"
          >
            WhatsApp Support
          </a>
        </div>
      </div>
    </div>
  );
};
