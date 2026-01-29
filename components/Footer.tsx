"use client";

import { Facebook, Instagram, Twitter, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-white/10 py-24 px-6 md:px-12 text-white font-inter">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-1 flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-orange-400 fill-orange-400/20" />
            <span className="text-xl font-syne font-black bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent uppercase tracking-widest">
              Kenzy Mart
            </span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed font-medium">
            Redefining the liquid experience. From the orchard to your glass, we preserve the soul of the fruit through cold-pressed science.
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-500 text-gray-400">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-syne font-black mb-8 uppercase tracking-[0.3em] text-[10px] text-orange-500">Inventory</h4>
          <ul className="space-y-5 text-[11px] uppercase tracking-widest font-bold text-gray-500">
            {["Single Harvest", "Subscription", "Gift Sets", "Equipment"].map((item) => (
              <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-syne font-black mb-8 uppercase tracking-[0.3em] text-[10px] text-orange-500">Concierge</h4>
          <ul className="space-y-5 text-[11px] uppercase tracking-widest font-bold text-gray-500">
            {["Sourcing Map", "Express Shipping", "Wholesale", "Contact"].map((item) => (
              <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-syne font-black mb-8 uppercase tracking-[0.3em] text-[10px] text-orange-500">Newsletter</h4>
          <p className="text-gray-500 text-sm mb-8 font-medium">Join the circle for exclusive early harvest access.</p>
          <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1.5 focus-within:border-orange-500/50 transition-all">
            <input
              type="text"
              placeholder="Private Email"
              className="bg-transparent px-4 py-2 text-xs w-full focus:outline-none text-white placeholder:text-gray-600 font-bold uppercase tracking-widest"
            />
            <button className="bg-orange-500 px-6 py-3 rounded-xl font-syne font-black text-[10px] uppercase tracking-widest hover:bg-orange-400 transition-all shadow-lg active:scale-95">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.4em] font-bold text-gray-600 gap-6">
        <span>© 2026 Nano Banana Beverages. Pure by Design.</span>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
