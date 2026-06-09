'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { ShoppingBag, Search, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { getCartCount, openCart } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = mounted ? getCartCount() : 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white shadow-md shadow-indigo-200 dark:shadow-none group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent tracking-tight">
            AuraShop
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Shop All</a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">New Arrivals</a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Categories</a>
          <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Deals</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Search bar simulation */}
          <div className="hidden sm:flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 rounded-full px-3 py-1.5 w-48 focus-within:w-64 transition-all duration-300">
            <Search className="w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent border-0 text-xs w-full focus:outline-hidden focus:ring-0 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400"
              disabled
            />
          </div>

          {/* Cart Icon trigger */}
          <button
            onClick={openCart}
            className="relative p-2.5 rounded-full border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 shadow-xs flex items-center justify-center cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-zinc-950 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
