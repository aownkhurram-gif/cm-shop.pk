import React, { useState } from 'react';
import { Play, Eye, Heart, Film, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { REELS } from '../data/mockData';
import { Reel, Product } from '../types';

interface ReelsSectionProps {
  onSelectProductById: (productId: string) => void;
}

export const ReelsSection: React.FC<ReelsSectionProps> = ({ onSelectProductById }) => {
  const [activeReel, setActiveReel] = useState<Reel | null>(null);
  const [isLiked, setIsLiked] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="watch-our-reels-section" className="bg-zinc-950 text-white py-8 my-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-5 pb-2 border-b border-zinc-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black border-l-4 border-[#FF6A00] pl-3 uppercase tracking-tight text-white">
              Watch Hands-On Reels
            </h2>
            <p className="text-xs text-zinc-400 mt-1 pl-4">
              Real mic noise cancellation tests, tripod strength reviews & LED lighting demos.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-1 text-xs font-bold text-[#FF6A00] hover:text-white transition-colors uppercase tracking-tight"
          >
            <span>Follow @cmshop.pk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4 Video Thumbnails Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {REELS.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="group relative rounded-xl overflow-hidden aspect-[9/16] bg-zinc-900 border border-zinc-800 shadow-xs hover:border-[#FF6A00] transition-all cursor-pointer flex flex-col justify-between p-3"
            >
              {/* Background Thumbnail */}
              <img
                src={reel.thumbnail}
                alt={reel.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 group-hover:opacity-90 transition-opacity" />

              {/* Top Meta Bar */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-black/70 backdrop-blur-xs text-[9px] font-bold px-2 py-0.5 rounded text-zinc-300">
                  {reel.duration}
                </span>
                <button
                  onClick={(e) => handleLike(reel.id, e)}
                  className={`p-1.5 rounded-full backdrop-blur-xs transition-colors ${
                    isLiked[reel.id] ? 'bg-rose-500 text-white' : 'bg-black/50 text-white hover:text-rose-400'
                  }`}
                  aria-label="Like reel"
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked[reel.id] ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Center Play Button Overlay */}
              <div className="relative z-10 self-center">
                <div className="w-10 h-10 rounded-full bg-[#FF6A00]/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#FF6A00] transition-all">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              </div>

              {/* Bottom Information */}
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 text-[9px] text-zinc-300 font-semibold mb-1">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3 text-[#FF6A00]" /> {reel.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 text-rose-400" /> {reel.likes}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white line-clamp-2 leading-tight group-hover:text-[#FF6A00] transition-colors">
                  {reel.title}
                </h4>

                {/* Product Tag Card */}
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProductById(reel.productId);
                  }}
                  className="mt-2 bg-white/10 hover:bg-white/20 backdrop-blur-xs p-1.5 rounded-lg flex items-center justify-between border border-white/10 text-[10px]"
                >
                  <span className="truncate font-semibold text-white mr-1">{reel.productTitle}</span>
                  <span className="text-[#FF6A00] font-black shrink-0">Rs.{reel.productPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Reel Modal Player Simulator */}
      {activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-md bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl flex flex-col aspect-[9/16] max-h-[85vh]">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveReel(null)}
              className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Background Simulator */}
            <div className="relative flex-1 bg-black overflow-hidden flex items-center justify-center">
              <img
                src={activeReel.thumbnail}
                alt={activeReel.title}
                className="w-full h-full object-cover filter brightness-75"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow-xl animate-pulse">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <p className="text-xs font-semibold text-white/90 mt-3 bg-black/60 px-3 py-1 rounded-full">
                  ▶ Playing hands-on demo video...
                </p>
              </div>

              {/* Bottom Details in Modal */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                <h3 className="text-sm font-bold text-white mb-2">{activeReel.title}</h3>
                
                <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                  <div>
                    <span className="text-[10px] text-zinc-400">Featured Item:</span>
                    <p className="text-xs font-extrabold text-white">{activeReel.productTitle}</p>
                    <span className="text-xs font-black text-[#FF6A00]">Rs. {activeReel.productPrice.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => {
                      const pId = activeReel.productId;
                      setActiveReel(null);
                      onSelectProductById(pId);
                    }}
                    className="bg-[#FF6A00] hover:bg-[#e05d00] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-lg"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>View Product</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
