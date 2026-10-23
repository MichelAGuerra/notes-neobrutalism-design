import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  colorDot?: string; // hex or tailwind bg
}

export interface CustomSelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`w-full text-left relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full bg-white border-3 border-black rounded-2xl p-3 font-bold text-black flex items-center justify-between
          shadow-[3px_3px_0px_0px_#000] hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black transition-all cursor-pointer
          ${disabled ? 'opacity-60 cursor-not-allowed bg-gray-100' : 'active:translate-x-0.5 active:translate-y-0.5'}
        `}
      >
        <div className="flex items-center space-x-2.5 truncate">
          {selectedOption?.colorDot && (
            <span
              className={`w-3.5 h-3.5 rounded-full border-2 border-black shrink-0 ${selectedOption.colorDot}`}
            />
          )}
          {selectedOption?.icon && (
            <span className="shrink-0">{selectedOption.icon}</span>
          )}
          <span className="truncate font-bold text-sm">
            {selectedOption ? selectedOption.label : <span className="text-gray-400 font-medium">{placeholder}</span>}
          </span>
        </div>

        <ChevronDown
          className={`w-5 h-5 text-black stroke-[2.5] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Custom Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 mt-2 z-50 bg-white border-3 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000] py-1.5 max-h-60 overflow-y-auto animate-pop">
          {options.length === 0 ? (
            <div className="px-4 py-3 text-xs font-bold text-gray-400 text-center">
              No options available
            </div>
          ) : (
            options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-bold text-left transition-colors cursor-pointer
                    ${isSelected ? 'bg-yellow-200 text-black font-black' : 'hover:bg-gray-100 text-black'}
                  `}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    {option.colorDot && (
                      <span
                        className={`w-3 h-3 rounded-full border-2 border-black shrink-0 ${option.colorDot}`}
                      />
                    )}
                    {option.icon && <span className="shrink-0">{option.icon}</span>}
                    <span className="truncate">{option.label}</span>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    {option.badge && (
                      <span className="text-[10px] font-black bg-black text-white px-1.5 py-0.5 rounded-md">
                        {option.badge}
                      </span>
                    )}
                    {isSelected && <Check className="w-4 h-4 stroke-[3] text-black" />}
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
