import { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type };
    setToasts((prev) => [...prev, toast]);
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
    
    return id;
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} removeToast={removeToast} />
      ))}
    </div>
  );
};

const Toast = ({ toast, removeToast }) => {
  const bgColor = {
    success: 'bg-green-500/90 backdrop-blur-sm border border-green-400/50',
    error: 'bg-red-500/90 backdrop-blur-sm border border-red-400/50',
    info: 'bg-[#1e1e2e]/90 backdrop-blur-sm border border-purple-400/30',
    warning: 'bg-yellow-500/90 backdrop-blur-sm border border-yellow-400/50'
  }[toast.type] || 'bg-[#1e1e2e]/90 backdrop-blur-sm border border-purple-400/30';

  const textColor = 'text-white';

  return (
    <div
      className={`${bgColor} ${textColor} px-6 py-3 rounded-lg shadow-lg min-w-[300px] max-w-md flex items-center justify-between animate-slide-in`}
    >
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => removeToast(toast.id)}
        className={`ml-4 ${textColor} hover:opacity-70 transition-opacity text-xl font-bold`}
      >
        ×
      </button>
    </div>
  );
};

