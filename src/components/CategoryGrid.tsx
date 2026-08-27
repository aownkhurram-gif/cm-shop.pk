import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface CategoryGridProps {
  onSelectCategory: (categoryName: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  return (
    <section id="category-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-black border-l-4 border-[#FF6A00] pl-3 uppercase tracking-tight text-gray-900">
            Shop by Category
          </h2>
        </div>
        <button
          onClick={() => onSelectCategory('All Categories')}
          className="text-xs font-bold text-[#FF6A00] hover:text-[#e05d00] flex items-center gap-1 group cursor-pointer uppercase tracking-tight"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 6 Category Boxes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            id={`cat-box-${cat.id}`}
            onClick={() => onSelectCategory(cat.name)}
            className="group relative bg-white rounded-xl border border-gray-100 p-2.5 shadow-xs hover:shadow-md hover:border-[#FF6A00] transition-all cursor-pointer flex flex-col"
          >
            {/* Image Box */}
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-100 mb-2">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              {/* Product Count Pill */}
              <span className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur-xs text-white text-[9px] font-black px-1.5 py-0.2 rounded">
                {cat.itemCount}+
              </span>
            </div>

            {/* Title */}
            <div>
              <h3 className="font-bold text-xs text-gray-900 group-hover:text-[#FF6A00] transition-colors leading-tight line-clamp-1">
                {cat.name}
              </h3>
              <p className="text-[10px] text-gray-400 font-medium line-clamp-1 mt-0.5">
                {cat.featuredBrands ? cat.featuredBrands.slice(0, 2).join(', ') : 'Original Gear'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
