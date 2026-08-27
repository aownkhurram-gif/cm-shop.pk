import React, { useState } from 'react';
import { 
  X, CheckCircle, ShieldCheck, Truck, AlertCircle, 
  CreditCard, Smartphone, Banknote, ArrowRight, MessageSquare, ShoppingBag
} from 'lucide-react';
import { CartItem, OrderDetails } from '../types';
import { PAKISTAN_CITIES } from '../data/mockData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: (order: OrderDetails) => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(PAKISTAN_CITIES[0] || 'Khushab');
  const [customCity, setCustomCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'jazzcash' | 'easypaisa'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = 199;
  const total = subtotal + deliveryFee;
  const advanceRequired = 500;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) {
      alert('Please fill out all required fields (Name, Phone Number, Address)');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `CMSHOP-${Math.floor(100000 + Math.random() * 900000)}`;
      const resolvedCity = city === 'Other City' ? customCity : city;
      
      const newOrder: OrderDetails = {
        orderId,
        customerName: fullName,
        phone,
        city: resolvedCity,
        address,
        notes,
        paymentMethod,
        items: [...cartItems],
        subtotal,
        deliveryCharge: deliveryFee,
        advanceRequired,
        total,
        status: 'pending_advance',
        createdAt: new Date().toLocaleString()
      };

      setCompletedOrder(newOrder);
      setIsSubmitting(false);
      onClearCart();
      onOrderSuccess(newOrder);
    }, 800);
  };

  const handleWhatsAppConfirm = () => {
    if (!completedOrder) return;
    const itemsList = completedOrder.items.map(i => `• ${i.quantity}x ${i.product.title} (Rs. ${i.product.price * i.quantity})`).join('\n');
    const text = `*New Order Confirmation - ${completedOrder.orderId}*\n\n*Name:* ${completedOrder.customerName}\n*Phone:* ${completedOrder.phone}\n*City:* ${completedOrder.city}\n*Address:* ${completedOrder.address}\n*Payment:* ${completedOrder.paymentMethod.toUpperCase()}\n\n*Items Ordered:*\n${itemsList}\n\n*Subtotal:* Rs. ${completedOrder.subtotal}\n*Delivery:* Rs. ${completedOrder.deliveryCharge}\n*Total:* Rs. ${completedOrder.total}\n*Advance Payable:* Rs. ${completedOrder.advanceRequired}\n\nPlease share your JazzCash/Easypaisa account details for the Rs.500 advance payment.`;
    window.open(`https://wa.me/923000000000?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-gray-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between bg-black text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF6A00]" />
            <h2 className="font-bold text-base sm:text-lg">
              {completedOrder ? 'Order Placed Successfully!' : 'Checkout & Confirm Order'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1">
          
          {completedOrder ? (
            /* Order Success View */
            <div className="text-center py-4 space-y-6 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Order Received #{completedOrder.orderId}
                </span>
                <h3 className="text-2xl font-black text-gray-900 mt-1">
                  Thank You, {completedOrder.customerName}!
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-2">
                  Your order has been booked. To dispatch your parcel via courier, please send <strong>Rs.500 advance</strong> to confirm your address.
                </p>
              </div>

              {/* Advance Account Box */}
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-left space-y-2">
                <div className="text-xs font-bold text-orange-950 uppercase tracking-wide flex items-center justify-between">
                  <span>How to Pay Rs.500 Advance:</span>
                  <span className="bg-[#FF6A00] text-white px-2 py-0.5 rounded text-[10px]">Required</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-800">
                  <div className="bg-white p-2.5 rounded-lg border border-orange-100">
                    <strong className="text-rose-600">JazzCash Account:</strong>
                    <p className="font-mono text-sm font-bold text-gray-900 mt-0.5">0300-1234567</p>
                    <span className="text-[10px] text-gray-500">Title: CM Shop PK</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-orange-100">
                    <strong className="text-emerald-600">Easypaisa Account:</strong>
                    <p className="font-mono text-sm font-bold text-gray-900 mt-0.5">0345-1234567</p>
                    <span className="text-[10px] text-gray-500">Title: CM Shop PK</span>
                  </div>
                </div>
                <p className="text-[11px] text-orange-900">
                  Remaining amount of <strong>Rs. {(completedOrder.total - 500).toLocaleString()}</strong> will be collected in cash at your doorstep upon parcel delivery.
                </p>
              </div>

              {/* Order Summary Box */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-left text-xs space-y-1.5">
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Address:</span>
                  <span className="font-medium text-gray-900">{completedOrder.address}, {completedOrder.city}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Contact Phone:</span>
                  <span className="font-medium text-gray-900">{completedOrder.phone}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Total Amount (incl. Rs.199 delivery):</span>
                  <span className="font-bold text-gray-900">Rs. {completedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleWhatsAppConfirm}
                  className="w-full bg-[#25D366] hover:bg-[#1eb956] text-white py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Send Receipt / Confirm on WhatsApp</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2.5 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Form: Customer details */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b pb-2 border-gray-100">
                  1. Shipping Information
                </h3>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Muhammad Ali"
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number (WhatsApp Active) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden font-mono"
                  />
                </div>

                {/* City Dropdown with Pakistan Cities */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    City (Pakistan) *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden font-medium"
                  >
                    {PAKISTAN_CITIES.map((c, idx) => (
                      <option key={idx} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {city === 'Other City' && (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Enter Your City Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="Enter city or district"
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden"
                    />
                  </div>
                )}

                {/* Complete Address */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Complete Street Address (House/Shop #, Street, Mohallah/Area) *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. House # 12, Street 4, Near Bilal Masjid, Khushab"
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">
                    Order Instructions / Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call before delivery"
                    className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:border-[#FF6A00] outline-hidden"
                  />
                </div>

                {/* Payment Method Selector */}
                <div className="pt-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b pb-2 border-gray-100 mb-2.5">
                    2. Payment Method
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* COD */}
                    <label className={`flex flex-col p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'cod' ? 'border-[#FF6A00] bg-orange-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="sr-only"
                      />
                      <Banknote className="w-5 h-5 text-[#FF6A00] mb-1.5" />
                      <span className="text-xs font-bold text-gray-900">Cash on Delivery</span>
                      <span className="text-[10px] text-gray-500 mt-0.5">Rs.500 Advance + Rest COD</span>
                    </label>

                    {/* JazzCash */}
                    <label className={`flex flex-col p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'jazzcash' ? 'border-[#FF6A00] bg-orange-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'jazzcash'}
                        onChange={() => setPaymentMethod('jazzcash')}
                        className="sr-only"
                      />
                      <Smartphone className="w-5 h-5 text-rose-600 mb-1.5" />
                      <span className="text-xs font-bold text-gray-900">JazzCash</span>
                      <span className="text-[10px] text-gray-500 mt-0.5">Direct Mobile Wallet</span>
                    </label>

                    {/* Easypaisa */}
                    <label className={`flex flex-col p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'easypaisa' ? 'border-[#FF6A00] bg-orange-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'easypaisa'}
                        onChange={() => setPaymentMethod('easypaisa')}
                        className="sr-only"
                      />
                      <Smartphone className="w-5 h-5 text-emerald-600 mb-1.5" />
                      <span className="text-xs font-bold text-gray-900">Easypaisa</span>
                      <span className="text-[10px] text-gray-500 mt-0.5">Instant Transfer</span>
                    </label>
                  </div>
                </div>

              </div>

              {/* Right Order Summary & Confirmation Box */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b pb-2 border-gray-200">
                    Order Summary
                  </h3>

                  {/* Items Mini List */}
                  <div className="divide-y divide-gray-200 my-3 max-h-48 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="py-2 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 max-w-[70%]">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-8 h-8 rounded object-cover border border-gray-300 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <span className="truncate font-medium text-gray-800">{item.quantity}x {item.product.title}</span>
                        </div>
                        <span className="font-bold text-gray-900">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  <div className="space-y-2 pt-2 border-t border-gray-200 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Items Subtotal:</span>
                      <span className="font-semibold text-gray-900">Rs. {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery (Courier Nationwide):</span>
                      <span className="font-semibold text-gray-900">Rs. {deliveryFee}</span>
                    </div>
                    
                    <div className="flex justify-between text-xs font-bold text-amber-900 bg-amber-100 p-2 rounded-lg border border-amber-200">
                      <span>Required Advance:</span>
                      <span>Rs. {advanceRequired}</span>
                    </div>

                    <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-200">
                      <span>Grand Total:</span>
                      <span className="text-[#FF6A00]">Rs. {total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Advance Alert Notice */}
                  <div className="mt-4 p-3 bg-white rounded-xl border border-orange-200 text-[11px] text-gray-600 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-[#FF6A00]">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Rs.500 Advance Required</span>
                    </div>
                    <p>
                      To ensure genuine orders and prevent fake courier returns, Rs.500 advance is collected via JazzCash/Easypaisa before parcel dispatch.
                    </p>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="w-full bg-[#FF6A00] hover:bg-[#e05d00] disabled:bg-gray-400 text-white py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <span>Complete & Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

              </div>

            </form>
          )}

        </div>

      </div>

    </div>
  );
};
