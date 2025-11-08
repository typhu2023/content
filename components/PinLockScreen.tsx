import React, { useState, useEffect } from 'react';
import { LockClosedIcon } from './Icons';

interface PinLockScreenProps {
  pinKey: string;
  onUnlock: () => void;
}

const PinLockScreen: React.FC<PinLockScreenProps> = ({ pinKey, onUnlock }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const correctPin = localStorage.getItem(pinKey);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 1500);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setPin(value);
      if (value.length === 4) {
        handleSubmit(value);
      }
    }
  };
  
  const handleSubmit = (value: string) => {
    if (value === correctPin) {
      onUnlock();
    } else {
      setError('Mã PIN không đúng');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 bg-pink-50/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-11/12 max-w-xs text-center animate-fade-in-up">
        <LockClosedIcon className="mx-auto h-12 w-12 text-pink-500" />
        <h2 className="text-xl font-bold text-stone-800 mt-4">Nhập mã PIN</h2>
        <p className="text-stone-500 mt-2 text-sm">Vui lòng nhập mã PIN để tiếp tục.</p>
        
        <input
          type="password"
          value={pin}
          onChange={handlePinChange}
          maxLength={4}
          className={`w-40 text-center tracking-[1em] text-2xl font-bold bg-stone-100 border-2 ${error ? 'border-red-500' : 'border-stone-300'} rounded-lg mt-6 p-2 focus:outline-none focus:ring-2 focus:ring-pink-400`}
          autoFocus
        />
        
        {error && <p className="text-red-500 text-sm mt-2 h-5">{error}</p>}
      </div>
    </div>
  );
};

export default PinLockScreen;
