import React from 'react';
import { AlertCircle, X, HelpCircle, Trash2 } from 'lucide-react';
import { CustomButton } from './CustomButton';

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  const iconBg = {
    danger: 'bg-rose-400 text-black',
    warning: 'bg-[#FF9F1C] text-black',
    primary: 'bg-[#70D6FF] text-black',
  }[variant];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_#000] animate-pop relative"
      >
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title="Close modal"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className={`w-12 h-12 rounded-2xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-3deg] ${iconBg}`}>
            {variant === 'danger' ? (
              <Trash2 className="w-6 h-6 stroke-[2.5]" />
            ) : variant === 'warning' ? (
              <AlertCircle className="w-6 h-6 stroke-[2.5]" />
            ) : (
              <HelpCircle className="w-6 h-6 stroke-[2.5]" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight leading-tight">{title}</h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md">
              Please Confirm
            </span>
          </div>
        </div>

        <p className="text-sm font-bold text-gray-700 leading-relaxed mb-6">
          {message}
        </p>

        <div className="flex items-center justify-end space-x-3">
          <CustomButton
            type="button"
            variant="secondary"
            size="md"
            onClick={onCancel}
          >
            {cancelLabel}
          </CustomButton>
          <CustomButton
            type="button"
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="md"
            onClick={() => {
              onConfirm();
            }}
          >
            {confirmLabel}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
