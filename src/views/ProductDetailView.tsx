import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  Play,
  Check,
  ChevronRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';

interface ProductDetailViewProps {
  product: Product;
  onNavigate: (view: string, params?: Record<string, any>) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onNavigate,
  onSelectProduct,
}) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const isInWishlist = useCartStore((state) => state.isInWishlist(product.id));
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const addRecentlyViewed = useCartStore((state) => state.addRecentlyViewed);
  const recentlyViewed = useCartStore((state) => state.recentlyViewed);

  useEffect(() => {
    addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.find((s) => s.available)?.name || ''
  );
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  // Accordion open states
  const [openDelivery, setOpenDelivery] = useState(false);
  const [openCare, setOpenCare] = useState(false);

  const mainImage = product.images[selectedImageIndex]?.url || product.images[0]?.url;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleBuyNow = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    onNavigate('checkout');
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category.id === product.category.id && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-16">
      {/* Back to Catalog Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#A5A5A5] min-w-0">
        <button
          onClick={() => onNavigate('catalog')}
          className="hover:text-white transition-colors flex items-center gap-1 uppercase tracking-wider shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
        </button>
        <ChevronRight className="w-3 h-3 text-[#2A2A2D] shrink-0" />
        <span className="text-white uppercase tracking-wider font-semibold truncate">
          {product.title}
        </span>
      </div>

      {/* Main Grid: Gallery & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Gallery Section */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="relative aspect-[3/4] bg-[#18181A] border border-[#2A2A2D] overflow-hidden group">
            {isPlayingVideo && product.videoUrl ? (
              <video
                src={product.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={mainImage}
                alt={product.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            )}

            {/* Video Play Trigger if Video exists */}
            {product.videoUrl && !isPlayingVideo && (
              <button
                onClick={() => setIsPlayingVideo(true)}
                className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#0F0F10]/80 backdrop-blur border border-white/20 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-white hover:text-black transition-colors"
              >
                <Play className="w-4 h-4 fill-current shrink-0" /> Watch Runway / 360 View
              </button>
            )}
          </div>

          {/* Gallery Thumbnails */}
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => {
                  setSelectedImageIndex(idx);
                  setIsPlayingVideo(false);
                }}
                className={`w-20 h-24 bg-[#18181A] border shrink-0 transition-colors overflow-hidden ${
                  selectedImageIndex === idx && !isPlayingVideo
                    ? 'border-[#D4AF37]'
                    : 'border-[#2A2A2D] hover:border-[#A5A5A5]'
                }`}
              >
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details & Purchasing Actions */}
        <div className="lg:col-span-5 space-y-8 min-w-0">
          {/* Brand & Title */}
          <div className="space-y-2 border-b border-[#2A2A2D] pb-6">
            <div className="flex justify-between items-baseline gap-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                {product.brand.name}
              </span>
              <span className="text-xs text-[#A5A5A5] shrink-0">{product.origin}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white uppercase">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-2xl font-bold text-white">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#A5A5A5] line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.isSale && (
                <span className="text-[10px] bg-red-950 text-red-200 border border-red-800 px-2 py-0.5 font-bold uppercase">
                  Special Price
                </span>
              )}
            </div>
          </div>

          {/* Color Selector */}
          {product.colors.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between text-xs text-[#A5A5A5]">
                <span className="uppercase tracking-wider font-bold text-white">Color:</span>
                <span className="text-white">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs border uppercase tracking-wider font-semibold transition-colors ${
                      selectedColor === color
                        ? 'bg-white text-black border-white'
                        : 'bg-[#18181A] text-[#A5A5A5] border-[#2A2A2D] hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs text-[#A5A5A5]">
              <span className="uppercase tracking-wider font-bold text-white">Select Size:</span>
              <button
                onClick={() => onNavigate('faq')}
                className="text-[#D4AF37] hover:underline"
              >
                Sizing Guide
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s.id}
                  disabled={!s.available}
                  onClick={() => setSelectedSize(s.name)}
                  className={`py-3 text-xs font-bold border transition-colors uppercase ${
                    !s.available
                      ? 'bg-[#0F0F10] text-[#4a4a4f] border-[#2A2A2D] cursor-not-allowed line-through'
                      : selectedSize === s.name
                      ? 'bg-white text-black border-white'
                      : 'bg-[#18181A] text-white border-[#2A2A2D] hover:border-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs uppercase tracking-wider font-bold text-white">Quantity:</span>
            <div className="flex items-center border border-[#2A2A2D] bg-[#18181A]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1.5 text-white hover:bg-[#2A2A2D] text-sm"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-4 py-1.5 text-xs text-white font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1.5 text-white hover:bg-[#2A2A2D] text-sm"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-4">
            {addedNotice && (
              <div className="p-3 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 animate-in fade-in">
                <Check className="w-4 h-4 shrink-0" /> Added to your shopping bag
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className="p-4 bg-[#18181A] border border-[#2A2A2D] text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors shrink-0"
                title="Wishlist"
                aria-label="Toggle wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isInWishlist ? 'fill-[#D4AF37] text-[#D4AF37]' : ''
                  }`}
                />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full py-4 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors shadow-xl"
            >
              Instant Express Checkout
            </button>
          </div>

          {/* Craftsmanship & Specifications */}
          <div className="space-y-4 pt-6 border-t border-[#2A2A2D] text-xs text-[#A5A5A5] leading-relaxed">
            <h3 className="text-white font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" /> Craftsmanship &amp; Material
            </h3>
            <p>{product.description}</p>
            <ul className="space-y-1.5 list-disc list-inside text-white/80">
              {product.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

          {/* Service Guarantees Accordion */}
          <div className="border-t border-[#2A2A2D] pt-4 space-y-3 text-xs">
            {/* Delivery Accordion */}
            <div className="border border-[#2A2A2D] bg-[#18181A]">
              <button
                onClick={() => setOpenDelivery(!openDelivery)}
                className="w-full p-4 flex justify-between items-center text-white font-bold uppercase tracking-wider text-left gap-2"
              >
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" /> Worldwide Express Delivery
                </span>
                <span className="shrink-0">{openDelivery ? '-' : '+'}</span>
              </button>
              {openDelivery && (
                <div className="p-4 pt-0 text-[#A5A5A5] space-y-2 border-t border-[#2A2A2D]/50 leading-relaxed">
                  <p>All AVENOR pieces are dispatched via Express Courier within 24 hours.</p>
                  <p>• Complimentary Express Shipping on orders over $500.</p>
                  <p>• Signature required upon delivery for full value protection.</p>
                </div>
              )}
            </div>

            {/* Care & Returns Accordion */}
            <div className="border border-[#2A2A2D] bg-[#18181A]">
              <button
                onClick={() => setOpenCare(!openCare)}
                className="w-full p-4 flex justify-between items-center text-white font-bold uppercase tracking-wider text-left gap-2"
              >
                <span className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-[#D4AF37] shrink-0" /> 30-Day Concierge Returns
                </span>
                <span className="shrink-0">{openCare ? '-' : '+'}</span>
              </button>
              {openCare && (
                <div className="p-4 pt-0 text-[#A5A5A5] space-y-2 border-t border-[#2A2A2D]/50 leading-relaxed">
                  <p>We accept returns of unworn items in original packaging with tags intact within 30 days.</p>
                  <p>Dry clean only by specialist luxury garment cleaners.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-16 border-t border-[#2A2A2D] space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                Complete The Look
              </span>
              <h2 className="text-2xl font-bold text-white uppercase tracking-tight">
                Related Atelier Pieces
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} onSelect={onSelectProduct} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {recentlyViewed.filter((p) => p.id !== product.id).length > 0 && (
        <section className="pt-12 border-t border-[#2A2A2D] space-y-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">
            Recently Viewed
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {recentlyViewed
              .filter((p) => p.id !== product.id)
              .map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="bg-[#18181A] border border-[#2A2A2D] hover:border-white transition-colors cursor-pointer p-2 space-y-2"
                >
                  <img src={p.images[0]?.url} alt={p.title} className="w-full aspect-[3/4] object-cover" />
                  <h4 className="text-[11px] font-semibold text-white line-clamp-1">{p.title}</h4>
                  <span className="text-[11px] font-bold text-[#D4AF37]">${p.price}</span>
                </div>
              ))}
          </div>
        </section>
      )}
    </div>
  );
};
