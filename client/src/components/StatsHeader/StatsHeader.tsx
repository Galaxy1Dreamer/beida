interface StatsHeaderProps {
  totalCount: number;
}

export default function StatsHeader({ totalCount }: StatsHeaderProps) {
  return (
    <div className="flex items-center gap-[4px]">
      <span className="font-pingfang text-[22px] leading-[22px] text-text-secondary">
        共反馈
      </span>
      <span className="font-baidu-number font-medium text-[36px] leading-[36px] text-text-basic">
        {totalCount}
      </span>
      <span className="font-pingfang text-[22px] leading-[22px] text-text-secondary">
        条建议
      </span>
    </div>
  );
}
