import React, { useState, useEffect } from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  total: string;
  isLoggedIn: boolean;
}

const CreditCardIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h15a3 3 0 003-3V6.75a3 3 0 00-3-3h-15z" /><path fill="#fff" d="M21 9a.75.75 0 00-.75-.75h-16.5a.75.75 0 000 1.5H21A.75.75 0 0021 9z" /></svg>);
const LockIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}><path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" /></svg>);

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onConfirm, total, isLoggedIn }) => {
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if(isOpen) {
            setError(null);
        }
    }, [isOpen]);

    const handlePay = async () => {
        if (!isLoggedIn) return;
        setError(null);
        try {
            await onConfirm();
        } catch(err) {
            setError(err.message || "An unexpected error occurred.");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-full transform transition-all scale-95 opacity-0 animate-fade-in-up" onClick={(e) => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Checkout</h2>
                        <p className="text-slate-500">Enter payment details to complete your order.</p>
                    </div>
                     <CreditCardIcon className="w-10 h-10 text-slate-400" />
                </div>
                
                <div className="space-y-4 my-6">
                    <div>
                        <label htmlFor="card-number" className="block text-sm font-medium text-slate-700">Card Number</label>
                        <input type="text" id="card-number" disabled className="mt-1 block w-full bg-slate-100 border-slate-300 rounded-md shadow-sm cursor-not-allowed" placeholder="**** **** **** 1234" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="expiry-date" className="block text-sm font-medium text-slate-700">Expiry Date</label>
                            <input type="text" id="expiry-date" disabled className="mt-1 block w-full bg-slate-100 border-slate-300 rounded-md shadow-sm cursor-not-allowed" placeholder="MM / YY" />
                        </div>
                        <div>
                            <label htmlFor="cvc" className="block text-sm font-medium text-slate-700">CVC</label>
                            <input type="text" id="cvc" disabled className="mt-1 block w-full bg-slate-100 border-slate-300 rounded-md shadow-sm cursor-not-allowed" placeholder="***" />
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex justify-between items-center mb-6">
                    <span className="font-semibold text-slate-600">Order Total:</span>
                    <span className="text-2xl font-black text-slate-900">${total}</span>
                </div>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4 text-center" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                <button
                    onClick={handlePay}
                    disabled={!isLoggedIn}
                    className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-opacity-50 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                    {!isLoggedIn ? (
                        <span>Login to Place Order</span>
                    ) : (
                        <><LockIcon className="w-5 h-5" /><span>Pay ${total} Securely</span></>
                    )}
                </button>
                 <button onClick={onClose} className="w-full text-slate-600 font-semibold py-2 px-4 rounded-lg mt-3 hover:bg-slate-100 transition-colors duration-200">
                    Cancel
                </button>
            </div>
             <style>{`@keyframes fadeInUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }`}</style>
        </div>
    );
};