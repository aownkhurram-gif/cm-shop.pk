import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-neutral-950 text-white pt-14 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12 border-b border-zinc-800">
          
          {/* Column 1: Logo + About */}
          <div className="space-y-3">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black text-white tracking-tight">
                CMSHOP<span className="text-[#FF6A00]">.PK</span>
              </span>
            </div>

            <p className="text-[11px] text-zinc-400 leading-relaxed">
              CM Shop.pk is Pakistan's leading online store for 100% original vlogging gear, wireless microphones (Boya, Maono), heavy-duty Jmary tripods, RGB studio ring lights, Ronin turbo chargers & mobile accessories.
            </p>

            <div className="pt-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 p-2 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Authorized Dealer & Official Warranty</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FF6A00]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#featured-products-section" className="hover:text-white transition-colors">
                  Best Selling Products
                </a>
              </li>
              <li>
                <a href="#customer-reviews-section" className="hover:text-white transition-colors">
                  Customer Reviews (1069+)
                </a>
              </li>
              <li>
                <a href="#watch-our-reels-section" className="hover:text-white transition-colors">
                  Watch Video Reels & Tests
                </a>
              </li>
              <li>
                <a href="#top-bar" className="hover:text-white transition-colors">
                  Rs.500 Advance Policy & FAQ
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/923000000000?text=Track%20My%20Order" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-white transition-colors text-zinc-300 font-semibold"
                >
                  Track Courier Order
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FF6A00]">
              Top Categories
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.name);
                      window.scrollTo({ top: 500, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info with WhatsApp Number */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FF6A00]">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                <span>Main Market / Hub, District Khushab, Punjab, Pakistan (Self Pickup Available)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF6A00] shrink-0" />
                <span className="font-mono text-zinc-200">0300-CMSHOP (0300-1234567)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF6A00] shrink-0" />
                <span>support@cmshop.pk</span>
              </div>
            </div>

            {/* Direct WhatsApp CTA Button */}
            <div className="pt-2">
              <a
                href="https://wa.me/923000000000?text=Salam%20CM%20Shop%20Support"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1eb956] text-white py-2.5 px-3 rounded-xl font-bold text-xs shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Helpline: 0300-1234567</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Payment Badges & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © {new Date().getFullYear()} CMShop.pk • All Rights Reserved • Premium Mobile Accessories Pakistan
          </div>

          {/* Payment Methods Badges */}
          <div className="flex items-center flex-wrap gap-2">
            <span className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold px-2.5 py-1 rounded text-[11px]">
              JazzCash
            </span>
            <span className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold px-2.5 py-1 rounded text-[11px]">
              Easypaisa
            </span>
            <span className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold px-2.5 py-1 rounded text-[11px]">
              Cash on Delivery (COD)
            </span>
            <span className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold px-2.5 py-1 rounded text-[11px]">
              Bank Transfer
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
