import React from 'react';
import { CheckCircle2, Download, ArrowRight, X } from 'lucide-react';
import { Order } from '../types';
import { generateOrderReceiptPDF } from '../lib/pdfGenerator';

interface OrderConfirmationModalProps {
  order: Order | null;
  onClose: () => void;
  onNavigateHome: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  onClose,
  onNavigateHome,
}) => {
  if (!order) return null;

  const handleExportPDF = () => {
    generateOrderReceiptPDF(order);
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#18181A] border border-[#2A2A2D] w-full max-w-xl p-6 md:p-8 rounded-sm luxury-shadow relative space-y-6 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#A5A5A5] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Confirmation Banner */}
        <div className="text-center space-y-3 pt-2">
          <div className="inline-flex items-center justify-center p-3 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">Order Confirmed</h2>
          <p className="text-xs text-[#A5A5A5] max-w-md mx-auto">
            Thank you for choosing <span className="text-white font-semibold">AVENOR</span>. Your order reference is{' '}
            <span className="text-[#D4AF37] font-mono font-bold">{order.orderNumber}</span>.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#0F0F10] border border-[#2A2A2D] p-4 text-xs space-y-3">
          <div className="flex justify-between text-[#A5A5A5] pb-2 border-b border-[#2A2A2D]">
            <span>Delivery To:</span>
            <span className="text-white font-semibold">{order.customer.fullName}</span>
          </div>
          <div className="flex justify-between text-[#A5A5A5] pb-2 border-b border-[#2A2A2D]">
            <span>Address:</span>
            <span className="text-white">
              {order.customer.address}, {order.customer.city}, {order.customer.country}
            </span>
          </div>
          <div className="flex justify-between text-[#A5A5A5] pb-2 border-b border-[#2A2A2D]">
            <span>Contact:</span>
            <span className="text-white">{order.customer.email}</span>
          </div>

          {/* Purchased Items List */}
          <div className="pt-2 space-y-2">
            <span className="font-bold text-white uppercase tracking-wider block">Ordered Items:</span>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-1">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.title} className="w-10 h-12 object-cover" />
                  <div>
                    <span className="text-white font-semibold block">{item.title}</span>
                    <span className="text-[10px] text-[#A5A5A5]">
                      Size: {item.size} | Qty: {item.quantity}
                    </span>
                  </div>
                </div>
                <span className="text-white font-bold">${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#2A2A2D] space-y-1 text-right">
            <div className="text-[#A5A5A5]">Subtotal: ${order.subtotal.toLocaleString()}</div>
            <div className="text-[#A5A5A5]">
              Shipping: {order.shippingFee === 0 ? 'Complimentary' : `$${order.shippingFee}`}
            </div>
            <div className="text-sm font-bold text-white pt-1">
              Total Paid: <span className="text-[#D4AF37]">${order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* PDF Export & Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleExportPDF}
            className="w-full py-3.5 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Download className="w-4 h-4" /> Export PDF Receipt
          </button>

          <button
            onClick={() => {
              onClose();
              onNavigateHome();
            }}
            className="w-full py-3 bg-[#0F0F10] border border-[#2A2A2D] text-[#A5A5A5] hover:text-white font-semibold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1"
          >
            Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
