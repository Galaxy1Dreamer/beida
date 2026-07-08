interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <div
      className="flex items-center gap-[8px] px-[4px] cursor-pointer"
      onClick={() => onChange(!checked)}
    >
      <div
        className={`flex items-center justify-center shrink-0 size-[16px] rounded-checkbox border border-solid overflow-hidden ${
          checked
            ? 'bg-brand-blue border-brand-blue'
            : 'bg-white border-border-light'
        }`}
      >
        {checked && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
          >
            <path
              d="M2 5L4 7L8 3"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span className="flex-1 min-w-0 font-pingfang text-[14px] leading-[14px] text-text-regular">
        {label}
      </span>
    </div>
  );
}
