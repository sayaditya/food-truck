import React from 'react';
import type { User } from '../types';

const FlameIcon: React.FC<{className?: string}> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071 1.052A9.75 9.75 0 0110.305 8.25a.75.75 0 001.071 1.052 8.25 8.25 0 00-2.5-5.013.75.75 0 00-1.072-1.052c-3.136 2.68-4.852 6.54-4.852 10.74 0 5.42 4.022 9.928 9.02 10.706a.75.75 0 00.92-.663c.068-1.21.37-3.22.828-5.467a.75.75 0 00-.23-1.123 6.75 6.75 0 01-2.072-5.488c0-3.35.92-6.09 2.502-8.055z" clipRule="evenodd" /><path d="M15.331 8.25a.75.75 0 00-1.071-1.052 8.25 8.25 0 012.502 5.013.75.75 0 001.072 1.052c.288-1.503.435-3.32.435-5.488 0-4.2-1.716-8.06-4.852-10.74a.75.75 0 00-1.071 1.052A9.75 9.75 0 0115.331 8.25z" /></svg>);
const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 005.16-4.053l.048-.062a11.178 11.178 0 002.16-5.053C21 8.283 18.92 2.25 12 2.25S3 8.283 3 13.243a11.178 11.178 0 002.16 5.053l.048.062a16.975 16.975 0 005.16 4.053zM12 15a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" /></svg>);
const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" /></svg>);

interface HeaderProps {
  // FIX: Added user prop to resolve type mismatch from App.tsx.
  user: User | null;
  onShowAccount: () => void;
  onFindTruck: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onShowAccount, onFindTruck }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-30">
      <div className="container mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
         <div className="flex items-center">
            <FlameIcon className="w-8 h-8 text-orange-500 mr-3" />
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            The Rolling Feast
            </h1>
         </div>
         <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={onFindTruck} 
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Find the truck"
            >
              <MapPinIcon className="w-6 h-6 text-slate-600" />
            </button>
            <button 
              onClick={onShowAccount} 
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Open account menu"
            >
              <UserCircleIcon className="w-6 h-6 text-slate-600" />
            </button>
         </div>
      </div>
    </header>
  );
};