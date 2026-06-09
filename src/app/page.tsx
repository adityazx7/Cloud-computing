import ProductGrid from '../components/ProductGrid';
import { Sparkles, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800 py-16 sm:py-24">
        {/* Ambient Gradient Background */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-30">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-300 dark:bg-indigo-900/50 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-pink-200 dark:bg-pink-900/30 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-150 dark:border-indigo-900/60 text-xs font-semibold text-indigo-750 dark:text-indigo-400">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-450 animate-pulse" />
            Curated Collection
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-none max-w-3xl mx-auto">
            Design-driven essentials for the modern lifestyle.
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Meticulously engineered products that seamlessly blend aesthetic simplicity with peak everyday performance.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3.5 p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
            <Truck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <div className="text-left">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">Free Express Shipping</h4>
              <p className="text-xs text-zinc-400 dark:text-zinc-500">On all orders above $100</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3.5 p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
            <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <div className="text-left">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">2-Year Full Warranty</h4>
              <p className="text-xs text-zinc-400 dark:text-zinc-500">Premium guarantee on all electronics</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3.5 p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/20 transition-colors">
            <RotateCcw className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <div className="text-left">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">Hassle-Free Returns</h4>
              <p className="text-xs text-zinc-400 dark:text-zinc-500">30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Component */}
      <ProductGrid />
    </div>
  );
}
