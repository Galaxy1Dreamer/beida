import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'disabled';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  children: ReactNode;
}

const variantStyles: Record<string, string> = {
  primary:
    'bg-text-basic text-white',
  outline:
    'bg-white border border-border-base text-text-primary',
  disabled:
    'bg-bg-lighter text-text-placeholder cursor-not-allowed',
};

const sizeStyles: Record<string, string> = {
  sm: 'h-[40px] px-[24px] py-[12px] rounded-btn text-[16px]',
  md: 'h-[48px] px-[24px] py-[12px] rounded-btn text-[16px]',
  lg: 'h-[48px] px-[24px] py-[12px] rounded-btn text-[16px] w-full',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const actualVariant = disabled ? 'disabled' : variant;

  return (
    <button
      className={`flex items-center justify-center gap-[8px] font-pingfang font-medium leading-[24px] ${sizeStyles[size]} ${variantStyles[actualVariant]} ${className}`}
      disabled={disabled || actualVariant === 'disabled'}
      style={{ wordBreak: 'break-word' }}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
