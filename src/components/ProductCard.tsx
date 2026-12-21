import React from 'react';
import { Heart, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const isInWishlist = useCartStore((state) => state.isInWishlist(product.id));
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  const [addedQuick, setAddedQuick] = React.useState(false);

  const mainImage = product.images[0]?.url || '';
  const secondaryImage = product.images[1]?.url || mainImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const availableSize = product.sizes.find((s) => s.available)?.name || 'M';
    addToCart(product, availableSize);
    setAddedQuick(true);
    setTimeout(() => setAddedQuick(false), 1500);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      onClick={() => onSelect(product)}
      className="group cursor-pointer bg-[#18181A] border border-[#2A2A2D] hover:border-[#A5A5A5] transition-all duration-300 flex flex-col justify-between overflow-hidden min-w-0"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-[#0F0F10] overflow-hidden">
        <img
          src={mainImage}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Secondary Image Hover Overlay */}
        {secondaryImage !== mainImage && (
          <img
            src={secondaryImage}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover object-center absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNewArrival && (
            <span className="bg-white text-black text-[10px] font-bold tracking-widest px-2 py-0.5 uppercase">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-[#D4AF37] text-black text-[10px] font-bold tracking-widest px-2 py-0.5 uppercase">
              Bestseller
            </span>
          )}
          {product.isSale && (
            <span className="bg-red-950 border border-red-700 text-red-200 text-[10px] font-bold tracking-widest px-2 py-0.5 uppercase">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          onClick={handleToggleWishlist}
          aria-label="Add to Wishlist"
          className="absolute top-3 right-3 p-2 bg-[#0F0F10]/70 backdrop-blur border border-[#2A2A2D] text-white hover:text-[#D4AF37] transition-colors rounded-full z-10"
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
        </button>

        {/* Quick Add Overlay Button */}
        <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickAdd}
            className="p-2.5 bg-white text-black font-semibold text-xs rounded-full shadow-lg hover:bg-[#D4AF37] transition-colors flex items-center gap-1.5"
            title="Quick Add"
          >
            {addedQuick ? <Check className="w-4 h-4 text-black" /> : <Plus className="w-4 h-4 text-black" />}
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex justify-between items-baseline gap-2">
          <span className="text-[10px] uppercase tracking-widest text-[#A5A5A5] truncate">
            {product.brand.name}
          </span>
          <span className="text-[10px] text-[#A5A5A5] shrink-0">
            {product.sizes.filter((s) => s.available).length} Sizes
          </span>
        </div>

        <h3 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 pt-1">
          <span className="text-sm font-bold text-white">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xs text-[#A5A5A5] line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
