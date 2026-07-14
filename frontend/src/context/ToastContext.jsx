import React, { createContext, useContext, useState, useCallback } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from "react-icons/fa";

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = "info", duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prevToasts) => [...prevToasts, { id, message, type, duration }]);

    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const remove = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
  }, []);

  const success = useCallback((msg, dur) => show(msg, "success", dur), [show]);
  const error = useCallback((msg, dur) => show(msg, "error", dur), [show]);
  const warning = useCallback((msg, dur) => show(msg, "warning", dur), [show]);
  const info = useCallback((msg, dur) => show(msg, "info", dur), [show]);

  const getToastStyles = (type) => {
    switch (type) {
      case "success":
        return {
          bg: "bg-emerald-50 border-emerald-200 text-emerald-800",
          icon: <FaCheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0" />,
          progress: "bg-emerald-500",
        };
      case "error":
        return {
          bg: "bg-rose-50 border-rose-200 text-rose-800",
          icon: <FaExclamationCircle className="text-rose-500 w-5 h-5 flex-shrink-0" />,
          progress: "bg-rose-500",
        };
      case "warning":
        return {
          bg: "bg-amber-50 border-amber-200 text-amber-800",
          icon: <FaExclamationTriangle className="text-amber-500 w-5 h-5 flex-shrink-0" />,
          progress: "bg-amber-500",
        };
      case "info":
      default:
        return {
          bg: "bg-blue-50 border-blue-200 text-blue-800",
          icon: <FaInfoCircle className="text-blue-500 w-5 h-5 flex-shrink-0" />,
          progress: "bg-blue-500",
        };
    }
  };

  return (
    <ToastContext.Provider value={{ success, error, warning, info }}>
      {children}
      {/* Toast Container */}
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const styles = getToastStyles(toast.type);
          return (
            <div
              key={toast.id}
              className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 animate-slide-in pointer-events-auto relative overflow-hidden ${styles.bg}`}
              role="alert"
            >
              {styles.icon}
              <div className="flex-1 text-sm font-medium leading-5 pr-2 break-words text-slate-800">
                {toast.message}
              </div>
              <button
                onClick={() => remove(toast.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-lg hover:bg-slate-100"
              >
                <FaTimes className="w-3.5 h-3.5" />
              </button>
              {/* Progress bar animation */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/5 rounded-b-xl overflow-hidden">
                <div
                  className={`h-full ${styles.progress} animate-toast-progress`}
                  style={{ animationDuration: `${toast.duration}ms` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateY(-1rem);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-slide-in {
          animation: slide-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-toast-progress {
          animation: progress linear forwards;
        }
      `}</style>
    </ToastContext.Provider>
  );
};
