interface DropdownMenuProps {
  isOpen: boolean;
  onPublishClick: () => void;
}

export default function DropdownMenu({
  isOpen,
  onPublishClick,
}: DropdownMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="flex flex-col items-center justify-center"
      style={{ filter: 'drop-shadow(2px 2px 5px rgba(0, 0, 0, 0.1))' }}
    >
      {/* Menu item */}
      <button
        onClick={onPublishClick}
        className="bg-white flex items-center h-[36px] px-[12px] rounded-[8px]"
      >
        <span className="font-pingfang text-[14px] leading-[14px] text-text-basic whitespace-nowrap">
          发表建议
        </span>
      </button>

      {/* Arrow (inverted triangle) */}
      <div className="flex items-center justify-center" style={{ transform: 'scaleY(-1)' }}>
        <svg width="24" height="7" viewBox="0 0 24 8" fill="none">
          <path d="M0 0L12 8L24 0H0Z" fill="white" />
        </svg>
      </div>
    </div>
  );
}
