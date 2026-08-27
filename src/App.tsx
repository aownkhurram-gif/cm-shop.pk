import React, { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { HeroSlider } from './components/HeroSlider';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ReelsSection } from './components/ReelsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FeaturesBar } from './components/FeaturesBar';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { UserAuthModal } from './components/UserAuthModal';
import { PRODUCTS } from './data/mockData';
import { Product, CartItem, OrderDetails } from './types';
import { MessageCircle, Check, ShoppingBag, X } from 'lucide-react';

export default function App() {
  // State management
  const [products] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cmshop_cart');
      return saved ? JSON.parse(saved) : [
        { product: PRODUCTS[0], quantity: 1 }
      ];
    } catch {
      return [{ product: PRODUCTS[0], quantity: 1 }];
    }
  });

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cmshop_wishlist');
      return saved ? JSON.parse(saved) : [PRODUCTS[1].id];
    } catch {
      return [];
    }
  });

  // Modal / Drawer states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save cart & wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cmshop_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('cmshop_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Cart operations
  const handleAddToCart = (product: Product, eOrQty?: React.MouseEvent | number) => {
    if (eOrQty && typeof eOrQty !== 'number') {
      eOrQty.stopPropagation();
    }
    const qty = typeof eOrQty === 'number' ? eOrQty : 1;

    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });

    showToast(`Added "${product.title.slice(0, 24)}..." to cart`);
  };

  const handleBuyNow = (product: Product, qty: number = 1) => {
    handleAddToCart(product, qty);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    showToast("Item removed from cart");
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast("Removed from wishlist");
        return prev.filter(id => id !== productId);
      } else {
        showToast("Added to wishlist ❤️");
        return [...prev, productId];
      }
    });
  };

  const handleSelectProductById = (id: string) => {
    const found = products.find(p => p.id === id);
    if (found) {
      setSelectedProduct(found);
    }
  };

  // Filtered products for search query
  const displayProducts = products.filter(p => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subcategory && p.subcategory.toLowerCase().includes(q))
    );
  });

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-[#FF6A00] selection:text-white">
      
      {/* 1. TOP BAR with scrolling notice marquee */}
      <TopBar />

      {/* 2. HEADER: Logo, Big Search Bar with category dropdown, User/Wishlist/Cart */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartItems={cartItems}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenMobileNav={() => setIsMobileNavOpen(true)}
        onSelectProductById={handleSelectProductById}
        onNavigateHome={() => {
          setSelectedCategory('All Categories');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 3. NAVIGATION: Mega menu categories */}
      <Navigation
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('featured-products-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        isMobileNavOpen={isMobileNavOpen}
        onCloseMobileNav={() => setIsMobileNavOpen(false)}
      />

      {/* Active Search Banner if searching */}
      {searchQuery && (
        <div className="bg-orange-50 border-b border-orange-200 py-3 px-4 text-center">
          <p className="text-xs sm:text-sm font-semibold text-gray-800">
            Showing results for <span className="text-[#FF6A00] font-black">"{searchQuery}"</span> ({displayProducts.length} items found)
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-rose-600 font-bold hover:underline mt-1"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* MAIN HOMEPAGE SECTIONS IN STRICT REQUESTED ORDER */}
      <main className="flex-1">
        
        {/* HOMEPAGE SECTION 1: Hero Slider (3 slides auto-play + Shop Now CTA) */}
        {!searchQuery && (
          <HeroSlider
            onShopNow={(cat) => {
              if (cat) setSelectedCategory(cat);
              const el = document.getElementById('featured-products-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        )}

        {/* HOMEPAGE SECTION 2: Category Grid (6 boxes with images: Mics, Tripods, Lights, Cables, Holders, Gimbals) */}
        {!searchQuery && (
          <CategoryGrid
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              const el = document.getElementById('featured-products-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        )}

        {/* HOMEPAGE SECTION 3: Featured Products (Title "Best Selling Products", 8 cards grid 4 col desktop / 2 mobile) */}
        <FeaturedProducts
          products={displayProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={(product, e) => handleAddToCart(product, e)}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />

        {/* HOMEPAGE SECTION 4: "Watch Our Reels" Section (4 video thumbnails with play icon) */}
        <ReelsSection
          onSelectProductById={handleSelectProductById}
        />

        {/* HOMEPAGE SECTION 5: "Our customers love us" Section (4.9 stars, 1069 reviews, Urdu + English cards) */}
        <ReviewsSection />

        {/* HOMEPAGE SECTION 6: Features Bar (4 icons: Fast Delivery, Original Products, Secure Payment, Support) */}
        <FeaturesBar />

      </main>

      {/* FOOTER: 4 columns + payment methods */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('featured-products-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* PRODUCT DETAIL MODAL / PAGE */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, qty) => handleAddToCart(p, qty)}
          onBuyNow={handleBuyNow}
          onToggleWishlist={handleToggleWishlist}
          isInWishlist={wishlistIds.includes(selectedProduct.id)}
        />
      )}

      {/* CART DRAWER (Slide from right) */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={(order) => {
          showToast(`Order #${order.orderId} booked successfully!`);
        }}
        onClearCart={handleClearCart}
      />

      {/* WISHLIST MODAL */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => {
          handleAddToCart(p);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
      />

      {/* USER AUTH MODAL */}
      <UserAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* FLOATING WHATSAPP BUTTON (Standard in Pakistani e-commerce) */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/923000000000?text=Salam%20CM%20Shop%20Pakistan!%20I%20have%20an%20inquiry."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1eb956] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 group"
        title="Chat on WhatsApp"
        aria-label="WhatsApp Chat Support"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold px-0 group-hover:px-2">
          Chat with us
        </span>
      </a>

      {/* TOAST NOTIFICATION NOTIFIER */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-black/90 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-bold border border-zinc-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="w-4 h-4 rounded-full bg-[#FF6A00] flex items-center justify-center text-white shrink-0">
            <Check className="w-2.5 h-2.5" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-zinc-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
}
