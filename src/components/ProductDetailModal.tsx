import React, { useState } from 'react';
import { 
  X, Star, ShoppingBag, Zap, MessageCircle, ShieldCheck, 
  Truck, ArrowLeft, CheckCircle2, RotateCcw, AlertCircle, Plus, Minus, Heart
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  isInWishlist: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isInWishlist
}) => {
  if (!product) return null;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleWhatsAppOrder = () => {
    const message = `Salam CM Shop PK! I want to order:\n\n*Product:* ${product.title}\n*Price:* Rs. ${product.price}\n*Quantity:* ${quantity}\n*Total:* Rs. ${product.price * quantity + 199} (with Rs.199 delivery)\n\nPlease share JazzCash/Easypaisa details for Rs.500 advance payment.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/923000000000?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-gray-200">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50/80">
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`p-1.5 rounded-full border transition-colors ${
                isInWishlist ? 'bg-rose-50 border-rose-200 text-rose-500' : 'bg-white border-gray-300 text-gray-600 hover:text-rose-500'
              }`}
              title="Add to Wishlist"
            >
              <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-black rounded-lg hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Two Columns */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Image Gallery with 4 Thumbnails + Zoom */}
          <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* 4 Thumbnails */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible shrink-0 pb-1 sm:pb-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    activeImageIdx === idx ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/20' : 'border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.title}-${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            {/* Main Active Image with Hover Zoom */}
            <div
              className="relative flex-1 aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-200 cursor-crosshair group"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.title}
                className={`w-full h-full object-cover transition-transform duration-150 ${
                  isZoomed ? 'scale-150 origin-center' : 'scale-100'
                }`}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
                referrerPolicy="no-referrer"
              />

              {/* Discount Tag */}
              {product.discountPercentage > 0 && (
                <span className="absolute top-3 left-3 bg-[#FF6A00] text-white text-xs font-black px-2.5 py-1 rounded-md shadow-md uppercase">
                  {product.discountPercentage}% OFF
                </span>
              )}

              <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded font-medium opacity-70 group-hover:opacity-100">
                Hover to zoom
              </div>
            </div>
          </div>

          {/* Right Column: Title, Brand, Price, Stock, CTA Buttons, Shipping Box */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Brand & Category */}
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 mb-1">
                <span className="text-[#FF6A00] uppercase tracking-wider">{product.brand}</span>
                <span className="text-gray-400">Category: {product.category}</span>
              </div>

              {/* Product Title */}
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug tracking-tight">
                {product.title}
              </h2>

              {/* Rating & Stock Badge */}
              <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs font-bold text-gray-700 ml-1.5">5.0</span>
                  <span className="text-xs text-gray-400 ml-1">({product.reviewsCount} reviews)</span>
                </div>

                <div className="h-4 w-px bg-gray-300" />

                {/* In Stock Green Badge */}
                <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>In Stock (Dispatched in 24h)</span>
                </div>
              </div>

              {/* Price Section */}
              <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-gray-900">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through font-normal">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">
                  Save Rs. {(product.originalPrice - product.price).toLocaleString()}
                </span>
              </div>

              {/* Short Description */}
              <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                {product.description}
              </p>

              {/* Key Features Bullet Points */}
              {product.features && (
                <div className="mt-3 space-y-1.5">
                  {product.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs font-bold text-gray-700 uppercase">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-xl bg-white overflow-hidden shadow-2xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-gray-400">Total: Rs. {(product.price * quantity).toLocaleString()}</span>
              </div>

              {/* Action Buttons: Add to Cart, Buy Now, WhatsApp */}
              <div className="mt-5 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* ORANGE Add to Cart button */}
                  <button
                    id="pdp-add-to-cart-btn"
                    onClick={() => onAddToCart(product, quantity)}
                    className="w-full bg-[#FF6A00] hover:bg-[#e05d00] text-white py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  {/* BLACK Buy Now button */}
                  <button
                    id="pdp-buy-now-btn"
                    onClick={() => onBuyNow(product, quantity)}
                    className="w-full bg-black hover:bg-zinc-800 text-white py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[#FF6A00]" />
                    <span>Buy Now</span>
                  </button>
                </div>

                {/* GREEN WhatsApp Order button */}
                <button
                  id="pdp-whatsapp-order-btn"
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-[#25D366] hover:bg-[#1eb956] text-white py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Order on WhatsApp (Fast Response)</span>
                </button>
              </div>

              {/* Shipping & Advance Payment Note Box */}
              <div className="mt-5 bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
                  <AlertCircle className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span>Order Confirmation Notice</span>
                </div>
                <p className="text-[11px] text-amber-900 leading-normal">
                  • <strong>Rs.500/- Advance</strong> required via JazzCash/Easypaisa for COD order dispatch.
                  <br />
                  • Standard delivery across Pakistan: <strong>Rs. 199</strong> (2-4 working days).
                  <br />
                  • Self-pickup available in <strong>District Khushab</strong>.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
