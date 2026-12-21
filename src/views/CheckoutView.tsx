import React, { useState } from 'react';
import { ShieldCheck, Lock, CreditCard, ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { z } from 'zod';
import { useCartStore } from '../store/useCartStore';
import { CustomerInfo, Order } from '../types';

interface CheckoutViewProps {
  onNavigate: (view: string, params?: Record<string, any>) => void;
  onOrderCompleted: (order: Order) => void;
}

const customerSchema = z.object({
  fullName: z.string().min(2, 'Full Name is required'),
  email: z.string().email('Valid Email is required'),
  phone: z.string().min(6, 'Valid Phone Number is required'),
  country: z.string().min(2, 'Country is required'),
  city: z.string().min(2, 'City is required'),
  address: z.string().min(5, 'Delivery Address is required'),
  zip: z.string().min(3, 'ZIP/Postal code is required'),
  notes: z.string().optional(),
});

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  onNavigate,
  onOrderCompleted,
}) => {
  const cart = useCartStore((state) => state.cart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const placeOrder = useCartStore((state) => state.placeOrder);

  const subtotal = getSubtotal();
  const shippingFee = subtotal > 500 ? 0 : 25;
  const total = subtotal + shippingFee;

  const [formData, setFormData] = useState<CustomerInfo>({
    fullName: '',
    email: '',
    phone: '',
    country: 'United States',
    city: '',
    address: '',
    zip: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const result = customerSchema.safeParse(formData);

    if (!result.success) {
      const formatted: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          formatted[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(formatted);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = placeOrder(formData);
      setIsSubmitting(false);
      onOrderCompleted(order);
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-28 pb-20 max-w-xl mx-auto px-6 text-center space-y-6">
        <h2 className="text-2xl font-bold text-white uppercase">Your Bag is Empty</h2>
        <p className="text-xs text-[#A5A5A5]">Please add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => onNavigate('catalog')}
          className="px-8 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest"
        >
          Browse Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-6">
        <button
          onClick={() => onNavigate('cart')}
          className="text-xs text-[#A5A5A5] hover:text-white uppercase tracking-wider font-semibold flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Bag
        </button>
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" /> Encrypted Checkout
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-8">
          {/* Contact Info */}
          <div className="bg-[#18181A] border border-[#2A2A2D] p-6 space-y-4">
            <h2 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A2A2D] pb-3">
              1. Contact Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Alexander Vance"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.fullName && <span className="text-[10px] text-red-400">{errors.fullName}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="alexander@domain.com"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.email && <span className="text-[10px] text-red-400">{errors.email}</span>}
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 019-2831"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.phone && <span className="text-[10px] text-red-400">{errors.phone}</span>}
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-[#18181A] border border-[#2A2A2D] p-6 space-y-4">
            <h2 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A2A2D] pb-3">
              2. Shipping Address
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 md:col-span-2">
                <label
                  htmlFor="checkout-country"
                  className="text-[11px] text-[#A5A5A5] uppercase font-semibold block"
                >
                  Country *
                </label>
                <div className="relative">
                  <select
                    id="checkout-country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="appearance-none rounded-none w-full bg-[#0F0F10] border border-[#2A2A2D] pl-3 pr-12 py-2 text-xs text-white outline-none focus:border-white cursor-pointer"
                  >
                    <option value="United States">United States</option>
                    <option value="France">France</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Italy">Italy</option>
                    <option value="Germany">Germany</option>
                    <option value="Japan">Japan</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Switzerland">Switzerland</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-[18px] h-[18px] text-[#A5A5A5] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street address, apartment, suite"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.address && <span className="text-[10px] text-red-400">{errors.address}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="New York / Paris"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.city && <span className="text-[10px] text-red-400">{errors.city}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-[#A5A5A5] uppercase font-semibold">ZIP / Postal Code *</label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleInputChange}
                  placeholder="10001"
                  className="w-full bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                {errors.zip && <span className="text-[10px] text-red-400">{errors.zip}</span>}
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="bg-[#18181A] border border-[#2A2A2D] p-6 space-y-4">
            <h2 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#2A2A2D] pb-3">
              3. Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  paymentMethod === 'card'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#0F0F10] text-[#A5A5A5] border-[#2A2A2D]'
                }`}
              >
                <CreditCard className="w-4 h-4" /> Credit / Debit Card
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('apple')}
                className={`p-4 border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  paymentMethod === 'apple'
                    ? 'bg-white text-black border-white'
                    : 'bg-[#0F0F10] text-[#A5A5A5] border-[#2A2A2D]'
                }`}
              >
                Apple Pay / Express
              </button>
            </div>

            <p className="text-[11px] text-[#A5A5A5] pt-2">
              Note: Secure demonstration payment gateway. Your order will be placed instantly and an official downloadable PDF receipt will be generated.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-5 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors shadow-2xl flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Processing Order...</span>
            ) : (
              <>
                Confirm Order & Generate PDF Receipt <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Right Summary Sidebar */}
        <div className="lg:col-span-5 bg-[#18181A] border border-[#2A2A2D] p-6 space-y-6 h-fit">
          <h2 className="text-xs font-bold uppercase tracking-widest text-white border-b border-[#2A2A2D] pb-3">
            Bag Items ({cart.length})
          </h2>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-3 pb-3 border-b border-[#2A2A2D]/50">
                <img src={item.product.images[0]?.url} alt={item.product.title} className="w-14 h-18 object-cover bg-[#0F0F10]" />
                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-semibold text-white">{item.product.title}</h4>
                  <span className="text-[10px] text-[#A5A5A5] block">
                    Size: {item.selectedSize} | Qty: {item.quantity}
                  </span>
                  <span className="text-xs font-bold text-[#D4AF37] block">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs border-t border-[#2A2A2D] pt-4">
            <div className="flex justify-between text-[#A5A5A5]">
              <span>Subtotal</span>
              <span className="text-white font-semibold">${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#A5A5A5]">
              <span>Shipping</span>
              <span className="text-white font-semibold">
                {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#2A2A2D]">
              <span>Total Due</span>
              <span className="text-[#D4AF37]">${total.toLocaleString()}</span>
            </div>
          </div>

          <div className="p-3 bg-[#0F0F10] border border-[#2A2A2D] text-[11px] text-[#A5A5A5] space-y-1">
            <div className="flex items-center gap-1.5 text-white font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Authentic Guarantee
            </div>
            <p>Every order is inspected and accompanied by an official AVENOR certificate of authenticity.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
