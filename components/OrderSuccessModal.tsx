import React, { useState, useEffect } from 'react';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>);
const CookingPotIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3V12.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25a3.75 3.75 0 013.75-3.75h.008a3.75 3.75 0 013.742 3.75v3a.75.75 0 01-.75.75h-7.5a.75.75 0 01-.75-.75v-3z" clipRule="evenodd" /></svg>);
const BellIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M12 2.25c-2.429 0-4.82-1.33-7.043-3.94.244.156.486.314.725.48a13.593 13.593 0 014.28 2.623c.343.343.678.697.998 1.058H12a.75.75 0 010 1.5h-.25a2.25 2.25 0 00-2.25 2.25V15h-1.5V9.75a3.75 3.75 0 013.75-3.75H12a9.006 9.006 0 014.02 1.116 13.541 13.541 0 013.34 2.846c.224.225.441.455.65.691 2.61-2.183 3.94-4.872 3.94-7.043 0-1.15-.333-2.28-1-3.25a.75.75 0 00-1.336.634 14.524 14.524 0 00-.73 3.923 15.042 15.042 0 00-3.15-2.23A13.82 13.82 0 0012 2.25zm-6.052 10.432A3.75 3.75 0 014.5 9.75V8.25a.75.75 0 00-1.5 0V9.75a5.25 5.25 0 004.103 5.182.75.75 0 00.147-1.484z" clipRule="evenodd" /></svg>);

const STATUSES = [
  { text: 'Order Received', icon: CheckIcon, duration: 4000 },
  { text: 'In the Kitchen', icon: CookingPotIcon, duration: 8000 },
  { text: 'Ready for Pickup!', icon: BellIcon, duration: Infinity }
];

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ isOpen, onClose, orderId }) => {
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setStatusIndex(0);
      return;
    }

    if (statusIndex < STATUSES.length - 1) {
      const timer = setTimeout(() => {
        setStatusIndex(prev => prev + 1);
      }, STATUSES[statusIndex].duration);
      return () => clearTimeout(timer);
    } else if (statusIndex === STATUSES.length - 1) {
      // Final status, send notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('The Rolling Feast', {
          body: `Your order #${orderId} is ready for pickup!`,
          icon: '/vite.svg',
        });
      }
    }
  }, [isOpen, statusIndex, orderId]);

  if (!isOpen) return null;

  const CurrentIcon = STATUSES[statusIndex].icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}>
        <div className="relative w-20 h-20 mx-auto">
            {STATUSES.map((Status, index) => (
                <Status.icon key={index} className={`w-20 h-20 absolute top-0 left-0 transition-all duration-500 ${statusIndex === index ? 'text-green-500 opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
            ))}
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mt-4">{STATUSES[statusIndex].text}</h2>
        <p className="text-slate-600 mt-2">Your order number:</p>
        <div className="bg-slate-100 text-slate-900 text-2xl font-mono font-bold py-3 px-6 rounded-lg my-6 inline-block">
          {orderId}
        </div>
        
        <div className="w-full bg-slate-200 rounded-full h-2.5 my-6">
            <div className="bg-green-500 h-2.5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${((statusIndex + 1) / STATUSES.length) * 100}%` }}></div>
        </div>

        <button onClick={onClose} className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-lg mt-8 hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-opacity-50">
          Awesome!
        </button>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }`}</style>
    </div>
  );
};