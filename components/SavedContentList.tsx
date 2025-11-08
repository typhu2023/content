import React, { useState, useEffect } from 'react';
import { CopyIcon, TrashIcon, DownloadIcon } from './Icons';
import { SavedContentItem } from '../types';

interface SavedItemProps {
    item: SavedContentItem;
    onDelete: () => void;
}

const SavedItemCard: React.FC<SavedItemProps> = ({ item, onDelete }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(item.content);
        setCopied(true);
    };

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => setCopied(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    return (
        <div className="bg-white p-4 rounded-lg shadow border border-stone-200 relative animate-fade-in-up">
            <div className="absolute top-2 right-2 flex items-center space-x-1">
                 <button
                    onClick={handleCopy}
                    className="flex items-center bg-stone-100 text-stone-600 font-semibold py-1 px-2 rounded-md hover:bg-stone-200 transition text-xs"
                    title="Sao chép"
                >
                    <CopyIcon className="w-4 h-4 mr-1" />
                    {copied ? 'Đã chép!' : 'Chép'}
                </button>
                <button
                    onClick={onDelete}
                    className="p-2 rounded-full text-red-500 hover:bg-red-100 transition"
                    title="Xóa"
                >
                    <TrashIcon className="w-4 h-4" />
                </button>
            </div>
            <p className="text-stone-700 whitespace-pre-wrap leading-relaxed pr-24">{item.content}</p>
        </div>
    )
}

const SavedContentList: React.FC<{ savedContent: SavedContentItem[]; onDelete: (id: number) => void; }> = ({ savedContent, onDelete }) => {
  
  const handleDownload = () => {
    if (savedContent.length === 0) return;

    const contentHtml = savedContent
      .map(item => `<p style="white-space: pre-wrap; margin-bottom: 20px;">${item.content.replace(/\n/g, '<br>')}</p>`)
      .join('<hr style="border: 0; border-top: 1px solid #ccc; margin: 20px 0;">');

    const htmlString = `
      <!DOCTYPE html>
      <html lang="vi">
        <head>
          <meta charset="UTF-8">
          <title>Chamcham Saved Content</title>
          <style>
            body { 
              font-family: 'Times New Roman', Times, serif; 
              font-size: 12pt;
              margin: 40px;
            }
            h1 {
              font-size: 16pt;
            }
          </style>
        </head>
        <body>
          <h1>Nội dung đã lưu từ Chamcham AI Content Creator</h1>
          <br/>
          ${contentHtml}
        </body>
      </html>
    `;

    const blob = new Blob([htmlString], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chamcham-saved-content.doc';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-12">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4 pb-2 border-b-2 border-pink-200">
        <h2 className="text-2xl font-bold text-stone-800">
          Danh sách đã lưu
        </h2>
        {savedContent.length > 0 && (
          <button
            onClick={handleDownload}
            className="flex-shrink-0 self-start sm:self-center flex items-center bg-pink-100 text-pink-700 font-bold py-2 px-4 rounded-lg hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition text-sm"
          >
            <DownloadIcon className="w-5 h-5 mr-2" />
            Tải xuống tất cả (.doc)
          </button>
        )}
      </div>
      {savedContent.length > 0 ? (
        <div className="space-y-4">
          {savedContent.map((item) => (
            <SavedItemCard key={item.id} item={item} onDelete={() => onDelete(item.id)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 px-4 bg-white rounded-lg shadow border border-stone-200">
            <p className="text-stone-500">Bạn chưa lưu nội dung nào.</p>
        </div>
      )}
    </div>
  );
};

export default SavedContentList;
