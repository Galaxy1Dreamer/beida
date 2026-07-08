interface AvatarProps {
  size?: number;
  username: string;
  avatarType?: string;
  avatarText?: string;
  avatarBgColor?: string;
}

const defaultColors = ['#FFD45E', '#C3ABFF', '#69B1FF', '#32C95A', '#FFC88C', '#FEADFF'];

export default function Avatar({
  size = 36,
  username,
  avatarType = 'text',
  avatarText,
  avatarBgColor,
}: AvatarProps) {
  const fontSize = size <= 30 ? '12px' : '14px';
  const radius = size <= 30 ? '30px' : '36px';

  if (avatarType !== 'text') {
    // PNG 人物头像 — 使用彩色底+首字母作为占位
    const colorIndex =
      parseInt(avatarType?.replace('人物0', '') || '1', 10) - 1;
    const bg = avatarBgColor || defaultColors[colorIndex % defaultColors.length];

    return (
      <div
        className="flex items-center justify-center shrink-0"
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: bg,
        }}
      >
        <span
          className="font-pingfang text-white whitespace-nowrap"
          style={{ fontSize, lineHeight: fontSize }}
        >
          {avatarText || username.charAt(0)}
        </span>
      </div>
    );
  }

  // 文字头像
  const bg = avatarBgColor || defaultColors[0];

  return (
    <div
      className="flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: bg,
      }}
    >
      <span
        className="font-pingfang text-white whitespace-nowrap"
        style={{ fontSize, lineHeight: fontSize }}
      >
        {avatarText || username.charAt(0)}
      </span>
    </div>
  );
}
