import React from 'react';
import { Star, ShoppingBag, Eye, Heart, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  isInWishlist: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  isInWishlist
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onSelectProduct(product)}
      className="bg-white p-3 rounded-xl shadow-xs border border-gray-100 hover:border-[#FF6A00] hover:shadow-md transition-all relative group cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Top Badges & Actions */}
        <div className="relative aspect-square w-full bg-gray-50 rounded-lg overflow-hidden mb-2.5 flex items-center justify-center">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />

          {/* Discount Badge */}
          {product.discountPercentage > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-xs uppercase tracking-tight">
              {product.discountPercentage}% OFF
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => onToggleWishlist(product.id, e)}
            className={`absolute top-2 left-2 p-1.5 rounded-full transition-all backdrop-blur-xs ${
              isInWishlist 
                ? 'bg-rose-50 text-rose-500 fill-rose-500' 
                : 'bg-white/80 text-gray-500 hover:text-rose-500 hover:bg-white'
            }`}
            title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-label="Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>

          {/* In Stock Pill */}
          {product.inStock && (
            <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold px-1.5 py-0.5 rounded hidden sm:inline-flex items-center gap-0.5">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" /> In Stock
            </span>
          )}
        </div>

        {/* Brand & Category */}
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
          {product.brand}
        </p>

        {/* Title */}
        <h3 className="text-xs font-bold leading-tight line-clamp-2 h-8 text-gray-900 group-hover:text-[#FF6A00] transition-colors mt-0.5">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-2.5 h-2.5 ${
                  i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400 font-medium">
            ({product.reviewsCount})
          </span>
        </div>
      </div>

      {/* Price & Add to Cart */}
      <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[#FF6A00] font-black text-sm sm:text-base">
            Rs. {product.price.toLocaleString()}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-gray-400 text-[10px] sm:text-[11px] line-through">
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={(e) => onAddToCart(product, e)}
          className="bg-[#FF6A00] hover:bg-[#e05d00] text-white p-2 rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
          title="Add to Cart"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="hidden sm:inline text-[11px]">Add</span>
        </button>
      </div>

    </div>
  );
};
