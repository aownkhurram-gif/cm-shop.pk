import React from 'react';
import { Truck, ShieldCheck, CreditCard, Headphones, Sparkles } from 'lucide-react';

export const FeaturesBar: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      desc: "Dispatched within 24 hours across Pakistan"
    },
    {
      icon: ShieldCheck,
      title: "100% Original",
      desc: "Authentic Boya, Maono, Jmary, Ronin gear"
    },
    {
      icon: CreditCard,
      title: "Advance + COD",
      desc: "Rs.500 order confirmation advance"
    },
    {
      icon: Headphones,
      title: "Active Support",
      desc: "Sat–Thu (10:30AM – 8PM) WhatsApp help"
    }
  ];

  return (
    <section id="features-bar-section" className="bg-white border-y border-gray-100 py-4 my-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 shadow-xs"
              >
                <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-[11px] font-black uppercase text-gray-900 tracking-tight leading-tight truncate">
                    {feat.title}
                  </h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-tight truncate mt-0.5">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
