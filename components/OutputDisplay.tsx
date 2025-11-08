
import React, { useState, useEffect } from 'react';
import { CopyIcon, RegenerateIcon, LightbulbIcon, BookmarkIcon, BookmarkSolidIcon } from './Icons';

interface OutputDisplayProps {
  content: string;
  isLoading: boolean;
  error: string | null;
  onRegenerate: () => void;
  onSave: (content: string) => void;
  savedContent: string[];
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ content, isLoading, error, onRegenerate, onSave, savedContent }) => {
  const [copied, setCopied] = useState(false);

  const isSaved = content && savedContent.includes(content);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  useEffect(() => {
    setCopied(false);
  }, [content]);


  const InitialState = () => (
    <div className="text-center p-8">
      <LightbulbIcon className="mx-auto h-12 w-12 text-amber-400" />
      <h3 className="mt-4 text-lg font-semibold text-stone-700">Sẵn sàng sáng tạo</h3>
      <p className="mt-2 text-stone-500">
        Chọn các tùy chọn bên trái và nhấn "Tạo nội dung" để AI bắt đầu viết bài cho fanpage Chamcham!
      </p>
    </div>
  );

  const LoadingState = () => (
    <div className="flex flex-col items-center justify-center p-8">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-pink-200 rounded-full"></div>
            <div className="w-16 h-16 border-4 border-pink-500 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
        </div>
        <p className="mt-4 text-stone-600 font-semibold">AI đang pha chế ý tưởng...</p>
    </div>
  );

  const ErrorState = () => (
      <div className="text-center p-8 bg-red-50 border border-red-200 rounded-lg">
        <h3 className="text-lg font-semibold text-red-700">Oops! Đã có lỗi xảy ra</h3>
        <p className="mt-2 text-red-600">{error}</p>
        <button
            onClick={onRegenerate}
            className="mt-4 inline-flex items-center bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition"
        >
            <RegenerateIcon className="w-5 h-5 mr-2" />
            Thử lại
        </button>
      </div>
  );

  return (
    <div className="bg-stone-50 p-6 rounded-xl shadow-lg border border-stone-200 min-h-[500px] flex flex-col">
      <div className="flex-grow flex items-center justify-center">
        {isLoading ? <LoadingState /> :
         error ? <ErrorState /> :
         content ? (
            <div className="w-full h-full flex flex-col">
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                  <h2 className="text-xl font-bold text-stone-800">Nội dung đề xuất</h2>
                  <div className="flex items-center space-x-2">
                     <button
                        onClick={onRegenerate}
                        className="p-2 rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-800 transition"
                        title="Tạo lại"
                     >
                        <RegenerateIcon className="w-5 h-5" />
                     </button>
                      <button
                        onClick={() => !isSaved && onSave(content)}
                        disabled={isSaved}
                        className="p-2 rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-800 disabled:text-pink-500 disabled:cursor-default transition"
                        title={isSaved ? "Đã lưu" : "Lưu lại"}
                      >
                        {isSaved ? (
                           <BookmarkSolidIcon className="w-5 h-5" />
                        ) : (
                           <BookmarkIcon className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        onClick={handleCopy}
                        className="flex items-center bg-stone-200 text-stone-700 font-semibold py-2 px-3 rounded-lg hover:bg-stone-300 transition text-sm"
                      >
                        <CopyIcon className="w-4 h-4 mr-2" />
                        {copied ? 'Đã chép!' : 'Sao chép'}
                      </button>
                  </div>
              </div>
              <div className="flex-grow bg-white p-4 rounded-lg whitespace-pre-wrap overflow-y-auto text-stone-700 leading-relaxed">
                {content}
              </div>
            </div>
          ) : (
            <InitialState />
          )}
      </div>
    </div>
  );
};

export default OutputDisplay;
