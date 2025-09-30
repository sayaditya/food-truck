import React from 'react';
import type { CartItem as CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (instanceId: string, newQuantity: number) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity }) => {
  return (
    <div className="flex items-start justify-between">
      <div className="flex items-start gap-3">
        <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
        <div>
          <p className="font-bold text-slate-800">{item.name}</p>
          <p className="text-sm text-slate-500">${item.customizedPrice.toFixed(2)}</p>
          {item.customizations.length > 0 && (
            <div className="mt-1">
              {item.customizations.map(cust => (
                <p key={cust.id} className="text-xs text-slate-500 leading-tight">
                  &bull; {cust.name} {cust.price > 0 ? `(+$${cust.price.toFixed(2)})` : ''}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => onUpdateQuantity(item.instanceId, item.quantity - 1)}
          className="w-7 h-7 bg-slate-200 rounded-full font-bold text-slate-700 hover:bg-slate-300 transition"
        >
          -
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.instanceId, item.quantity + 1)}
          className="w-7 h-7 bg-slate-200 rounded-full font-bold text-slate-700 hover:bg-slate-300 transition"
        >
          +
        </button>
      </div>
    </div>
  );
};