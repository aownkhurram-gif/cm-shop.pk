import React, { useState, useRef, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, PhoneCall } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { CartItem } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  cartItems: CartItem[];
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: () => void;
  onOpenMobileNav: () => void;
  onSelectProductById: (id: string) => void;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  cartItems,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAuth,
  onOpenMobileNav,
  onNavigateHome
}) => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [showQuickSearch, setShowQuickSearch] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowQuickSearch(false);
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowQuickSearch(false);
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4 sm:gap-8">
          
          {/* Left: Mobile menu & Logo */}
          <div className="flex items-center gap-4">
            <button
              id="mobile-nav-toggle-btn"
              onClick={onOpenMobileNav}
              className="lg:hidden p-2 text-gray-700 hover:text-black rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              id="logo-brand-btn"
              onClick={onNavigateHome}
              className="flex items-center gap-1 text-left cursor-pointer group"
            >
              <span className="text-2xl sm:text-2xl font-black text-[#111] tracking-tight">
                CMSHOP<span className="text-[#FF6A00]">.PK</span>
              </span>
            </button>
          </div>

          {/* Center: Big Search Bar with Category Dropdown */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-2 relative">
            <form onSubmit={handleSearchSubmit} className="flex w-full h-11 border-2 border-[#FF6A00] rounded-xl overflow-hidden bg-white shadow-xs">
              {/* Category selector */}
              <div className="relative border-r border-gray-200 bg-gray-50 flex items-center">
                <button
                  type="button"
                  id="search-category-select-btn"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="flex items-center gap-1.5 px-3.5 text-xs font-semibold text-gray-700 hover:text-black whitespace-nowrap h-full cursor-pointer"
                >
                  <span className="max-w-[110px] truncate">{selectedCategory || 'All Categories'}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {isCategoryOpen && (
                  <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-xl py-1 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('All Categories');
                        setIsCategoryOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-orange-50 hover:text-[#FF6A00] font-medium ${selectedCategory === 'All Categories' ? 'text-[#FF6A00] font-bold bg-orange-50/50' : 'text-gray-700'}`}
                    >
                      All Categories
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setIsCategoryOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-orange-50 hover:text-[#FF6A00] font-medium flex items-center justify-between ${selectedCategory === cat.name ? 'text-[#FF6A00] font-bold bg-orange-50/50' : 'text-gray-700'}`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-[10px] text-gray-400">({cat.itemCount})</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Text Input */}
              <input
                id="main-product-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowQuickSearch(true)}
                placeholder="Search for products, Boya mics, tripods, ring lights, Ronin..."
                className="flex-1 px-4 text-xs sm:text-sm bg-transparent outline-none text-gray-900 placeholder-gray-400"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Submit Search Button */}
              <button
                type="submit"
                id="search-submit-btn"
                className="bg-[#FF6A00] hover:bg-[#e05d00] text-white px-5 sm:px-6 flex items-center justify-center transition-colors font-medium cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </form>
          </div>

          {/* Right Action Icons: User, Wishlist, Cart */}
          <div className="flex items-center gap-3 sm:gap-6">
            {/* WhatsApp Quick Link */}
            <a
              href="https://wa.me/923000000000?text=Hello%20CM%20Shop%20Pakistan"
              target="_blank"
              rel="noreferrer"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>0300-CMSHOP</span>
            </a>

            {/* User Account Icon */}
            <button
              id="user-account-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-1 p-1.5 text-gray-700 hover:text-black hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
              title="My Account"
            >
              <User className="w-5 h-5" />
              <span className="hidden lg:inline text-xs font-semibold text-gray-700">Account</span>
            </button>

            {/* Wishlist Heart Icon */}
            <div className="text-center cursor-pointer">
              <button
                id="wishlist-btn"
                onClick={onOpenWishlist}
                className="relative inline-block p-1.5 text-gray-700 hover:text-black hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              </button>
            </div>

            {/* High Density Cart Widget */}
            <div
              id="cart-drawer-trigger-btn"
              onClick={onOpenCart}
              className="flex items-center gap-3 cursor-pointer bg-gray-50 hover:bg-gray-100 p-2 sm:px-3 sm:py-2 rounded-xl border border-gray-100 transition-all"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF6A00]" />
                <span className="absolute -top-1 -right-1 bg-[#FF6A00] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-black">
                  {totalCartCount}
                </span>
              </div>
              <div className="leading-none hidden sm:block">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">Your Cart</p>
                <p className="text-sm font-black text-gray-900 mt-0.5">Rs. {cartSubtotal.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="flex w-full h-10 border-2 border-[#FF6A00] rounded-xl overflow-hidden bg-white shadow-xs">
            <input
              id="mobile-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search accessories, tripods, mics..."
              className="flex-1 px-3 py-1.5 text-xs bg-transparent outline-none text-gray-900 placeholder-gray-400"
            />
            <button
              type="submit"
              className="bg-[#FF6A00] text-white px-4 flex items-center justify-center"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
};
