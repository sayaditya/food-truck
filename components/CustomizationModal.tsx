import React, { useState, useMemo } from 'react';
import type { Product, CustomizationOption, SelectedCustomization } from '../types';

interface CustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  onAddToCart: (product: Product, customizations: SelectedCustomization[]) => void;
}

const XMarkIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>);

export const CustomizationModal: React.FC<CustomizationModalProps> = ({ isOpen, onClose, product, onAddToCart }) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, CustomizationOption>>({});

  const handleOptionToggle = (option: CustomizationOption) => {
    setSelectedOptions(prev => {
      const newOptions = { ...prev };
      if (newOptions[option.id]) {
        delete newOptions[option.id];
      } else {
        newOptions[option.id] = option;
      }
      return newOptions;
    });
  };

  const currentTotal = useMemo(() => {
    const optionsPrice = Object.values(selectedOptions).reduce((sum, opt) => sum + opt.price, 0);
    return product.price + optionsPrice;
  }, [product, selectedOptions]);

  const handleSubmit = () => {
    const customizations: SelectedCustomization[] = Object.values(selectedOptions).map(opt => ({
        id: opt.id,
        name: opt.name,
        price: opt.price
    }));
    onAddToCart(product, customizations);
    setSelectedOptions({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}>
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover rounded-t-2xl" />
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
              <p className="text-slate-500">{product.customizationOptions?.title}</p>
            </div>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 transition-colors"><XMarkIcon className="w-6 h-6 text-slate-600"/></button>
          </div>
          
          <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {product.customizationOptions?.options.map(option => (
              <label key={option.id} htmlFor={option.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 transition-colors">
                <div>
                  <p className="font-semibold text-slate-800">{option.name}</p>
                  {option.price > 0 && <p className="text-sm text-slate-500">+${option.price.toFixed(2)}</p>}
                </div>
                <input
                  id={option.id}
                  type="checkbox"
                  checked={!!selectedOptions[option.id]}
                  onChange={() => handleOptionToggle(option)}
                  className="h-5 w-5 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
              </label>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-lg mt-6 hover:bg-slate-700 transition-colors duration-200"
          >
            Add to Order - ${currentTotal.toFixed(2)}
          </button>
        </div>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }`}</style>
    </div>
  );
};