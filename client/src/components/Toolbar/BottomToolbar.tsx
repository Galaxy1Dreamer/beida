interface BottomToolbarProps {
  activeTool: 'add' | 'cursor' | 'hand';
  onToolChange: (tool: 'add' | 'cursor' | 'hand') => void;
  onAddClick: () => void;
}

export default function BottomToolbar({
  activeTool,
  onToolChange,
  onAddClick,
}: BottomToolbarProps) {
  return (
    <div
      className="flex items-center gap-[20px] bg-white p-[12px] rounded-toolbar"
      style={{ boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)' }}
    >
      {/* 添加按钮 */}
      <button
        onClick={() => {
          onToolChange('add');
          onAddClick();
        }}
        className={`flex items-center justify-center shrink-0 size-[36px] rounded-[12px] ${
          activeTool === 'add' ? 'bg-brand-blue' : 'bg-white'
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5V19M5 12H19"
            stroke={activeTool === 'add' ? 'white' : '#848691'}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* 光标按钮 */}
      <button
        onClick={() => onToolChange('cursor')}
        className={`flex items-center justify-center shrink-0 size-[36px] rounded-[8px] ${
          activeTool === 'cursor' ? 'bg-bg-lighter' : 'bg-white'
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 4L10 20L12 14L18 12L4 4Z"
            stroke="#848691"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 手型按钮 */}
      <button
        onClick={() => onToolChange('hand')}
        className={`flex items-center justify-center shrink-0 size-[36px] rounded-[8px] ${
          activeTool === 'hand' ? 'bg-bg-lighter' : 'bg-white'
        }`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M8 14V6a2 2 0 014 0v4m0-4a2 2 0 014 0v4m-4 0a2 2 0 00-4 0V18a4 4 0 008 0v-4"
            stroke="#848691"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
