import React from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { ToastMessage } from '../../types';

export interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const bg = {
          success: 'bg-[#FFDE59] text-black',
          info: 'bg-[#70D6FF] text-black',
          warning: 'bg-[#FF9F1C] text-black',
          error: 'bg-[#FF91A4] text-black',
        }[toast.type || 'success'];

        return (
          <div
            key={toast.id}
            className={`
              pointer-events-auto flex items-center justify-between space-x-3 px-4 py-3 rounded-2xl border-3 border-black
              shadow-[4px_4px_0px_0px_#000] font-black text-xs md:text-sm animate-pop ${bg}
            `}
          >
            <div className="flex items-center space-x-2.5">
              {toast.type === 'info' ? (
                <Info className="w-5 h-5 stroke-[3] shrink-0" />
              ) : toast.type === 'warning' ? (
                <AlertTriangle className="w-5 h-5 stroke-[3] shrink-0" />
              ) : toast.type === 'error' ? (
                <AlertTriangle className="w-5 h-5 stroke-[3] shrink-0" />
              ) : (
                <Sparkles className="w-5 h-5 stroke-[3] shrink-0 text-black" />
              )}
              <span className="leading-tight">{toast.text}</span>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="p-1 hover:bg-black/10 rounded-lg transition-colors cursor-pointer shrink-0"
              title="Dismiss toast"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
