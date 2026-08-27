import React from 'react';
import { Star, CheckCircle, Quote, ThumbsUp, HeartHandshake, ShieldCheck } from 'lucide-react';
import { REVIEWS } from '../data/mockData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="customer-reviews-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      
      {/* Header with Overall Rating Score */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-6 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black border-l-4 border-[#FF6A00] pl-3 uppercase tracking-tight text-gray-900">
            Customer Reviews
          </h2>
          <p className="text-xs text-gray-500 mt-1 pl-4 max-w-lg">
            Verified experiences of creators & customers from Khushab, Lahore, Karachi, Islamabad & nationwide.
          </p>
        </div>

        {/* Big 4.9 Star Score Box */}
        <div className="bg-white px-5 py-3 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3.5 shrink-0">
          <div className="text-3xl font-black text-gray-900 tracking-tight flex items-baseline">
            <span>4.9</span>
            <span className="text-sm text-gray-400 font-semibold">/5</span>
          </div>
          <div className="flex flex-col">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[11px] font-bold text-gray-700 mt-0.5">
              1,069+ Verified Reviews
            </span>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
              <ShieldCheck className="w-3 h-3" /> 100% Genuine Buyers
            </span>
          </div>
        </div>
      </div>

      {/* 4 Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            id={`review-card-${review.id}`}
            className="bg-white rounded-xl border border-gray-100 p-3.5 shadow-xs hover:border-[#FF6A00] transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Rating stars & verified badge */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                  <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                  Verified
                </span>
              </div>

              {/* Review Quote English */}
              <p className="text-xs text-gray-800 leading-relaxed font-normal mb-2">
                "{review.comment}"
              </p>

              {/* Urdu Feedback snippet */}
              {review.commentUrdu && (
                <p className="text-[11px] text-zinc-700 bg-orange-50/50 p-2 rounded-lg border border-orange-100 mb-2 font-['Noto_Nastaliq_Urdu',serif] leading-loose text-right" dir="rtl">
                  {review.commentUrdu}
                </p>
              )}
            </div>

            {/* Author info & item bought */}
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-black text-white text-[11px] font-bold flex items-center justify-center">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    {review.author}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {review.city} • {review.date}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Purchased Tag */}
            <div className="mt-2 pt-2 border-t border-gray-50 flex items-center gap-2">
              <img
                src={review.productImage}
                alt={review.productName}
                className="w-6 h-6 rounded object-cover border border-gray-200"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] text-gray-500 font-medium truncate">
                Bought: <strong className="text-gray-700">{review.productName}</strong>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
