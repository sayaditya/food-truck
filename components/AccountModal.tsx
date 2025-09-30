import React, { useState, useEffect, useCallback } from 'react';
import type { User, Order, Reward } from '../types';

// Icons
const XMarkIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>);
const ArrowRightOnRectangleIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-6a3 3 0 01-3-3V5.25a3 3 0 013-3h6a3 3 0 013 3V9A.75.75 0 0115 9V5.25a1.5 1.5 0 00-1.5-1.5h-6zm10.72 4.72a.75.75 0 011.06 0l3 3a.75.75 0 010 1.06l-3 3a.75.75 0 11-1.06-1.06l1.72-1.72H9a.75.75 0 010-1.5h10.94l-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>);
const GiftIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12.75 1.5a.75.75 0 01.75.75v.75h3.75a3 3 0 013 3v13.5a3 3 0 01-3 3H6.75a3 3 0 01-3-3V6a3 3 0 013-3h3.75V2.25a.75.75 0 01.75-.75h1.5zM12 6a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h.008a.75.75 0 00.75-.75V6.75a.75.75 0 00-.75-.75H12zM6.75 7.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h3V7.5h-3zM17.25 7.5v12h3a1.5 1.5 0 001.5-1.5V9a1.5 1.5 0 00-1.5-1.5h-3z" /></svg>);
const ReceiptIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M4.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 00.75.75h13.5a.75.75 0 00.75-.75V3.75a.75.75 0 000-1.5h-15a.75.75 0 00-.75.75zM15 6a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-.008A.75.75 0 019.75 6h4.5zM15 10.5a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-.008a.75.75 0 01.75-.75h4.5z" clipRule="evenodd" /><path d="M17.25 15a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zM12.75 15a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zM8.25 15a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008z" /></svg>);
const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" /></svg>);
const HomeIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" /><path d="M12 5.432l8.159 8.159c.026.026.05.054.07.084a2.25 2.25 0 01-2.26 3.326c-.807 0-1.558-.342-2.112-.904l-2.913-2.913a.75.75 0 00-1.061 0l-2.913 2.913c-.554.562-1.305.904-2.112.904a2.25 2.25 0 01-2.26-3.326c.02-.03.044-.058.07-.084L12 5.432z" /></svg>);
const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => ( <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.279-.087.431l4.108 7.113a.75.75 0 00.918.461l1.652-.661a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" /></svg>);

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogin: (email: string, password?: string) => Promise<void>;
  onRegister: (user: User) => Promise<void>;
  onLogout: () => Promise<void>;
  onUpdateProfile: (updatedUser: User) => Promise<void>;
  orderHistory: Order[];
  rewards: Reward;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  onRegister,
  onLogout,
  onUpdateProfile,
  orderHistory,
  rewards,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'rewards'>('profile');
  const [isLoginView, setIsLoginView] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  
  // Profile state
  const [profileData, setProfileData] = useState({
      address: '',
      phone: '',
      profilePhoto: '',
  });
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  const handleProfilePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, profilePhoto: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setError(null);
      if (user) {
        setProfileData({
            address: user.address,
            phone: user.phone,
            profilePhoto: user.profilePhoto,
        });
        setActiveTab('profile');
        setIsEditingProfile(false);
      } else {
        setIsLoginView(true);
        setLoginEmail('');
        setLoginPassword('');
        setRegisterEmail('');
        setRegisterPassword('');
      }
    }
  }, [isOpen, user]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await onLogin(loginEmail, loginPassword);
      // Clear fields on successful login to prevent stale data on logout
      setLoginEmail('');
      setLoginPassword('');
    } catch (err: any) {
      setError(err.message || 'Login failed.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!registerPassword) {
        setError('Password is required.');
        return;
    }
    try {
      await onRegister({ email: registerEmail, password: registerPassword, address: '', phone: '', profilePhoto: '' });
      setRegisterEmail('');
      setRegisterPassword('');
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
    }
  };
  
  const handleProfileUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) return;
    try {
        await onUpdateProfile({ ...user, ...profileData });
        setIsEditingProfile(false);
    } catch (err: any) {
        setError(err.message || 'Profile update failed.');
    }
  }

  if (!isOpen) return null;

  const renderRewardProgress = () => {
    return (
      <div className="flex items-center gap-2">
        {Array.from({ length: rewards.goal }).map((_, i) => (
          <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xl ${i < rewards.count ? 'bg-orange-400' : 'bg-slate-200'}`}>
            🍔
          </div>
        ))}
      </div>
    );
  };
  
  const TabButton: React.FC<{
    label: string;
    icon: React.FC<{className?: string}>;
    isActive: boolean;
    onClick: () => void;
  }> = ({ label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`flex-1 py-3 text-sm font-semibold text-center flex items-center justify-center gap-2 border-b-2 transition-colors ${
        isActive
          ? 'text-orange-600 border-orange-600'
          : 'text-slate-500 border-transparent hover:text-slate-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );
  
  const renderLoggedInView = () => user && (
    <div>
        <div className="flex items-center gap-4 mb-6">
            <img src={profileData.profilePhoto || `https://i.pravatar.cc/150?u=${user.email}`} alt="Profile" className="w-16 h-16 rounded-full object-cover" />
            <div>
                <h3 className="text-xl font-bold text-slate-800">Welcome back!</h3>
                <p className="text-slate-500">{user.email}</p>
            </div>
        </div>
        
        <div className="flex border-b border-slate-200 mb-6">
            <TabButton label="Profile" icon={UserCircleIcon} isActive={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            <TabButton label="Orders" icon={ReceiptIcon} isActive={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
            <TabButton label="Rewards" icon={GiftIcon} isActive={activeTab === 'rewards'} onClick={() => setActiveTab('rewards')} />
        </div>
        
        {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded" role="alert"><p>{error}</p></div>}
        
        <div className="min-h-[250px]">
            {activeTab === 'profile' && (
                <form onSubmit={handleProfileUpdateSubmit} className="space-y-4">
                    <div className="relative group">
                         <img 
                            src={profileData.profilePhoto || `https://i.pravatar.cc/150?u=${user.email}`} 
                            alt="Profile" 
                            className={`w-24 h-24 rounded-full object-cover mx-auto mb-4 transition-opacity ${isEditingProfile ? 'cursor-pointer group-hover:opacity-70' : ''}`}
                            onClick={() => isEditingProfile && fileInputRef.current?.click()}
                          />
                          {isEditingProfile && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full w-24 h-24 mx-auto pointer-events-none">
                                  <span className="text-white text-sm font-semibold">Edit</span>
                              </div>
                          )}
                          <input 
                              type="file" 
                              ref={fileInputRef} 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleProfilePhotoSelect}
                          />
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg flex items-start gap-4">
                        <HomeIcon className="w-6 h-6 text-slate-400 mt-1 flex-shrink-0" />
                        <div className="flex-grow">
                             <label htmlFor="profile-address" className="block text-sm font-bold text-slate-800">Address</label>
                             {isEditingProfile ? (
                                <input id="profile-address" type="text" value={profileData.address} onChange={e => setProfileData(p => ({...p, address: e.target.value}))} className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm" />
                             ) : (
                                <p className="text-slate-600">{profileData.address || 'Not set'}</p>
                             )}
                        </div>
                    </div>
                     <div className="bg-slate-50 p-4 rounded-lg flex items-start gap-4">
                        <PhoneIcon className="w-6 h-6 text-slate-400 mt-1 flex-shrink-0" />
                        <div className="flex-grow">
                             <label htmlFor="profile-phone" className="block text-sm font-bold text-slate-800">Phone</label>
                             {isEditingProfile ? (
                                <input id="profile-phone" type="text" value={profileData.phone} onChange={e => setProfileData(p => ({...p, phone: e.target.value}))} className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm" />
                             ) : (
                                <p className="text-slate-600">{profileData.phone || 'Not set'}</p>
                             )}
                        </div>
                    </div>

                    {isEditingProfile ? (
                         <div className="flex gap-2 pt-2">
                            <button type="submit" className="w-full bg-slate-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-700 transition">Save Changes</button>
                            <button type="button" onClick={() => setIsEditingProfile(false)} className="w-full bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 transition">Cancel</button>
                        </div>
                    ) : (
                        <button onClick={() => setIsEditingProfile(true)} className="w-full text-sm text-orange-600 hover:underline font-semibold pt-2 text-center">Edit Profile</button>
                    )}
                </form>
            )}
             {activeTab === 'orders' && (
                <div className="bg-slate-50 p-2 rounded-lg max-h-64 overflow-y-auto">
                    {orderHistory.length > 0 ? (
                        <ul className="space-y-2 p-2">
                            {orderHistory.map(order => (
                                <li key={order.id} className="p-3 bg-white rounded-md shadow-sm">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold text-slate-800">Order #{order.id}</p>
                                        <p className="font-bold text-slate-900">${order.total}</p>
                                    </div>
                                    <p className="text-xs text-slate-500">{order.date}</p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="p-8 text-center text-slate-500">No orders yet. Let's get you something tasty!</p>
                    )}
                </div>
             )}
              {activeTab === 'rewards' && (
                 <div className="bg-slate-50 p-4 rounded-lg text-center">
                    <p className="font-semibold text-slate-800 text-lg">Your next free burger is on its way!</p>
                    <p className="text-sm text-slate-600 mb-4">{rewards.count} of {rewards.goal} burgers purchased.</p>
                    {renderRewardProgress()}
                </div>
              )}
        </div>

        <button onClick={onLogout} className="w-full bg-slate-200 text-slate-800 font-bold py-3 px-4 rounded-lg mt-6 hover:bg-slate-300 transition flex items-center justify-center gap-2">
            <ArrowRightOnRectangleIcon className="w-5 h-5"/>
            <span>Log Out</span>
        </button>
    </div>
  );

  const renderLoggedOutView = () => (
    <div>
      <div className="flex border-b border-slate-200 mb-6">
        <button onClick={() => { setIsLoginView(true); setError(null); }} className={`flex-1 py-3 font-semibold text-center ${isLoginView ? 'text-orange-600 border-b-2 border-orange-600' : 'text-slate-500'}`}>Log In</button>
        <button onClick={() => { setIsLoginView(false); setError(null); }} className={`flex-1 py-3 font-semibold text-center ${!isLoginView ? 'text-orange-600 border-b-2 border-orange-600' : 'text-slate-500'}`}>Register</button>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4 text-center" role="alert">{error}</div>}

      {isLoginView ? (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">Email</label>
            <input id="login-email" type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">Password</label>
            <input id="login-password" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
          </div>
          <button type="submit" className="w-full bg-slate-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-700 transition">Log In</button>
        </form>
      ) : (
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div>
            <label htmlFor="register-email" className="block text-sm font-medium text-slate-700">Email</label>
            <input id="register-email" type="email" value={registerEmail} onChange={e => setRegisterEmail(e.target.value)} required className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
          </div>
          <div>
            <label htmlFor="register-password" className="block text-sm font-medium text-slate-700">Password</label>
            <input id="register-password" type="password" value={registerPassword} onChange={e => setRegisterPassword(e.target.value)} required className="mt-1 w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" />
          </div>
          <button type="submit" className="w-full bg-slate-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-700 transition">Create Account</button>
        </form>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-full transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{user ? 'My Account' : 'Welcome'}</h2>
            <p className="text-slate-500">{user ? 'View your profile and order history.' : 'Log in or create an account to order.'}</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 transition-colors"><XMarkIcon className="w-6 h-6 text-slate-600"/></button>
        </div>

        {user ? renderLoggedInView() : renderLoggedOutView()}
      </div>
       <style>{`@keyframes fadeInUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }`}</style>
    </div>
  );
};