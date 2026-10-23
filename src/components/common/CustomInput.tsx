import React from 'react';
import { X } from 'lucide-react';

export interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  onClear?: () => void;
  error?: string;
  hint?: string;
}

export const CustomInput: React.FC<CustomInputProps> = ({
  label,
  icon,
  onClear,
  error,
  hint,
  value,
  className = '',
  disabled,
  ...props
}) => {
  return (
    <div className="w-full text-left">
      {label && (
        <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3.5 text-black pointer-events-none stroke-[2.5]">
            {icon}
          </div>
        )}
        <input
          value={value}
          disabled={disabled}
          className={`
            w-full bg-white border-3 border-black rounded-2xl py-2.5 font-bold text-black placeholder:text-gray-400 placeholder:font-medium
            shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:ring-2 focus:ring-black transition-all
            ${icon ? 'pl-11' : 'pl-4'}
            ${onClear && value ? 'pr-11' : 'pr-4'}
            ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : ''}
            ${error ? 'border-red-500 ring-2 ring-red-400' : ''}
            ${className}
          `}
          {...props}
        />
        {onClear && value && !disabled && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 bg-black hover:bg-neutral-800 text-white p-1 rounded-full border border-black transition-transform active:scale-90"
            title="Clear text"
          >
            <X className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs font-black text-red-600">{error}</p>}
      {hint && !error && <p className="mt-1 text-[11px] font-bold text-gray-500">{hint}</p>}
    </div>
  );
};
