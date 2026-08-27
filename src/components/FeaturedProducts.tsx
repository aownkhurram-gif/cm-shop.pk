import React, { useState } from 'react';
import { Flame, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  wishlistIds: string[];
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Filter based on active tab or selected category
  const filterTabs = [
    { id: 'all', label: 'All Items' },
    { id: 'microphones', label: 'Microphones (Boya/Maono)' },
    { id: 'tripods', label: 'Tripods (Jmary)' },
    { id: 'lighting', label: 'Ring Lights' },
    { id: 'chargers', label: 'Ronin & Chargers' },
  ];

  let filtered = [...products];

  if (selectedCategory && selectedCategory !== 'All Categories') {
    if (selectedCategory.includes('Microphone')) {
      filtered = filtered.filter(p => p.category === 'Microphones');
    } else if (selectedCategory.includes('Tripod')) {
      filtered = filtered.filter(p => p.category === 'Tripods & Gimbals');
    } else if (selectedCategory.includes('Lighting')) {
      filtered = filtered.filter(p => p.category === 'Lighting');
    } else if (selectedCategory.includes('Ronin')) {
      filtered = filtered.filter(p => p.brand === 'Ronin' || p.category.includes('Cables'));
    } else if (selectedCategory.includes('Gadgets')) {
      filtered = filtered.filter(p => p.category.includes('Gadgets') || p.category.includes('Holders'));
    } else {
      filtered = filtered.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));
    }
  } else if (activeTab !== 'all') {
    if (activeTab === 'microphones') filtered = filtered.filter(p => p.category === 'Microphones');
    if (activeTab === 'tripods') filtered = filtered.filter(p => p.category === 'Tripods & Gimbals');
    if (activeTab === 'lighting') filtered = filtered.filter(p => p.category === 'Lighting');
    if (activeTab === 'chargers') filtered = filtered.filter(p => p.brand === 'Ronin' || p.category.includes('Cables'));
  }

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'discount') {
    filtered.sort((a, b) => b.discountPercentage - a.discountPercentage);
  }

  return (
    <section id="featured-products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      
      {/* Header with Title & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-5 pb-3 border-b border-gray-100 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black border-l-4 border-[#FF6A00] pl-3 uppercase tracking-tight text-gray-900">
            Best Selling Products
          </h2>
          <p className="text-xs text-gray-500 mt-1 pl-4">
            Handpicked studio & mobile accessories with 100% genuine guarantee & Rs.500 advance confirmation.
          </p>
        </div>

        {/* Filter Pills & Sort Dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {filterTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (selectedCategory !== 'All Categories') {
                    onSelectCategory('All Categories');
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-tight whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id && selectedCategory === 'All Categories'
                    ? 'bg-[#FF6A00] text-white shadow-xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-bold uppercase tracking-tight bg-gray-100 border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 outline-none focus:border-[#FF6A00] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid (6 on wide desktop, 4 on medium, 2 on mobile) */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={wishlistIds.includes(product.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
          <Sparkles className="w-6 h-6 text-gray-400 mx-auto mb-2" />
          <p className="text-xs font-bold text-gray-700 uppercase">No products found for this filter</p>
          <button
            onClick={() => {
              setActiveTab('all');
              onSelectCategory('All Categories');
            }}
            className="mt-2.5 px-3 py-1.5 bg-[#FF6A00] text-white text-xs font-bold rounded-lg hover:bg-[#e05d00]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
