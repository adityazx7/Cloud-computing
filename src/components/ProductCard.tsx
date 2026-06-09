'use client';

import { Product } from '../services/api';
import { useCartStore } from '../store/useCartStore';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  // Helper to render rating stars
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-700" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-700" />);
      }
    }
    return stars;
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs hover:shadow-lg hover:border-zinc-200 dark:hover:border-zinc-750 transition-all duration-300 font-sans">
      {/* Product Image Wrapper */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-50 dark:bg-zinc-800/40">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-white/90 dark:bg-zinc-900/90 px-2 py-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300 backdrop-blur-xs shadow-xs border border-zinc-100 dark:border-zinc-800">
          {product.category}
        </span>
      </div>

      {/* Info Content */}
      <div className="flex flex-1 flex-col p-5 space-y-3">
        {/* Rating Row */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center">{renderStars(product.rating.rate)}</div>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
            ({product.rating.count})
          </span>
        </div>

        {/* Title & Description */}
        <div className="flex-1 space-y-1.5">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-2 flex items-center justify-between border-t border-zinc-50 dark:border-zinc-800/60">
          <span className="text-lg font-bold text-zinc-950 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-zinc-900 dark:bg-zinc-800 hover:bg-indigo-600 dark:hover:bg-indigo-600 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-indigo-600/10 cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
