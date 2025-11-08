import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import OutputDisplay from './components/OutputDisplay';
import SavedContentList from './components/SavedContentList';
import ApiKeyModal from './components/ApiKeyModal';
import SettingsModal from './components/SettingsModal';
import PinLockScreen from './components/PinLockScreen';
import { generateFanpageContent } from './services/geminiService';
import * as db from './utils/db';
import { ContentRequest, SavedContentItem } from './types';

const API_KEY_STORAGE_KEY = 'gemini_api_key';
const PIN_STORAGE_KEY = 'chamcham_app_pin';
const DEFAULT_PIN = '9999';

const App: React.FC = () => {
  const [contentRequest, setContentRequest] = useState<ContentRequest>({
    goal: 'Thu hút khách mới',
    targetAudience: 'Học sinh THPT',
    tone: 'Vui vẻ',
    customInstructions: '',
    customFields: [],
  });
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedContent, setSavedContent] = useState<SavedContentItem[]>([]);
  
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
  
  // New state for PIN and settings
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);

  // Initialize DB, check API key and PIN
  useEffect(() => {
    const initializeApp = async () => {
      // Init DB
      await db.initDB();
      const content = await db.getAllContent();
      setSavedContent(content);

      // Check API Key
      const storedApiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
      if (storedApiKey) {
        setApiKey(storedApiKey);
      } else {
        setIsApiKeyModalOpen(true);
      }

      // Check PIN
      const storedPin = localStorage.getItem(PIN_STORAGE_KEY);
      if (storedPin === null) { // First time user
        localStorage.setItem(PIN_STORAGE_KEY, DEFAULT_PIN);
        setIsLocked(true);
      } else if (storedPin === '') { // User removed PIN
        setIsLocked(false);
      } else { // PIN is set
        setIsLocked(true);
      }
    };
    initializeApp();
  }, []);

  const handleSaveApiKey = useCallback((newApiKey: string) => {
    setApiKey(newApiKey);
    localStorage.setItem(API_KEY_STORAGE_KEY, newApiKey);
    setIsApiKeyModalOpen(false);
    setError(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!apiKey) {
      setError("Vui lòng cài đặt API Key trước khi tạo nội dung.");
      setIsApiKeyModalOpen(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent('');
    try {
      const content = await generateFanpageContent(contentRequest, apiKey);
      setGeneratedContent(content);
    } catch (err) {
        if (err instanceof Error && (err.message.includes("Invalid API Key") || err.message.includes("API key not valid"))) {
            setError("API Key không hợp lệ. Vui lòng kiểm tra lại key của bạn.");
            setApiKey(null); // Clear invalid key
            localStorage.removeItem(API_KEY_STORAGE_KEY);
            setIsApiKeyModalOpen(true);
        } else {
            setError('Đã có lỗi xảy ra trong quá trình tạo nội dung. Vui lòng thử lại.');
        }
        console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [contentRequest, apiKey]);

  const handleSaveContent = useCallback(async (contentToSave: string) => {
    if (!savedContent.some(item => item.content === contentToSave)) {
      await db.addContent(contentToSave);
      const updatedContent = await db.getAllContent();
      setSavedContent(updatedContent);
    }
  }, [savedContent]);

  const handleDeleteSavedContent = useCallback(async (idToDelete: number) => {
    await db.deleteContent(idToDelete);
    const updatedContent = await db.getAllContent();
    setSavedContent(updatedContent);
  }, []);

  if (isLocked) {
      return <PinLockScreen pinKey={PIN_STORAGE_KEY} onUnlock={() => setIsLocked(false)} />;
  }

  return (
    <div className="min-h-screen bg-pink-50 text-stone-800 font-sans">
      <Header 
        onApiKeyClick={() => setIsApiKeyModalOpen(true)} 
        onSettingsClick={() => setIsSettingsModalOpen(true)}
      />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ControlPanel 
            contentRequest={contentRequest}
            setContentRequest={setContentRequest}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            hasApiKey={!!apiKey}
          />
          <OutputDisplay
            content={generatedContent}
            isLoading={isLoading}
            error={error}
            onRegenerate={handleGenerate}
            onSave={handleSaveContent}
            savedContent={savedContent.map(item => item.content)}
          />
        </div>
        {(savedContent.length > 0) && (
          <SavedContentList 
            savedContent={savedContent}
            onDelete={handleDeleteSavedContent}
          />
        )}
      </main>
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSave={handleSaveApiKey}
        currentApiKey={apiKey}
      />
      <SettingsModal 
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        pinKey={PIN_STORAGE_KEY}
      />
    </div>
  );
};

export default App;
