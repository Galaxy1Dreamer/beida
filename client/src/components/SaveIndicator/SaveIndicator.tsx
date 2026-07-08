interface SaveIndicatorProps {
  lastSavedTime?: string;
  status?: 'saved' | 'updated';
}

export default function SaveIndicator({
  lastSavedTime,
  status = 'saved',
}: SaveIndicatorProps) {
  const timeStr =
    lastSavedTime ||
    new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  const label = status === 'updated' ? '已更新' : '已保存';

  return (
    <div className="flex items-center gap-[4px]">
      {/* Cloud check icon */}
      <div className="shrink-0 size-[18px] flex items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M14.25 6.75a3.75 3.75 0 00-7.07-1.06A3 3 0 006 11.25H14.25a2.25 2.25 0 000-4.5z"
            stroke="#B7B9C1"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.25 11.25L7.5 13.5L10.5 9"
            stroke="#B7B9C1"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="font-pingfang text-[14px] leading-[14px] text-text-placeholder whitespace-nowrap">
        {timeStr} {label}
      </span>
    </div>
  );
}
