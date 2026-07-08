interface LikeButtonProps {
  isLiked: boolean;
  likeCount: number;
  onToggle: () => void;
}

export default function LikeButton({
  isLiked,
  likeCount,
  onToggle,
}: LikeButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`flex items-center gap-[4px] h-[24px] justify-end rounded-[36px] ${
        isLiked ? '' : ''
      }`}
    >
      {/* Heart Icon */}
      <div className="shrink-0 size-[16px] flex items-center justify-center">
        {isLiked ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 19 19"
            fill="none"
          >
            <path
              d="M9.268 3.267C5.05 -1.91 -2.732 3.605 1.163 9.053C3.6 12.28 9.268 16.535 9.268 16.535s5.667-4.255 8.105-7.482c3.895-5.449-3.887-10.962-8.105-5.786Z"
              fill="#FF266F"
            />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 19 19"
            fill="none"
          >
            <path
              d="M9.268 3.267C5.05-1.91-2.732 3.605 1.163 9.053C3.6 12.28 9.268 16.535 9.268 16.535s5.667-4.255 8.105-7.482c3.895-5.449-3.887-10.962-8.105-5.786Z"
              stroke="#848691"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>
        )}
      </div>

      {/* Count */}
      {likeCount > 0 && (
        <span
          className={`font-pingfang text-[16px] leading-[16px] ${
            isLiked ? 'text-magenta' : 'text-text-secondary'
          }`}
        >
          {likeCount}
        </span>
      )}
    </button>
  );
}
