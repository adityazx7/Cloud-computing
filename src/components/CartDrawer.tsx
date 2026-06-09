'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    clearCart,
  } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  if (!isCartOpen) return null;

  const total = getCartTotal();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-white shadow-2xl transition-all duration-300 ease-in-out dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Shopping Cart
            </h2>
            <button
              onClick={closeCart}
              className="p-2 -mr-2 text-zinc-400 hover:text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6 space-y-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-zinc-50 dark:bg-zinc-800/50 rounded-full flex items-center justify-center mb-4 border border-dashed border-zinc-200 dark:border-zinc-700">
                  <ShoppingBag className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
                </div>
                <h3 className="text-base font-medium text-zinc-900 dark:text-white">Your cart is empty</h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Add some premium items to your cart to get started.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm shadow-indigo-100 dark:shadow-none"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flow-root">
                <ul className="-my-6 divide-y divide-zinc-100 dark:divide-zinc-800">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex py-6 transition-all duration-200 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10 -mx-4 px-4 rounded-xl">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="ml-4 flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-sm font-medium text-zinc-900 dark:text-white">
                            <h3 className="line-clamp-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                              {product.name}
                            </h3>
                            <p className="ml-4 font-semibold">${(product.price * quantity).toFixed(2)}</p>
                          </div>
                          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                            {product.category}
                          </p>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm">
                          {/* Quantity Selector */}
                          <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-800 p-0.5 shadow-xs">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded-md transition-colors text-zinc-500 dark:text-zinc-400"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded-md transition-colors text-zinc-500 dark:text-zinc-400"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Remove Button */}
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="flex items-center gap-1.5 text-xs font-medium text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-2 py-1.5 rounded-lg transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="border-t border-zinc-100 dark:border-zinc-800 py-6 px-4 sm:px-6 bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-xs">
              <div className="flex justify-between text-base font-semibold text-zinc-900 dark:text-white">
                <p>Subtotal</p>
                <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                  ${total.toFixed(2)}
                </p>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={() => {
                    alert('Proceeding to checkout! (Simulated API call)');
                    clearCart();
                    closeCart();
                  }}
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-xl shadow-lg shadow-indigo-600/10 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-hidden transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full flex items-center justify-center px-6 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 bg-white hover:bg-zinc-50 dark:bg-transparent dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
