import React from 'react';
import { SparklesIcon, KeyIcon, CogIcon } from './Icons';

interface HeaderProps {
  onApiKeyClick: () => void;
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onApiKeyClick, onSettingsClick }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center min-w-0">
            <SparklesIcon className="h-8 w-8 text-pink-500 mr-3 flex-shrink-0" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-stone-800 truncate">
              Chamcham AI Content Creator
            </h1>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-3">
            <button
                onClick={onApiKeyClick}
                className="flex items-center bg-stone-100 text-stone-600 font-bold py-2 px-3 sm:px-4 rounded-lg hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition"
                title="Cài đặt API Key"
            >
                <KeyIcon className="w-5 h-5 sm:mr-2" />
                <span className="hidden sm:inline">API Key</span>
            </button>
            <button
                onClick={onSettingsClick}
                className="flex items-center bg-stone-100 text-stone-600 font-bold py-2 px-3 sm:px-4 rounded-lg hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition"
                title="Cài đặt"
            >
                <CogIcon className="w-5 h-5 sm:mr-2" />
                 <span className="hidden sm:inline">Cài đặt</span>
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
