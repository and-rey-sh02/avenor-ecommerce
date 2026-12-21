import jsPDF from 'jspdf';
import { Order } from '../types';

export function generateOrderReceiptPDF(order: Order) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Background Dark Theme Header Box
  doc.setFillColor(15, 15, 16); // #0F0F10
  doc.rect(0, 0, pageWidth, 45, 'F');

  // Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('AVENOR', 20, 22);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(212, 175, 55); // Gold accent #D4AF37
  doc.text('PREMIUM FASHION RECEIPT', 20, 30);

  doc.setTextColor(165, 165, 165);
  doc.text(`Order #: ${order.orderNumber}`, pageWidth - 20, 22, { align: 'right' });
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, pageWidth - 20, 30, { align: 'right' });

  y = 55;

  // Customer Details Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 15, 16);
  doc.text('Customer & Delivery Details', 20, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`Name: ${order.customer.fullName}`, 20, y);
  doc.text(`Email: ${order.customer.email}`, 110, y);
  y += 6;
  doc.text(`Phone: ${order.customer.phone}`, 20, y);
  doc.text(`City / Country: ${order.customer.city}, ${order.customer.country}`, 110, y);
  y += 6;
  doc.text(`Address: ${order.customer.address}, ${order.customer.zip}`, 20, y);
  y += 12;

  // Table Line Separator
  doc.setDrawColor(220, 220, 220);
  doc.setLineWidth(0.5);
  doc.line(20, y, pageWidth - 20, y);
  y += 8;

  // Items Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 15, 16);
  doc.text('Item Description', 20, y);
  doc.text('Size / Color', 100, y);
  doc.text('Qty', 145, y, { align: 'center' });
  doc.text('Price', pageWidth - 20, y, { align: 'right' });
  y += 5;

  doc.setDrawColor(15, 15, 16);
  doc.line(20, y, pageWidth - 20, y);
  y += 8;

  // Items Rows
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(50, 50, 50);

  order.items.forEach((item) => {
    // Check page height limit
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    doc.text(item.title, 20, y);
    doc.text(`${item.size} / ${item.color}`, 100, y);
    doc.text(item.quantity.toString(), 145, y, { align: 'center' });
    doc.text(`$${(item.price * item.quantity).toLocaleString()}`, pageWidth - 20, y, { align: 'right' });
    y += 8;
  });

  y += 5;
  doc.setDrawColor(220, 220, 220);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Summary Breakdown
  const rightX = pageWidth - 20;

  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 120, y);
  doc.text(`$${order.subtotal.toLocaleString()}`, rightX, y, { align: 'right' });
  y += 6;

  doc.text('Shipping:', 120, y);
  doc.text(order.shippingFee === 0 ? 'Complimentary' : `$${order.shippingFee}`, rightX, y, { align: 'right' });
  y += 8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 15, 16);
  doc.text('Total Paid:', 120, y);
  doc.text(`$${order.total.toLocaleString()}`, rightX, y, { align: 'right' });
  y += 20;

  // Footer Note
  doc.setFillColor(245, 245, 247);
  doc.rect(20, y, pageWidth - 40, 25, 'F');

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('Thank you for choosing AVENOR. Your order is being prepared with precision.', pageWidth / 2, y + 10, { align: 'center' });
  doc.text('For assistance, contact concierge@avenor.com | www.avenor-fashion.com', pageWidth / 2, y + 17, { align: 'center' });

  // Save the PDF
  doc.save(`AVENOR_Receipt_${order.orderNumber}.pdf`);
}
