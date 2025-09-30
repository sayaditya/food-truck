import React, { useState, useCallback, useMemo } from 'react';
import type { CartItem as CartItemType, Product } from '../types';
import { CartItem } from './CartItem';
import { getMealSuggestion } from '../services/geminiService';
import { Spinner } from './Spinner';

interface CartProps {
  cartItems: CartItemType[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onPlaceOrder: () => void;
  total: string;
  menu: Product[]; // Menu is now passed as a prop
}

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-4.131A15.838 15.838 0 016.382 15H2.25a.75.75 0 01-.75-.75 6.75 6.75 0 017.815-6.666zM15 6.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" clipRule="evenodd" />
      <path d="M5.26 17.242a.75.75 0 10-1.06-1.06 7.5 7.5 0 0110.607-10.607.75.75 0 101.06 1.06 6 6 0 00-8.485 8.485z" />
    </svg>
);

const ChevronUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z" clipRule="evenodd" /></svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
);

const ShoppingBagIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.763.746-1.858 1.705L3.11 15.939a2.25 2.25 0 002.24 2.561h13.302a2.25 2.25 0 002.24-2.56l-.546-7.484A1.875 1.875 0 0018.487 6.75H16.5V6a4.5 4.5 0 00-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
);

export const Cart: React.FC<CartProps> = ({ cartItems, onUpdateQuantity, onPlaceOrder, total, menu }) => {
    const [suggestion, setSuggestion] = useState<string>('');
    const [isLoadingSuggestion, setIsLoadingSuggestion] = useState<boolean>(false);
    const [isExpanded, setIsExpanded] = useState<boolean>(false);

    const handleGetSuggestion = useCallback(async () => {
        setIsLoadingSuggestion(true);
        setSuggestion('');
        const itemNames = cartItems
            .filter(item => !menu.find(mi => mi.id === item.id)?.category.includes('Drink'))
            .map(item => item.name);
        // Pass the dynamically loaded menu to the service
        const result = await getMealSuggestion(itemNames, menu);
        setSuggestion(result);
        setIsLoadingSuggestion(false);
    }, [cartItems, menu]);
    
    const itemCount = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    }, [cartItems]);
    
    if (!isExpanded) {
        return (
            <div className="bg-white rounded-xl shadow-2xl p-4 transition-all duration-300">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <ShoppingBagIcon className="w-6 h-6 text-slate-700"/>
                        <div>
                            <p className="font-semibold text-slate-800">{itemCount} {itemCount > 1 ? 'items' : 'item'}</p>
                            <p className="text-xl font-black text-slate-900">${total}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsExpanded(true)}
                        className="flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-3 px-5 rounded-lg shadow-md hover:bg-slate-700 transition-all duration-200 transform hover:-translate-y-0.5"
                        aria-label="View your order details"
                    >
                        <span>View Order</span>
                        <ChevronUpIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <div className="bg-white rounded-xl shadow-2xl p-6 transition-all duration-300 max-h-[70vh] flex flex-col">
            <div className="flex-shrink-0 flex justify-between items-center border-b pb-4 mb-4">
                <h2 className="text-2xl font-bold text-slate-900">Your Order</h2>
                <button 
                    onClick={() => setIsExpanded(false)} 
                    className="p-1 rounded-full hover:bg-slate-100"
                    aria-label="Collapse order view"
                >
                    <ChevronDownIcon className="w-6 h-6 text-slate-600"/>
                </button>
            </div>
            
            <div className="flex-1 overflow-y-auto -mr-4 pr-4">
                <div className="space-y-4">
                    {cartItems.map(item => (
                        <CartItem key={item.instanceId} item={item} onUpdateQuantity={onUpdateQuantity} />
                    ))}
                </div>
                
                <div className="border-t mt-6 pt-6">
                    <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <SparklesIcon className="w-5 h-5 text-orange-500"/>
                        Chef's Suggestion
                    </h3>
                    {isLoadingSuggestion ? (
                        <div className="flex items-center justify-center p-4">
                            <Spinner/>
                            <span className="ml-2 text-slate-500">Thinking of a perfect pairing...</span>
                        </div>
                    ) : suggestion ? (
                        <p className="text-sm text-slate-600 bg-orange-50 border border-orange-200 rounded-lg p-3 italic">"{suggestion}"</p>
                    ) : (
                        <button onClick={handleGetSuggestion} className="w-full text-sm bg-orange-100 text-orange-800 font-semibold py-2 px-4 rounded-lg hover:bg-orange-200 transition-colors duration-200">
                            Ask the Chef for a Pairing!
                        </button>
                    )}
                </div>
            </div>

            <div className="flex-shrink-0 border-t pt-4 mt-6">
                <div className="flex justify-between items-center text-lg font-bold text-slate-900 mt-2">
                    <span>Total</span>
                    <span>${total}</span>
                </div>
                <button
                    onClick={onPlaceOrder}
                    className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-lg mt-6 hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-opacity-50"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
};
