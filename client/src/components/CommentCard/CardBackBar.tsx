import type { BackBarColorVariant } from '../../types';

const colorMap: Record<BackBarColorVariant, string> = {
  orange: '#FFC88C',
  blue: '#9ED0FF',
  yellow: '#FFE387',
  violet: '#FEADFF',
  cyan: '#A8F7EF',
};

interface CardBackBarProps {
  color: BackBarColorVariant;
  rotation: number;
}

export default function CardBackBar({ color, rotation }: CardBackBarProps) {
  return (
    <div
      className="absolute flex items-center justify-center"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div
        className="h-[16px] w-[60px]"
        style={{ backgroundColor: colorMap[color] }}
      />
    </div>
  );
}
