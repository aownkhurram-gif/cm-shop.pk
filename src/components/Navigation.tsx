import React, { useState } from 'react';
import { ChevronDown, Flame, Sparkles, Zap, Mic, Camera, Sun, Layers, Smartphone, ShieldCheck, X } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface NavigationProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  isMobileNavOpen: boolean;
  onCloseMobileNav: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  selectedCategory,
  onSelectCategory,
  isMobileNavOpen,
  onCloseMobileNav
}) => {
  const [activeHoverMenu, setActiveHoverMenu] = useState<string | null>(null);

  const navItems = [
    { name: "All Categories", icon: Layers, isSpecial: false },
    { name: "Mobile Accessories", icon: Smartphone, isSpecial: false, subitems: ["MagSafe Car Mounts", "Desk Stands", "OTG Adapters", "Screen Protectors"] },
    { name: "Microphones (Boya, Maono)", icon: Mic, isSpecial: true, badge: "HOT", subitems: ["Boya Wireless Mics", "Maono USB Podcasting Mics", "K8/K9 Clip Mics", "iPhone Lightning Mics"] },
    { name: "Tripods & Gimbals (Jmary)", icon: Camera, isSpecial: false, badge: "POPULAR", subitems: ["Jmary Heavy Aluminum Tripods", "3-Axis Gimbal Stabilizers", "Monopods", "Overhead Desktop Rig"] },
    { name: "Lighting", icon: Sun, isSpecial: false, subitems: ["18-inch RGB Ring Lights", "Pocket LED Video Lights", "Studio Softboxes", "Desktop Key Lights"] },
    { name: "Ronin", icon: Zap, isSpecial: false, subitems: ["Ronin 65W GaN Chargers", "Ronin ANC Earbuds", "Ronin Heavy Braided Cables", "Power Banks"] },
    { name: "Smart Gadgets", icon: Sparkles, isSpecial: false, subitems: ["Wireless Earbuds", "Smart Fitness Watches", "Bluetooth Speakers", "Camera Remotes"] },
  ];

  return (
    <>
      {/* Desktop Main Navigation Bar */}
      <nav id="desktop-navbar" className="hidden lg:block bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 py-2">
            
            {/* ALL CATEGORIES Button */}
            <div className="relative group">
              <button
                onClick={() => onSelectCategory('All Categories')}
                className="flex items-center gap-2 text-sm font-bold bg-[#FF6A00] hover:bg-[#e05d00] text-white px-4 py-2 rounded-lg cursor-pointer transition-colors uppercase tracking-tight shadow-xs"
              >
                <Layers className="w-4 h-4" />
                <span>ALL CATEGORIES</span>
              </button>
            </div>

            {/* Nav Category Links */}
            <ul className="flex items-center gap-5 xl:gap-7 text-[13px] font-semibold text-gray-700">
              {navItems.filter(i => i.name !== "All Categories").map((item, idx) => {
                const isSelected = selectedCategory === item.name;

                return (
                  <li
                    key={idx}
                    className="relative group"
                    onMouseEnter={() => setActiveHoverMenu(item.name)}
                    onMouseLeave={() => setActiveHoverMenu(null)}
                  >
                    <button
                      onClick={() => onSelectCategory(item.name)}
                      className={`flex items-center gap-1 py-1 uppercase tracking-tight transition-colors cursor-pointer ${
                        isSelected 
                          ? 'text-[#FF6A00] font-black' 
                          : 'hover:text-[#FF6A00]'
                      }`}
                    >
                      <span>{item.name.replace(/\s*\(.*?\)\s*/g, '')}</span>
                      {item.badge && (
                        <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase animate-pulse ml-0.5">
                          {item.badge}
                        </span>
                      )}
                      {item.subitems && (
                        <ChevronDown className="w-3 h-3 text-gray-400 group-hover:text-[#FF6A00] transition-transform duration-150 group-hover:rotate-180" />
                      )}
                    </button>

                    {/* Mega Menu Dropdown */}
                    {item.subitems && activeHoverMenu === item.name && (
                      <div className="absolute left-0 top-full mt-1 w-80 bg-white border border-gray-200 rounded-xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center justify-between border-b pb-1.5 border-gray-100">
                          <span>{item.name}</span>
                          <span className="text-[#FF6A00] font-semibold text-[10px]">Official Gear</span>
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {item.subitems.map((sub, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => {
                                onSelectCategory(item.name);
                                setActiveHoverMenu(null);
                              }}
                              className="text-left px-3 py-2 text-xs text-gray-700 hover:bg-orange-50 hover:text-[#FF6A00] rounded-lg transition-colors flex items-center justify-between group/sub cursor-pointer"
                            >
                              <span className="font-medium">{sub}</span>
                              <span className="text-[10px] text-gray-400 group-hover/sub:text-[#FF6A00]">View →</span>
                            </button>
                          ))}
                        </div>

                        {/* Mega Menu Footer Promo */}
                        <div className="mt-3 pt-2.5 border-t border-gray-100 bg-orange-50/60 p-2.5 rounded-lg flex items-center justify-between text-[11px]">
                          <span className="text-gray-700 font-medium">⚡ Rs.500 Advance Confirmation</span>
                          <span className="text-[#FF6A00] font-bold">Fast Delivery</span>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}

              {/* HOT DEALS LINK */}
              <li>
                <button
                  onClick={() => onSelectCategory('All Categories')}
                  className="text-red-600 hover:text-red-700 font-black uppercase tracking-tight flex items-center gap-1 animate-pulse cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>HOT DEALS</span>
                </button>
              </li>
            </ul>

          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobileNav}
          />

          {/* Drawer Sheet */}
          <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            {/* Drawer Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-black text-white">
              <div className="flex items-center gap-1 font-bold text-lg">
                <span>CM</span>
                <span className="text-[#FF6A00]">Shop</span>
                <span className="text-xs bg-[#FF6A00] text-white px-1 rounded ml-1">.pk</span>
              </div>
              <button
                onClick={onCloseMobileNav}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Advance Notice Box */}
            <div className="bg-orange-50 p-3 border-b border-orange-100 text-xs text-orange-950 font-medium">
              <div className="flex items-center gap-1.5 font-bold text-[#FF6A00] mb-0.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Notice for Customers</span>
              </div>
              Rs.500/- Advance required for COD order confirmation. Self pickup in Khushab available.
            </div>

            {/* Categories List */}
            <div className="p-4 flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Explore Categories</div>
              <div className="space-y-1">
                {navItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = selectedCategory === item.name || (item.name === "All Categories" && !selectedCategory);

                  return (
                    <div key={idx} className="border-b border-gray-100 pb-1">
                      <button
                        onClick={() => {
                          onSelectCategory(item.name);
                          onCloseMobileNav();
                        }}
                        className={`w-full text-left flex items-center justify-between py-2.5 px-2 rounded-lg text-sm font-semibold ${
                          isSelected ? 'bg-orange-50 text-[#FF6A00]' : 'text-gray-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-[#FF6A00]' : 'text-gray-500'}`} />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="bg-[#FF6A00] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer Contact */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-600 space-y-2">
              <div className="flex items-center gap-2 font-bold text-gray-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Original Products Warranty</span>
              </div>
              <p>District Khushab, Punjab, Pakistan</p>
              <a 
                href="https://wa.me/923000000000" 
                target="_blank" 
                rel="noreferrer"
                className="block text-center w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold"
              >
                WhatsApp Order Support
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
