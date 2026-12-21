import React, { useState } from 'react';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

interface CartViewProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
}

export const CartView: React.FC<CartViewProps> = ({ onNavigate }) => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = getSubtotal();
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const total = subtotal - discount + shippingFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AVENOR10' || promoCode.trim().toUpperCase() === 'VIP') {
      setPromoApplied(true);
    }
  };

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-10">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-[#2A2A2D] pb-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            Your Selection
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-white uppercase">
            Shopping Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </h1>
        </div>

        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-[#A5A5A5] hover:text-red-400 uppercase tracking-wider"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="bg-[#18181A] border border-[#2A2A2D] p-16 text-center space-y-6 max-w-xl mx-auto">
          <div className="inline-flex items-center justify-center p-4 bg-[#0F0F10] text-[#A5A5A5] rounded-full">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-white uppercase">Your Shopping Bag is Empty</h2>
          <p className="text-xs text-[#A5A5A5] leading-relaxed">
            Explore our latest cashmere coats, tailored wide-leg trousers, and fine footwear silhouettes.
          </p>
          <button
            onClick={() => onNavigate('catalog')}
            className="px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors inline-flex items-center gap-2"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${idx}`}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-[#18181A] border border-[#2A2A2D] gap-6"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]?.url}
                    alt={item.product.title}
                    className="w-20 h-28 object-cover bg-[#0F0F10] border border-[#2A2A2D]"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#A5A5A5] uppercase">
                      {item.product.brand.name}
                    </span>
                    <h3 className="text-sm font-semibold text-white">{item.product.title}</h3>
                    <div className="text-xs text-[#A5A5A5] space-x-3">
                      <span>Size: <strong className="text-white">{item.selectedSize}</strong></span>
                      <span>Color: <strong className="text-white">{item.selectedColor}</strong></span>
                    </div>
                    <span className="text-xs text-white font-bold block pt-1">
                      ${item.product.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Quantity & Controls */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-[#2A2A2D]">
                  <div className="flex items-center border border-[#2A2A2D] bg-[#0F0F10]">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize, -1)}
                      className="px-3 py-1 text-white hover:bg-[#2A2A2D] text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs text-white font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize, 1)}
                      className="px-3 py-1 text-white hover:bg-[#2A2A2D] text-xs font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[80px]">
                    <span className="text-sm font-bold text-white block">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                    className="p-2 text-[#A5A5A5] hover:text-red-400 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 text-xs text-[#A5A5A5] hover:text-white uppercase tracking-wider font-semibold pt-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
            </button>
          </div>

          {/* Order Summary Box */}
          <div className="lg:col-span-4 bg-[#18181A] border border-[#2A2A2D] p-6 space-y-6 h-fit">
            <h2 className="text-sm font-bold uppercase tracking-widest text-white border-b border-[#2A2A2D] pb-4">
              Order Summary
            </h2>

            {/* Promo code form */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <span className="text-[11px] text-[#A5A5A5]">Promo Code (Try AVENOR10)</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="AVENOR10"
                  className="bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white uppercase outline-none flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0F0F10] border border-[#2A2A2D] text-xs font-bold uppercase text-white hover:border-white transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <span className="text-[11px] text-[#D4AF37] font-bold block">
                  10% VIP Privilege Discount Applied!
                </span>
              )}
            </form>

            <div className="space-y-3 text-xs border-t border-[#2A2A2D] pt-4">
              <div className="flex justify-between text-[#A5A5A5]">
                <span>Subtotal</span>
                <span className="text-white font-semibold">${subtotal.toLocaleString()}</span>
              </div>

              {promoApplied && (
                <div className="flex justify-between text-[#D4AF37]">
                  <span>VIP Discount</span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-[#A5A5A5]">
                <span>Worldwide Express Shipping</span>
                <span className="text-white font-semibold">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                </span>
              </div>

              <div className="flex justify-between text-sm font-bold text-white pt-3 border-t border-[#2A2A2D]">
                <span>Total</span>
                <span className="text-[#D4AF37]">${total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2 shadow-xl"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <div className="space-y-2 pt-2 border-t border-[#2A2A2D] text-[11px] text-[#A5A5A5]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D4AF37]" /> Express Dispatch within 24 Hours
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Encrypted SSL Payment
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
