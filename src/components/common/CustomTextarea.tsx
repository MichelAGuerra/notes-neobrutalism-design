import React from 'react';

export interface CustomTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  showWordCount?: boolean;
}

export const CustomTextarea: React.FC<CustomTextareaProps> = ({
  label,
  error,
  hint,
  showWordCount = true,
  value = '',
  className = '',
  disabled,
  rows = 5,
  ...props
}) => {
  const textValue = String(value || '');
  const charCount = textValue.length;
  const wordCount = textValue.trim() ? textValue.trim().split(/\s+/).length : 0;

  return (
    <div className="w-full text-left">
      <div className="flex items-center justify-between mb-1.5">
        {label && (
          <label className="block font-black text-xs uppercase tracking-wider text-black">
            {label}
          </label>
        )}
        {showWordCount && (
          <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider">
            {wordCount} words · {charCount} chars
          </span>
        )}
      </div>

      <textarea
        value={value}
        rows={rows}
        disabled={disabled}
        className={`
          w-full bg-white border-3 border-black rounded-2xl p-3.5 font-bold text-black placeholder:text-gray-400 placeholder:font-medium
          shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:ring-2 focus:ring-black transition-all resize-y
          ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : ''}
          ${error ? 'border-red-500 ring-2 ring-red-400' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-black text-red-600">{error}</p>}
      {hint && !error && <p className="mt-1 text-[11px] font-bold text-gray-500">{hint}</p>}
    </div>
  );
};
