interface ToastProps {
  type: 'success' | 'error';
  message: string;
  visible: boolean;
}

export default function Toast({ type, message, visible }: ToastProps) {
  if (!visible) return null;

  const iconColor = type === 'success' ? '#32C95A' : '#FF264A';

  return (
    <div
      className="flex items-center gap-[6px] bg-white border-[0.5px] border-border-light rounded-toast pl-[12px] pr-[16px] py-[12px]"
      style={{
        boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Icon */}
      <div className="shrink-0 size-[20px] flex items-center justify-center">
        {type === 'success' ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill={iconColor} />
            <path
              d="M6 10L9 13L14 7"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill={iconColor} />
            <path
              d="M7 7L13 13M13 7L7 13"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
      <span className="font-pingfang text-[14px] leading-[14px] text-text-primary whitespace-nowrap">
        {message}
      </span>
    </div>
  );
}
