import React from 'react';
import { CONTENT_GOALS, TARGET_AUDIENCES, TONES } from '../constants';
import { ContentRequest, CustomField } from '../types';
import { GenerateIcon, PlusIcon, TrashIcon } from './Icons';

interface ControlPanelProps {
  contentRequest: ContentRequest;
  setContentRequest: React.Dispatch<React.SetStateAction<ContentRequest>>;
  onGenerate: () => void;
  isLoading: boolean;
  hasApiKey: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  contentRequest,
  setContentRequest,
  onGenerate,
  isLoading,
  hasApiKey,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContentRequest(prev => ({ ...prev, [name]: value }));
  };

  const handleAddField = () => {
    setContentRequest(prev => ({
      ...prev,
      customFields: [...prev.customFields, { id: crypto.randomUUID(), key: '', value: '' }]
    }));
  };
  
  const handleRemoveField = (id: string) => {
    setContentRequest(prev => ({
      ...prev,
      customFields: prev.customFields.filter(field => field.id !== id)
    }));
  };

  const handleFieldChange = (id: string, fieldName: 'key' | 'value', value: string) => {
    setContentRequest(prev => ({
      ...prev,
      customFields: prev.customFields.map(field => 
        field.id === id ? { ...field, [fieldName]: value } : field
      )
    }));
  };

  const InputLabel: React.FC<{ htmlFor?: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-stone-600 mb-2">
      {children}
    </label>
  );

  const Select: React.FC<{ name: string; value: string; options: string[] }> = ({ name, value, options }) => (
    <select
      id={name}
      name={name}
      value={value}
      onChange={handleChange}
      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
    >
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-stone-200 space-y-6">
      <h2 className="text-xl font-bold text-stone-800 border-b pb-2">Tùy chỉnh nội dung</h2>
      
      <div>
        <InputLabel htmlFor="goal">1. Mục tiêu bài viết là gì?</InputLabel>
        <Select name="goal" value={contentRequest.goal} options={CONTENT_GOALS} />
      </div>

      <div>
        <InputLabel htmlFor="targetAudience">2. Viết cho đối tượng nào?</InputLabel>
        <Select name="targetAudience" value={contentRequest.targetAudience} options={TARGET_AUDIENCES} />
      </div>

      <div>
        <InputLabel htmlFor="tone">3. Sử dụng giọng văn nào?</InputLabel>
        <Select name="tone" value={contentRequest.tone} options={TONES} />
      </div>

      <div>
        <InputLabel htmlFor="customInstructions">4. Hướng dẫn thêm (tùy chọn)</InputLabel>
        <textarea
          id="customInstructions"
          name="customInstructions"
          value={contentRequest.customInstructions}
          onChange={handleChange}
          rows={3}
          placeholder="Ví dụ: Nhấn mạnh vào chương trình giảm giá 50% cho ly thứ 2..."
          className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
        />
      </div>

      <div>
        <InputLabel>5. Thêm trường tùy chỉnh (tùy chọn)</InputLabel>
        <div className="space-y-3">
          {contentRequest.customFields.map((field) => (
            <div key={field.id} className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Tên trường (vd: Khuyến mãi)"
                value={field.key}
                onChange={(e) => handleFieldChange(field.id, 'key', e.target.value)}
                className="flex-1 px-3 py-2 bg-white border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
              />
              <input
                type="text"
                placeholder="Giá trị (vd: Mua 1 tặng 1)"
                value={field.value}
                onChange={(e) => handleFieldChange(field.id, 'value', e.target.value)}
                className="flex-1 px-3 py-2 bg-white border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
              />
              <button
                onClick={() => handleRemoveField(field.id)}
                className="p-2 rounded-full text-red-500 hover:bg-red-100 transition"
                title="Xóa trường"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))}
          <button
            onClick={handleAddField}
            className="w-full flex items-center justify-center text-sm bg-stone-100 text-stone-600 font-bold py-2 px-4 rounded-lg hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition-all duration-300 ease-in-out"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            Thêm trường
          </button>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !hasApiKey}
        title={!hasApiKey ? "Vui lòng cài đặt API Key" : ""}
        className="w-full flex items-center justify-center bg-pink-500 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 ease-in-out disabled:bg-pink-300 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang sáng tạo...
          </>
        ) : (
          <>
            <GenerateIcon className="w-5 h-5 mr-2" />
            Tạo nội dung
          </>
        )}
      </button>
    </div>
  );
};

export default ControlPanel;