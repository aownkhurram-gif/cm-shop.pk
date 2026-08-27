import React, { useState } from 'react';
import { X, User, Phone, CheckCircle2, ShieldCheck, ShoppingBag } from 'lucide-react';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserAuthModal: React.FC<UserAuthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone) {
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-black text-white">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#FF6A00]" />
            <h3 className="font-bold text-base">{isLoggedIn ? 'My Account' : 'Customer Sign In'}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {isLoggedIn ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-base">{name || 'Valued Customer'}</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{phone}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-left text-xs space-y-2">
                <div className="flex justify-between font-semibold text-gray-700">
                  <span>Loyalty Status:</span>
                  <span className="text-[#FF6A00]">VIP Member</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Advance Security Level:</span>
                  <span className="text-emerald-600 font-bold">Verified Phone</span>
                </div>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="text-xs text-rose-500 hover:underline font-bold"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="text-center mb-4">
                <h4 className="font-bold text-gray-900 text-sm">Welcome to CM Shop PK</h4>
                <p className="text-xs text-gray-500 mt-0.5">Track your orders & get advance payment receipts</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Your Name (Optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Asad Khan"
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Mobile / WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:border-[#FF6A00] outline-hidden font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF6A00] hover:bg-[#e05d00] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Continue / Sign In
              </button>

              <div className="text-center pt-2">
                <span className="text-[11px] text-gray-400">
                  By continuing, you agree to CM Shop PK's Terms & Return Policies.
                </span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
