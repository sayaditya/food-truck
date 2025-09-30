import React from 'react';
import type { Product } from '../types';

interface MenuItemProps {
  product: Product;
  quantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (newQuantity: number) => void;
}

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
    </svg>
);

const MinusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z" clipRule="evenodd" />
    </svg>
);


export const MenuItem: React.FC<MenuItemProps> = ({ product, quantity, onAddToCart, onUpdateQuantity }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <img className="w-full h-48 object-cover" src={product.imageUrl} alt={product.name} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
        <p className="text-slate-600 mt-2 flex-grow">{product.description}</p>
        <div className="flex justify-between items-center mt-6">
          <span className="text-2xl font-black text-slate-900">${product.price.toFixed(2)}</span>
          {quantity === 0 ? (
            <button
              onClick={() => onAddToCart(product)}
              aria-label={`Add ${product.name} to cart`}
              className="flex items-center justify-center gap-2 bg-orange-500 text-white font-bold py-2 px-4 rounded-full shadow-md hover:bg-orange-600 transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
            >
              <PlusIcon className="w-5 h-5"/>
              <span>Add</span>
            </button>
          ) : (
            <div className="flex items-center justify-center gap-1 bg-orange-500 rounded-full shadow-md text-white font-bold">
                <button
                    onClick={() => onUpdateQuantity(quantity - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-orange-600 transition-colors duration-200"
                >
                   <MinusIcon className="w-5 h-5"/>
                </button>
                <span className="text-lg w-8 text-center" aria-live="polite">{quantity}</span>
                <button
                    onClick={() => onUpdateQuantity(quantity + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-orange-600 transition-colors duration-200"
                >
                    <PlusIcon className="w-5 h-5"/>
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};