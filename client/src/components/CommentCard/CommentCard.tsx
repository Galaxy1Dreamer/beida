import type { Comment } from '../../types';
import { CardColors } from '../../tokens';
import Avatar from '../ui/Avatar';
import LikeButton from './LikeButton';
import CardBackBar from './CardBackBar';

interface CommentCardProps {
  comment: Comment;
  isLiked: boolean;
  likeCount: number;
  onLike: () => void;
  style?: React.CSSProperties;
  showBackBar?: boolean;
}

export default function CommentCard({
  comment,
  isLiked,
  likeCount,
  onLike,
  style,
  showBackBar = true,
}: CommentCardProps) {
  // Calculate background style
  const bgColor = CardColors[comment.cardColor as keyof typeof CardColors];
  const isGradient = comment.cardColor.toLowerCase().includes('gradient');
  const bgStyle = isGradient
    ? { backgroundImage: bgColor || CardColors.purple }
    : { backgroundColor: bgColor || CardColors.purple };

  return (
    <div className="absolute" style={style}>
      {/* Card */}
      <div
        className="flex flex-col gap-[16px] items-center justify-center p-[24px] rounded-card w-[300px]"
        style={{
          ...bgStyle,
          boxShadow: 'none',
        }}
      >
        {/* Text */}
        <p
          className="w-full font-pingfang font-medium text-[14px] leading-[22px] text-text-basic"
          style={{ wordBreak: 'break-word' }}
        >
          {comment.content}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-[8px] w-full">
          {/* Avatar */}
          <Avatar
            size={30}
            username={comment.user.username}
            avatarType={comment.user.avatarType}
            avatarText={comment.user.avatarText}
            avatarBgColor={comment.user.avatarBgColor}
          />

          {/* User Info */}
          <div className="flex flex-col gap-[6px] flex-1 min-w-0">
            <p className="font-pingfang text-[12px] leading-[12px] text-text-basic w-full">
              {comment.user.username}
            </p>
            <p className="font-pingfang text-[12px] leading-[12px] text-text-secondary w-full">
              {new Date(comment.createdAt).toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </p>
          </div>

          {/* Like */}
          <LikeButton
            isLiked={isLiked}
            likeCount={likeCount}
            onToggle={onLike}
          />
        </div>
      </div>

      {/* Back Bar */}
      {showBackBar && (
        <CardBackBar
          color={comment.backBarColor}
          rotation={comment.backBarRotation}
        />
      )}
    </div>
  );
}
