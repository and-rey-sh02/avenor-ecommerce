import React from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const wishlistIds = useCartStore((state) => state.wishlist);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  if (!isOpen) return null;

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleMoveToCart = (product: Product) => {
    const availableSize = product.sizes.find((s) => s.available)?.name || 'M';
    addToCart(product, availableSize);
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="bg-[#18181A] border-l border-[#2A2A2D] w-full max-w-md h-full flex flex-col justify-between p-6 luxury-shadow">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#2A2A2D] pb-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">
            Saved Items ({wishlistProducts.length})
          </h2>
          <button onClick={onClose} className="p-2 text-[#A5A5A5] hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20 text-[#A5A5A5] text-xs space-y-2">
              <p>Your wishlist is empty.</p>
              <p className="text-[11px] text-[#A5A5A5]">Save items you desire for future review.</p>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 p-3 bg-[#0F0F10] border border-[#2A2A2D] relative group"
              >
                <img
                  src={product.images[0]?.url}
                  alt={product.title}
                  className="w-20 h-24 object-cover cursor-pointer"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-[#A5A5A5] uppercase">
                      {product.brand.name}
                    </span>
                    <h4
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="text-xs font-semibold text-white cursor-pointer hover:text-[#D4AF37] transition-colors"
                    >
                      {product.title}
                    </h4>
                    <span className="text-xs font-bold text-white block mt-1">
                      ${product.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="text-[11px] font-bold uppercase tracking-wider text-black bg-white px-3 py-1.5 hover:bg-[#D4AF37] transition-colors flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3 h-3" /> Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="text-[#A5A5A5] hover:text-red-400 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#2A2A2D] pt-4">
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#0F0F10] border border-[#2A2A2D] text-xs font-bold uppercase tracking-widest text-[#A5A5A5] hover:text-white transition-colors"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
};
