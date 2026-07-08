import { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  isError?: boolean;
  suffix?: ReactNode;
}

export default function Input({
  isError = false,
  suffix,
  className = '',
  value,
  placeholder,
  type = 'text',
  ...props
}: InputProps) {
  const borderColor = isError ? 'border-danger-red' : 'border-border-base';
  const placeholderColor = value
    ? 'text-text-basic'
    : 'text-text-placeholder';

  return (
    <div
      className={`flex items-center gap-[8px] h-[48px] px-[16px] py-[5px] bg-white border border-solid rounded-input overflow-hidden ${borderColor} ${className}`}
    >
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        className={`flex-1 min-w-0 bg-transparent outline-none font-pingfang text-[16px] leading-[16px] ${placeholderColor}`}
        {...props}
      />
      {suffix && (
        <div className="shrink-0 size-[18px] flex items-center justify-center">
          {suffix}
        </div>
      )}
    </div>
  );
}
