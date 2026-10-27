import React from 'react';

export interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'pink' | 'cyan' | 'green' | 'purple' | 'orange' | 'danger' | 'outline' | 'black';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  disabled,
  ...props
}, ref) => {
  const variantStyles: Record<string, string> = {
    primary: 'bg-[#FFDE59] hover:bg-[#ffe575] text-black border-black',
    secondary: 'bg-white hover:bg-gray-100 text-black border-black',
    pink: 'bg-[#FF91A4] hover:bg-[#ff8097] text-black border-black',
    cyan: 'bg-[#70D6FF] hover:bg-[#59cefc] text-black border-black',
    green: 'bg-[#8AC926] hover:bg-[#9bd436] text-black border-black',
    purple: 'bg-[#C77DFF] hover:bg-[#bd6cfc] text-black border-black',
    orange: 'bg-[#FF9F1C] hover:bg-[#ff9303] text-black border-black',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white border-black',
    outline: 'bg-transparent hover:bg-black/5 text-black border-black',
    black: 'bg-black hover:bg-neutral-800 text-white border-black shadow-[3px_3px_0px_0px_#FFDE59]',
  };

  const sizeStyles: Record<string, string> = {
    sm: 'px-3 py-1.5 text-xs rounded-xl border-2 font-black shadow-[2px_2px_0px_0px_#000]',
    md: 'px-4 py-2.5 text-sm rounded-2xl border-3 font-black shadow-[3px_3px_0px_0px_#000]',
    lg: 'px-6 py-3.5 text-base rounded-2xl border-4 font-black shadow-[4px_4px_0px_0px_#000]',
  };

  return (
    <button
      ref={ref}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 select-none uppercase tracking-wide cursor-pointer transition-all
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'active:translate-x-1 active:translate-y-1 active:shadow-none hover:-translate-y-0.5'}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
});

CustomButton.displayName = 'CustomButton';
