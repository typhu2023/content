import React, { useState } from 'react';
import { CogIcon } from './Icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  pinKey: string;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, pinKey }) => {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('change'); // 'change' or 'remove'
  
  const storedPin = localStorage.getItem(pinKey);

  const showSuccess = (message: string) => {
    setSuccess(message);
    setTimeout(() => {
        setSuccess('');
        onClose();
    }, 1500);
  };

  const showError = (message: string) => {
      setError(message);
      setTimeout(() => setError(''), 2000);
  }

  const handlePinChange = () => {
    if (currentPin !== storedPin) {
      showError('Mã PIN hiện tại không đúng.');
      return;
    }
    if (newPin.length !== 4) {
      showError('Mã PIN mới phải có 4 chữ số.');
      return;
    }
    if (newPin !== confirmPin) {
      showError('Mã PIN xác nhận không khớp.');
      return;
    }
    localStorage.setItem(pinKey, newPin);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    showSuccess('Đổi mã PIN thành công!');
  };

  const handlePinRemove = () => {
    if (currentPin !== storedPin) {
      showError('Mã PIN hiện tại không đúng.');
      return;
    }
    localStorage.setItem(pinKey, ''); // Set to empty to signify no PIN
    setCurrentPin('');
    showSuccess('Xóa mã PIN thành công! Ứng dụng sẽ không yêu cầu mã PIN vào lần tới.');
  };
  
  const handlePinSet = () => {
    if (newPin.length !== 4) {
        showError('Mã PIN mới phải có 4 chữ số.');
        return;
    }
    if (newPin !== confirmPin) {
        showError('Mã PIN xác nhận không khớp.');
        return;
    }
    localStorage.setItem(pinKey, newPin);
    setNewPin('');
    setConfirmPin('');
    showSuccess('Thiết lập mã PIN thành công!');
  }

  if (!isOpen) return null;

  const renderContent = () => {
      if (!storedPin) { // No PIN is set, so we must set one
          return (
              <>
                  <p className="text-stone-600 mb-4 text-sm">
                      Bạn chưa có mã PIN. Vui lòng thiết lập một mã PIN (4 chữ số) để bảo vệ ứng dụng.
                  </p>
                  <PinInput label="Mã PIN mới" value={newPin} onChange={setNewPin} />
                  <PinInput label="Xác nhận mã PIN mới" value={confirmPin} onChange={setConfirmPin} />
                  <div className="mt-6 flex justify-end">
                      <button onClick={handlePinSet} disabled={!newPin || !confirmPin} className="px-6 py-2 text-sm font-bold text-white bg-pink-500 rounded-lg shadow-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition disabled:bg-pink-300">
                          Lưu PIN
                      </button>
                  </div>
              </>
          );
      }
      
      return (
          <>
            <div className="border-b border-stone-200 mb-4">
                <nav className="-mb-px flex space-x-6">
                    <button onClick={() => setActiveTab('change')} className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'change' ? 'border-pink-500 text-pink-600' : 'border-transparent text-stone-500 hover:text-stone-700 hover:border-stone-300'}`}>
                        Đổi mã PIN
                    </button>
                    <button onClick={() => setActiveTab('remove')} className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'remove' ? 'border-pink-500 text-pink-600' : 'border-transparent text-stone-500 hover:text-stone-700 hover:border-stone-300'}`}>
                        Xóa mã PIN
                    </button>
                </nav>
            </div>
            {activeTab === 'change' ? (
                <div>
                    <PinInput label="Mã PIN hiện tại" value={currentPin} onChange={setCurrentPin} />
                    <PinInput label="Mã PIN mới (4 chữ số)" value={newPin} onChange={setNewPin} />
                    <PinInput label="Xác nhận mã PIN mới" value={confirmPin} onChange={setConfirmPin} />
                     <div className="mt-6 flex justify-end">
                      <button onClick={handlePinChange} disabled={!currentPin || !newPin || !confirmPin} className="px-6 py-2 text-sm font-bold text-white bg-pink-500 rounded-lg shadow-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition disabled:bg-pink-300">
                          Lưu thay đổi
                      </button>
                    </div>
                </div>
            ) : (
                <div>
                    <p className="text-stone-600 mb-4 text-sm">
                       Để xóa bảo vệ bằng mã PIN, vui lòng nhập mã PIN hiện tại của bạn.
                    </p>
                    <PinInput label="Mã PIN hiện tại" value={currentPin} onChange={setCurrentPin} />
                     <div className="mt-6 flex justify-end">
                      <button onClick={handlePinRemove} disabled={!currentPin} className="px-6 py-2 text-sm font-bold text-white bg-red-500 rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition disabled:bg-red-300">
                          Xác nhận xóa
                      </button>
                    </div>
                </div>
            )}
          </>
      )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-11/12 max-w-md relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <div className="flex items-center mb-4">
          <CogIcon className="w-6 h-6 text-pink-500 mr-3" />
          <h2 className="text-xl font-bold text-stone-800">Cài đặt</h2>
        </div>
        
        {renderContent()}

        <div className="h-5 mt-4 text-center">
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-500 text-sm">{success}</p>}
        </div>

      </div>
    </div>
  );
};

const PinInput: React.FC<{label: string, value: string, onChange: (val: string) => void}> = ({label, value, onChange}) => (
    <div className="mb-3">
        <label className="block text-sm font-semibold text-stone-600 mb-1">{label}</label>
        <input
            type="password"
            maxLength={4}
            value={value}
            onChange={(e) => /^\d*$/.test(e.target.value) && onChange(e.target.value)}
            className="w-full px-4 py-2 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
    </div>
)

export default SettingsModal;
