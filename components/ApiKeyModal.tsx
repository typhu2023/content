import React, { useState, useEffect } from 'react';
import { KeyIcon } from './Icons';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  currentApiKey: string | null;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave, currentApiKey }) => {
  const [inputKey, setInputKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setInputKey(currentApiKey || '');
    }
  }, [currentApiKey, isOpen]);

  const handleSave = () => {
    if (inputKey.trim()) {
      onSave(inputKey.trim());
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-11/12 max-w-lg relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <div className="flex items-center mb-4">
          <KeyIcon className="w-6 h-6 text-pink-500 mr-3" />
          <h2 className="text-xl font-bold text-stone-800">Cài đặt API Key</h2>
        </div>
        <p className="text-stone-600 mb-4 text-sm">
          Bạn cần API Key của Google AI Studio để sử dụng ứng dụng này. Lấy key của bạn tại{' '}
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline font-semibold">
            Google AI Studio
          </a>.
        </p>
        <div className="relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="Dán API Key của bạn vào đây"
            className="w-full px-4 py-2 pr-10 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />
          <button
            onClick={() => setShowKey(!showKey)}
            className="absolute inset-y-0 right-0 px-3 flex items-center text-stone-500 hover:text-stone-700"
            title={showKey ? "Ẩn key" : "Hiện key"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d={showKey ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" : "M15 12a3 3 0 11-6 0 3 3 0 016 0z"} />
              <path strokeLinecap="round" strokeLinejoin="round" d={showKey ? "" : "M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} />
            </svg>
          </button>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-stone-600 bg-stone-100 rounded-lg hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-400 transition"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            disabled={!inputKey.trim()}
            className="px-6 py-2 text-sm font-bold text-white bg-pink-500 rounded-lg shadow-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition disabled:bg-pink-300 disabled:cursor-not-allowed"
          >
            Lưu Key
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;